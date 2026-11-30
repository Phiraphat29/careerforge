import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getEvaluatorResponse } from "@/services/ai/router";

export async function POST(req: Request) {
  try {
    const { sessionId, messages, unfocusCount = 0 } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
    }

    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Validate session
    const { data: session, error: sessionError } = await supabase
      .from("interview_sessions")
      .select("status, difficulty")
      .eq("session_id", sessionId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (sessionError || !session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    // 2. Fetch all logs for this session
    const { data: historyLogs } = await supabase
      .from("interview_logs")
      .select("turn_number, question_text, answer_text")
      .eq("session_id", sessionId)
      .order("turn_number", { ascending: true });

    if (!historyLogs || historyLogs.length === 0) {
      return NextResponse.json({ error: "No interview logs found" }, { status: 400 });
    }

    // 3. Format Chat History
    let chatHistory = "";
    if (messages && Array.isArray(messages) && messages.length > 0) {
      // Use client messages to guarantee accuracy (bypasses RLS update issues)
      const turns: string[] = [];
      let currentTurn = 1;
      for (let i = 0; i < messages.length; i += 2) {
        const aiMsg = messages[i];
        const userMsg = messages[i + 1];
        turns.push(`Turn ${currentTurn}:\nHR: ${aiMsg?.content || ""}\nCandidate: ${userMsg?.content || "(No answer)"}`);
        currentTurn++;
      }
      chatHistory = turns.join("\n\n");
    } else {
      // Fallback to DB
      chatHistory = historyLogs.map((log: any) => 
        `Turn ${log.turn_number}:\nHR: ${log.question_text}\nCandidate: ${log.answer_text || "(No answer)"}`
      ).join("\n\n");
    }

    // 4. Call AI 
    const reportData = await getEvaluatorResponse(
      chatHistory,
      unfocusCount,
      session.difficulty || "intermediate",
    );

    // 5. Update Session Status to completed
    await supabase
      .from("interview_sessions")
      .update({ status: "completed", unfocus_count: unfocusCount } as any)
      .eq("session_id", sessionId);

    // 6. Save Report Card to DB
    const { data: report, error: reportError } = await supabase
      .from("report_cards")
      .insert({
        session_id: sessionId,
        user_id: user.id,
        overall_score: reportData.overall_score,
        strengths: reportData.strengths,
        weaknesses: reportData.weaknesses,
        advice: reportData.advice
      })
      .select("report_id")
      .single();

    if (reportError || !report) {
      throw new Error("Failed to create report card");
    }

    return NextResponse.json({
      success: true,
      reportId: report.report_id
    });

  } catch (error) {
    console.error("Interview Evaluate API failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}

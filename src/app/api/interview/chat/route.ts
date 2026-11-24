import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getHRResponse } from "@/services/ai/router";
import { getHRGenderFromSessionId } from "@/services/ai/prompts/interview";

export async function POST(req: Request) {
  try {
    const { sessionId, turnNumber, answerText, messages, unfocusCount } = await req.json();

    if (!sessionId || !turnNumber || !answerText) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Get session details and job title
    const { data: session, error: sessionError } = await supabase
      .from("interview_sessions")
      .select("job_id, difficulty, jobs(title)")
      .eq("session_id", sessionId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (sessionError || !session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    const jobTitle = session.jobs?.title || "Unknown Job";

    // 2. Get User Resume Skills
    const { data: resume } = await supabase
      .from("resumes")
      .select("skills")
      .eq("user_id", user.id)
      .maybeSingle();

    const skillsArray = resume?.skills 
      ? (Array.isArray(resume.skills) ? resume.skills : JSON.parse(resume.skills as string))
      : [];
    const skillsString = skillsArray.join(", ");

    // 2.5 Update unfocus count if provided
    if (unfocusCount !== undefined) {
      await supabase
        .from("interview_sessions")
        .update({ unfocus_count: unfocusCount } as any)
        .eq("session_id", sessionId)
        .eq("user_id", user.id);
    }

    // 3. Save User's Answer to current turn log
    const { error: updateLogError } = await supabase
      .from("interview_logs")
      .update({ answer_text: answerText })
      .eq("session_id", sessionId)
      .eq("turn_number", turnNumber);

    if (updateLogError) {
      throw new Error("Failed to save user answer");
    }

    const hrGender = getHRGenderFromSessionId(sessionId);

    // 4. Check if it's the 5th turn (Last turn)
    if (turnNumber >= 5) {
      // Just acknowledge completion, no next question
      return NextResponse.json({
        success: true,
        isFinished: true,
        feedback:
          hrGender === "female"
            ? "เยี่ยมมากค่ะ ขอบคุณสำหรับการเข้าร่วมสัมภาษณ์ในวันนี้นะคะ"
            : "เยี่ยมมากครับ ขอบคุณสำหรับการเข้าร่วมสัมภาษณ์ในวันนี้",
        nextQuestion: null
      });
    }

    // 5. Get Chat History for AI Context
    let chatHistory = "";
    if (messages && Array.isArray(messages) && messages.length > 0) {
      // Ensure the latest user answer is included if client sent pre-append state
      const normalizedMessages = [...messages];
      if (normalizedMessages[normalizedMessages.length - 1]?.role === "ai") {
        normalizedMessages.push({ role: "user", content: answerText });
      }

      const turns: string[] = [];
      let currentTurn = 1;
      for (let i = 0; i < normalizedMessages.length; i += 2) {
        const aiMsg = normalizedMessages[i];
        const userMsg = normalizedMessages[i + 1];
        turns.push(`Turn ${currentTurn}:\nHR: ${aiMsg?.content || ""}\nCandidate: ${userMsg?.content || answerText}`);
        currentTurn++;
      }
      chatHistory = turns.join("\n\n");
    } else {
      // Fallback to DB
      const { data: historyLogs } = await supabase
        .from("interview_logs")
        .select("turn_number, question_text, answer_text")
        .eq("session_id", sessionId)
        .order("turn_number", { ascending: true });

      if (historyLogs) {
        chatHistory = historyLogs.map((log: any) => 
          `Turn ${log.turn_number}:\nHR: ${log.question_text}\nCandidate: ${log.answer_text || "(No answer)"}`
        ).join("\n\n");
      }
    }

    // 6. Call AI (Agent 2: HR)
    const nextTurnNumber = turnNumber + 1;
    const aiResponse = await getHRResponse(
      answerText,
      jobTitle,
      skillsString,
      chatHistory,
      session.difficulty || "intermediate",
      hrGender,
      nextTurnNumber,
    );

    // 7. Update current turn with AI Feedback
    await supabase
      .from("interview_logs")
      .update({ ai_feedback: aiResponse.feedback })
      .eq("session_id", sessionId)
      .eq("turn_number", turnNumber);

    // 8. Create new turn for AI's Next Question
    const { error: newLogError } = await supabase
      .from("interview_logs")
      .insert({
        session_id: sessionId,
        turn_number: nextTurnNumber,
        question_text: aiResponse.next_question
      })
      .select()
      .single();

    if (newLogError) {
      throw new Error("Failed to create next turn log");
    }

    return NextResponse.json({
      success: true,
      isFinished: false,
      feedback: aiResponse.feedback,
      nextTurnNumber: nextTurnNumber,
      nextQuestion: aiResponse.next_question
    });

  } catch (error) {
    console.error("Interview Chat API failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}

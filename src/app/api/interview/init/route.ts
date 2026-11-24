import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getInitialQuestion } from "@/services/ai/router";
import { getHRGenderFromSessionId } from "@/services/ai/prompts/interview";

export async function POST(req: Request) {
  try {
    const { jobId, difficulty = 'intermediate' } = await req.json();
    console.log("INIT API RECEIVED DIFFICULTY:", difficulty);

    if (!jobId) {
      return NextResponse.json({ error: "Missing jobId" }, { status: 400 });
    }

    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get Job Details
    const { data: job, error: jobError } = await supabase
      .from("jobs")
      .select("title")
      .eq("job_id", jobId)
      .maybeSingle();

    if (jobError || !job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    // Get User Resume Skills
    const { data: resume } = await supabase
      .from("resumes")
      .select("skills")
      .eq("user_id", user.id)
      .maybeSingle();

    const skillsArray = resume?.skills 
      ? (Array.isArray(resume.skills) ? resume.skills : JSON.parse(resume.skills as string))
      : [];
    const skillsString = skillsArray.join(", ");

    // Initialize session in DB
    const { data: session, error: sessionError } = await supabase
      .from("interview_sessions")
      .insert({
        job_id: jobId,
        user_id: user.id,
        status: "in_progress",
        difficulty: difficulty
      })
      .select()
      .single();

    if (sessionError || !session) {
      throw new Error("Failed to create interview session");
    }

    // Call AI to get the first question
    const hrGender = getHRGenderFromSessionId(session.session_id);
    const aiResponse = await getInitialQuestion(job.title, skillsString, difficulty, hrGender);

    // Save the first question to interview_logs
    const { error: logError } = await supabase
      .from("interview_logs")
      .insert({
        session_id: session.session_id,
        turn_number: 1,
        question_text: aiResponse.next_question
      })
      .select()
      .single();

    if (logError) {
      throw new Error("Failed to create interview log");
    }

    return NextResponse.json({
      success: true,
      sessionId: session.session_id,
      turnNumber: 1,
      question: aiResponse.next_question
    });

  } catch (error) {
    console.error("Interview Init API failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}

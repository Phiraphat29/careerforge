"use server";

import { createClient } from "@/lib/supabase/server";
import {
  getHRGenderFromSessionId,
  getInitialGreetingQuestion,
} from "@/services/ai/prompts/interview";

export async function startInterviewSession(jobId: string, difficulty: string = "intermediate") {
  if (!jobId) {
    throw new Error("Missing jobId");
  }

  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error("Unauthorized");
  }

  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("title")
    .eq("job_id", jobId)
    .maybeSingle();

  if (jobError || !job) {
    throw new Error("Job not found");
  }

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

  const hrGender = getHRGenderFromSessionId(session.session_id);
  const firstQuestion = getInitialGreetingQuestion(job.title, difficulty, hrGender);

  const { error: logError } = await supabase
    .from("interview_logs")
    .insert({
      session_id: session.session_id,
      turn_number: 1,
      question_text: firstQuestion
    })
    .select()
    .single();

  if (logError) {
    throw new Error("Failed to create interview log");
  }

  return { sessionId: session.session_id };
}

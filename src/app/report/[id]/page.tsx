import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ReportClient from "./ReportClient";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  const { id } = await params;

  if (!id) {
    redirect("/jobs");
  }

  // Fetch report details
  const { data: report, error } = await supabase
    .from("report_cards")
    .select(
      "overall_score, strengths, weaknesses, advice, session_id, interview_sessions(job_id, jobs(title))",
    )
    .eq("report_id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !report) {
    redirect("/jobs");
  }

  // Fetch chat transcript
  const { data: logs } = await supabase
    .from("interview_logs")
    .select("turn_number, question_text, answer_text, ai_feedback")
    .eq("session_id", report.session_id!)
    .order("turn_number", { ascending: true });

  const jobTitle = report.interview_sessions?.jobs?.title || "Unknown Job";

  const formattedLogs = (logs || []).map((log) => ({
    turn_number: log.turn_number || 0,
    question_text: log.question_text || "",
    answer_text: log.answer_text || "",
    ai_feedback: log.ai_feedback || null,
  }));

  return (
    <ReportClient
      user={user}
      reportId={id as string}
      jobTitle={jobTitle}
      reportData={{
        overall_score: report.overall_score || 0,
        strengths: report.strengths || "",
        weaknesses: report.weaknesses || "",
        advice: report.advice || "",
      }}
      logs={formattedLogs}
    />
  );
}

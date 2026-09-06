import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ReportClient from "./ReportClient";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>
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
    .select("overall_score, strengths, weaknesses, advice, session_id, interview_sessions(job_id, jobs(title))")
    .eq("report_id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !report) {
    redirect("/jobs");
  }

  const jobTitle = report.interview_sessions?.jobs?.title || "Unknown Job";

  return (
    <ReportClient 
      user={user} 
      reportId={id} 
      jobTitle={jobTitle} 
      reportData={{
        overall_score: report.overall_score || 0,
        strengths: report.strengths || "",
        weaknesses: report.weaknesses || "",
        advice: report.advice || ""
      }} 
    />
  );
}

import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ReportClient from "./ReportClient";

export const metadata: Metadata = {
  title: "ใบประเมินผลสัมภาษณ์ | CareerForge",
  description: "รายงานผลการสัมภาษณ์งานด้วยหลักการ STAR Method พร้อมคำแนะนำรายข้อ",
};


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
  const { data: rawReport, error } = await supabase
    .from("report_cards")
    .select(
      "user_id, overall_score, strengths, weaknesses, advice, session_id, interview_sessions(job_id, difficulty, jobs(title), is_shared_to_recruiters)",
    )
    .eq("report_id", id)
    .maybeSingle();

  const report = rawReport as any;

  if (error || !report) {
    redirect("/jobs");
  }

  const isOwnProfile = report.user_id === user.id;
  const isShared = !!report.interview_sessions?.is_shared_to_recruiters;

  if (!isOwnProfile && !isShared) {
    redirect("/recruiter");
  }

  let canViewCandidateResume = false;
  let candidateAvatarUrl: string | null = isOwnProfile
    ? user.user_metadata?.avatar_url || null
    : null;

  if (report.user_id) {
    const { data: candidateProfile } = await supabase
      .from("profiles")
      .select("avatar_url")
      .eq("user_id", report.user_id)
      .maybeSingle();

    if (candidateProfile?.avatar_url) {
      candidateAvatarUrl = candidateProfile.avatar_url;
    }

    if (!isOwnProfile) {
      const { data: candidateResume } = await supabase
        .from("resumes")
        .select("is_public_profile")
        .eq("user_id", report.user_id)
        .maybeSingle();

      canViewCandidateResume = !!candidateResume?.is_public_profile;
    }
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
      jobId={report.interview_sessions?.job_id || null}
      jobTitle={jobTitle}
      reportData={{
        overall_score: report.overall_score || 0,
        strengths: report.strengths || "",
        weaknesses: report.weaknesses || "",
        advice: report.advice || "",
      }}
      logs={formattedLogs}
      isOwnProfile={isOwnProfile}
      isShared={isShared}
      sessionId={report.session_id!}
      difficulty={report.interview_sessions?.difficulty || null}
      candidateUserId={report.user_id || null}
      canViewCandidateResume={canViewCandidateResume}
      candidateAvatarUrl={candidateAvatarUrl}
    />
  );
}

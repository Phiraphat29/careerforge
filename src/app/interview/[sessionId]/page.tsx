import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import InterviewClient from "./InterviewClient";

export const metadata: Metadata = {
  title: "ห้องสัมภาษณ์ AI | CareerForge",
  description:
    "เริ่มฝึกซ้อมสัมภาษณ์งานกับ AI เสมือนจริง พร้อมคำถามเฉพาะเจาะจงตามเรซูเม่",
};

export default async function InterviewSessionPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  const { sessionId } = await params;

  if (!sessionId) {
    redirect("/jobs");
  }

  const { data: session, error: sessionError } = await supabase
    .from("interview_sessions")
    .select(
      `
      *,
      jobs (
        title
      )
    `,
    )
    .eq("session_id", sessionId)
    .eq("user_id", user.id)
    .single();

  if (sessionError || !session) {
    redirect("/jobs");
  }

  if (session.status === "completed") {
    redirect(`/report/${sessionId}`);
  }

  const { data: logs, error: logsError } = await supabase
    .from("interview_logs")
    .select("*")
    .eq("session_id", sessionId)
    .order("turn_number", { ascending: true });

  const jobTitle = session.jobs?.title || session.job_id || "";

  return (
    <InterviewClient
      user={user}
      session={session}
      jobTitle={jobTitle}
      logs={logs || []}
    />
  );
}

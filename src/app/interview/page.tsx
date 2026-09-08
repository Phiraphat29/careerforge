import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import InterviewClient from "./InterviewClient";

export const metadata: Metadata = {
  title: "ห้องสัมภาษณ์ AI | CareerForge",
  description: "เริ่มฝึกซ้อมสัมภาษณ์งานกับ AI เสมือนจริง พร้อมคำถามเฉพาะเจาะจงตามเรซูเม่",
};


export default async function InterviewPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  const { jobId, difficulty } = await searchParams;

  if (!jobId || typeof jobId !== "string") {
    redirect("/jobs");
  }

  // Fetch job title just to pass to client if needed
  const { data: job } = await supabase
    .from("jobs")
    .select("title")
    .eq("job_id", jobId)
    .maybeSingle();

  if (!job) {
    redirect("/jobs");
  }

  return <InterviewClient user={user} jobId={jobId} jobTitle={job.title} difficulty={typeof difficulty === "string" ? difficulty : "intermediate"} />;
}

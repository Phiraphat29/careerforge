import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import HistoryClient from "./HistoryClient";

export const metadata: Metadata = {
  title: "ประวัติการสัมภาษณ์ | CareerForge",
  description: "ดูประวัติการสัมภาษณ์งานทั้งหมดของคุณและรายงานผลประเมิน",
};


export default async function HistoryPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  // Fetch interview sessions
  const { data: sessions, error } = await supabase
    .from("interview_sessions")
    .select(`
      session_id,
      difficulty,
      created_at,
      status,
      job_id,
      is_shared_to_recruiters,
      jobs (
        title
      ),
      report_cards (
        report_id,
        overall_score
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching history:", error);
  }

  return (
    <HistoryClient 
      user={user} 
      sessions={sessions || []} 
    />
  );
}

import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import RecruiterClient from "./RecruiterClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ระบบค้นหาผู้สมัคร | CareerForge Employer",
  description: "หน้าสำหรับ HR และองค์กรในการค้นหาและดูประวัติผู้สมัครที่เหมาะสม",
};


export default async function RecruiterPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  // 1. Fetch public resumes
  const { data: rawResumes, error: resumesError } = await supabase
    .from("resumes")
    .select("user_id, skills, summary")
    .eq("is_public_profile", true);

  if (resumesError) {
    console.error("Error fetching resumes:", resumesError);
  }

  const resumes = (rawResumes || []) as any[];
  const userIds = resumes.map((r) => r.user_id);

  // 2. Fetch profiles for those users
  let profilesMap: Record<string, any> = {};
  if (userIds.length > 0) {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("user_id, full_name, avatar_url")
      .in("user_id", userIds);
    
    if (profiles) {
      profiles.forEach((p) => {
        profilesMap[p.user_id] = p;
      });
    }
  }

  // 3. Fetch shared interviews & report cards
  let interviewsMap: Record<string, any> = {};
  if (userIds.length > 0) {
    const { data: sessions } = await supabase
      .from("interview_sessions")
      .select(`
        user_id,
        session_id,
        difficulty,
        jobs(title),
        report_cards(report_id, overall_score)
      `)
      .in("user_id", userIds)
      .eq("is_shared_to_recruiters", true);

    if (sessions) {
      // Group by user_id and take the highest score or latest (for simplicity, just take the first we find or the max)
      sessions.forEach((s: any) => {
        const existing = interviewsMap[s.user_id];
        const currentScore = s.report_cards?.[0]?.overall_score || 0;
        
        if (!existing || currentScore > (existing.report_cards?.[0]?.overall_score || 0)) {
          interviewsMap[s.user_id] = s;
        }
      });
    }
  }

  // 4. Combine data for the Client Component
  const candidates = resumes.map((r) => {
    const profile = profilesMap[r.user_id] || {};
    const session = interviewsMap[r.user_id] || null;

    let highestScore = null;
    let reportId = null;
    let jobTitle = null;
    let difficulty = null;

    if (session) {
      // Report cards is an array in joined queries
      const report = Array.isArray(session.report_cards) ? session.report_cards[0] : session.report_cards;
      if (report) {
        highestScore = report.overall_score;
        reportId = report.report_id;
      }
      jobTitle = Array.isArray(session.jobs) ? session.jobs[0]?.title : session.jobs?.title;
      difficulty = session.difficulty;
    }

    return {
      userId: r.user_id,
      fullName: profile.full_name || "Unknown Candidate",
      avatarUrl: profile.avatar_url || null,
      skills: Array.isArray(r.skills) ? r.skills : [],
      summary: r.summary || "",
      highestScore,
      reportId,
      jobTitle,
      difficulty,
    };
  });

  return <RecruiterClient user={user} candidates={candidates} />;
}

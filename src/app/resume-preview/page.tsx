import { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ResumePreviewClient from "@/app/resume-preview/ResumePreviewClient";

export const metadata: Metadata = {
  title: "เรซูเม่ของคุณ | CareerForge",
  description: "พรีวิวเรซูเม่ฉบับสมบูรณ์ พร้อมตั้งค่าความเป็นส่วนตัว",
};


export default async function ResumePreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ userId?: string }>;
}) {
  const supabase = await createClient();
  const resolvedSearchParams = await searchParams;
  const queryUserId = resolvedSearchParams?.userId;

  // 1. ตรวจสอบสิทธิ์การเข้าถึงข้อมูลของเซสชันปัจจุบัน (Server-Side Guard)
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    redirect("/sign-in");
  }

  const targetUserId = queryUserId || user.id;
  const isOwnProfile = targetUserId === user.id;

  // 2. ดึงข้อมูลโปรไฟล์ (ดึงข้อมูลชื่อ-นามสกุล, อีเมล และอวตาร)
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, email, avatar_url")
    .eq("user_id", targetUserId)
    .single();

  if (profileError || !profile) {
    console.error("Profile not found:", profileError);
    if (isOwnProfile) {
      redirect("/onboarding");
    } else {
      redirect("/recruiter");
    }
  }

  // 3. ดึงข้อมูลเรซูเม่จากตาราง resumes
  const { data: rawResume, error: resumeError } = await supabase
    .from("resumes")
    .select("education, skills, summary, phone, github_url, linkedin_url, portfolio_url, is_public_profile")
    .eq("user_id", targetUserId)
    .single();

  const resume = rawResume as any;

  if (resumeError || !resume) {
    if (isOwnProfile) {
      redirect("/onboarding");
    } else {
      redirect("/recruiter");
    }
  }

  // หากไม่ใช่เจ้าของ และไม่ได้เปิด public ให้เด้งกลับ
  if (!isOwnProfile && !resume.is_public_profile) {
    redirect("/recruiter");
  }

  // 4. ม้วนจัดโครงสร้างข้อมูลสำหรับยิงส่งต่อให้ Client
  const formattedResume = {
    full_name: profile.full_name || "Unspecified Name",
    email: profile.email,
    phone: resume.phone || undefined,
    github_url: resume.github_url || undefined,
    linkedin_url: resume.linkedin_url || undefined,
    portfolio_url: resume.portfolio_url || undefined,
    avatar_url: profile.avatar_url || undefined,
    education: resume.education || "",
    skills: Array.isArray(resume.skills) ? (resume.skills as string[]) : [],
    summary: resume.summary || "",
  };

  return (
    <div className="light-theme-page">
      <ResumePreviewClient 
        resume={formattedResume} 
        isOwnProfile={isOwnProfile}
        isPublicProfile={!!resume.is_public_profile}
      />
    </div>
  );
}

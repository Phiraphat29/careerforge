import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ResumePreviewClient from "@/app/resume-preview/ResumePreviewClient";

export default async function ResumePreviewPage() {
  const supabase = await createClient();

  // 1. ตรวจสอบสิทธิ์การเข้าถึงข้อมูลของเซสชันปัจจุบัน (Server-Side Guard)
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    redirect("/sign-in");
  }

  // 2. ดึงข้อมูลโปรไฟล์ (ดึงข้อมูลชื่อ-นามสกุล, อีเมล และอวตาร)
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, email, avatar_url")
    .eq("user_id", user.id)
    .single();

  if (profileError || !profile) {
    console.error("Profile not found:", profileError);
    redirect("/onboarding"); // ดักเด้งกลับไป Onboarding หากยังไม่มีข้อมูลโปรไฟล์
  }

  // 3. ดึงข้อมูลเรซูเม่จากตาราง resumes
  const { data: resume, error: resumeError } = await supabase
    .from("resumes")
    .select("education, skills, summary, phone, github_url, linkedin_url, portfolio_url")
    .eq("user_id", user.id)
    .single();

  // หากผู้ใช้ลักไก่เข้ามาหน้าพรีวิวโดยยังไม่ผ่านโรงตี Onboard ให้เตะเด้งกลับทันที
  if (resumeError || !resume) {
    redirect("/onboarding");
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

  return <ResumePreviewClient resume={formattedResume} />;
}

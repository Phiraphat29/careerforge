import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ProfileClient from "./ProfileClient";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ตั้งค่าโปรไฟล์ | CareerForge",
  description: "จัดการข้อมูลส่วนตัวและตั้งค่าบัญชีผู้ใช้",
};


export default async function SettingsProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return redirect("/sign-in");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("user_id", user.id)
    .single();

  const { data: resume } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", user.id)
    .single();

  const initialData = {
    email: user.email || profile?.email || "",
    full_name: profile?.full_name || user.user_metadata?.full_name || "",
    phone: resume?.phone || "",
    github_url: resume?.github_url || "",
    linkedin_url: resume?.linkedin_url || "",
    portfolio_url: resume?.portfolio_url || "",
    education: resume?.education || "",
    skills: resume?.skills ? (resume.skills as string[]).join(", ") : "",
    projects: resume?.projects || "",
    summary: resume?.summary || "",
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full">
        <ProfileClient userId={user.id} initialData={initialData} />
      </main>

      <Footer />
    </div>
  );
}

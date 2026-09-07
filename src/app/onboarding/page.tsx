import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import OnboardClient from "./OnboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "สร้างเรซูเม่ | CareerForge",
  description: "กรอกข้อมูลและให้ AI ช่วยสร้างสรุปประวัติย่อแบบมืออาชีพ",
};


export default async function OnboardingPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/sign-in");
    }

    const { data: resume } = await supabase
        .from('resumes')
        .select('resume_id')
        .eq('user_id', user.id)
        .maybeSingle();

    if (resume) {
        redirect("/jobs");
    }

    const initialFullName = user.user_metadata?.full_name || user.user_metadata?.name || "";

    return (
        <OnboardClient initialEmail={user.email} initialFullName={initialFullName} />
    );
}
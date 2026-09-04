import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import SignInClient from "./SignInClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "เข้าสู่ระบบ | CareerForge - AI-Powered Interview Preparation",
    description: "เข้าสู่ระบบ CareerForge เพื่อเริ่มฝึกซ้อมสัมภาษณ์งานกับ AI อัจฉริยะ ประเมินผลตามเกณฑ์ STAR Method และเตรียมพร้อมสู่อาชีพในฝัน",
};

export default async function SignInPage() {
    const supabase = await createClient();
    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (session) {
        redirect("/onboarding");
    }

    return <SignInClient />;
}
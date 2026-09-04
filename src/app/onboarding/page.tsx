import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import OnboardClient from "./OnboardClient";

export const dynamic = "force-dynamic";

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

    return (
        <OnboardClient user={user} initialEmail={user.email}/>
    );
}
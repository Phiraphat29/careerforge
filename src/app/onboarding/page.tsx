import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import OnboardClient from "./OnboardClient";

export const dynamic = "force-dynamic";

export default async function OnboardingPage() {
    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
        redirect("/sign-in");
    }

    const { data: resume } = await supabase
        .from('resumes')
        .select('id')
        .eq('user_id', session.user.id)
        .maybeSingle();

    if (resume) {
        redirect("/jobs");
    }

    return (
        <OnboardClient />
    );
}
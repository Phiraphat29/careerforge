import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import JobsClient from "./JobsClient";

export const dynamic = "force-dynamic";

export default async function JobsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // 1. Force Sign-in if session is empty
  if (!user) {
    redirect("/sign-in");
  }

  // 2. Check if the user has completed Onboarding (has a resume record)
  const { data: resume } = await supabase
    .from("resumes")
    .select("resume_id")
    .eq("user_id", user.id)
    .maybeSingle();

  // 3. If no resume profile exists, redirect to Onboarding first
  if (!resume) {
    redirect("/onboarding");
  }

  return (
    <JobsClient user={user} />
  );
}

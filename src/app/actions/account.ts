"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function resetUserAccount() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Unauthorized");
  }

  const defaultFullName =
    user.user_metadata?.full_name || user.user_metadata?.name || null;

  // 1. Delete all interview sessions for this user (cascades to interview_logs and report_cards)
  const { error: sessionsError } = await supabase
    .from("interview_sessions")
    .delete()
    .eq("user_id", user.id);

  if (sessionsError) {
    throw new Error(sessionsError.message);
  }

  // 2. Delete user's resume record
  const { error: resumeError } = await supabase
    .from("resumes")
    .delete()
    .eq("user_id", user.id);

  if (resumeError) {
    throw new Error(resumeError.message);
  }

  // 3. Reset profile full_name back to default OAuth metadata
  await supabase
    .from("profiles")
    .update({ full_name: defaultFullName })
    .eq("user_id", user.id);

  // 4. Verify resume is removed; if RLS on resumes prevented direct deletion,
  // fallback to deleting the profile row (cascading to all child tables) and re-inserting the base profile.
  const { data: remainingResume } = await supabase
    .from("resumes")
    .select("resume_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (remainingResume) {
    const { error: profileDeleteError } = await supabase
      .from("profiles")
      .delete()
      .eq("user_id", user.id);

    if (profileDeleteError) {
      throw new Error(profileDeleteError.message);
    }

    await supabase.from("profiles").insert({
      user_id: user.id,
      email: user.email || "",
      full_name: defaultFullName,
      avatar_url: user.user_metadata?.avatar_url || null,
    });
  }

  revalidatePath("/", "layout");
  return { success: true };
}

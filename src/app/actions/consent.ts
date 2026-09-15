"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function toggleResumeVisibility(isPublic: boolean) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { error: "Unauthorized" };
    }

    const { error } = await supabase
      .from("resumes")
      .update({ is_public_profile: isPublic })
      .eq("user_id", user.id);

    if (error) {
      console.error("Failed to toggle resume visibility:", error);
      return { error: "Failed to update resume visibility" };
    }

    revalidatePath("/resume-preview");
    return { success: true };
  } catch (err: any) {
    return { error: err.message || "Internal Server Error" };
  }
}

export async function toggleInterviewVisibility(sessionId: string, isShared: boolean) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { error: "Unauthorized" };
    }

    if (isShared) {
      // Turn off all other shared sessions for this user first
      await supabase
        .from("interview_sessions")
        .update({ is_shared_to_recruiters: false })
        .eq("user_id", user.id);
    }

    const { error } = await supabase
      .from("interview_sessions")
      .update({ is_shared_to_recruiters: isShared })
      .eq("session_id", sessionId)
      .eq("user_id", user.id);

    if (error) {
      console.error("Failed to toggle interview visibility:", error);
      return { error: "Failed to update interview visibility" };
    }

    // Revalidate paths that might show this
    revalidatePath(`/report/[id]`, 'page');
    revalidatePath("/history");
    return { success: true };
  } catch (err: any) {
    return { error: err.message || "Internal Server Error" };
  }
}

"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfileData(formData: { 
  full_name?: string;
  phone: string; 
  github_url: string; 
  linkedin_url: string; 
  portfolio_url: string; 
  education: string; 
  skills: string; 
  projects: string; 
  summary: string; 
}) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const skillsArray = formData.skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "");

  if (formData.full_name && formData.full_name.trim()) {
    const { error: profileError } = await supabase
      .from("profiles")
      .update({ full_name: formData.full_name.trim() })
      .eq("user_id", user.id);
  }

  const { data: existingResume } = await supabase
    .from("resumes")
    .select("resume_id")
    .eq("user_id", user.id)
    .single();

  if (existingResume) {
    const { error: dbError } = await supabase
      .from("resumes")
      .update({
        phone: formData.phone,
        github_url: formData.github_url,
        linkedin_url: formData.linkedin_url,
        portfolio_url: formData.portfolio_url,
        education: formData.education,
        skills: skillsArray,
        projects: formData.projects,
        summary: formData.summary, 
      })
      .eq("user_id", user.id);

    if (dbError) throw new Error(dbError.message);
  } else {
    const { error: insertError } = await supabase
      .from("resumes")
      .insert({
        user_id: user.id,
        phone: formData.phone,
        github_url: formData.github_url,
        linkedin_url: formData.linkedin_url,
        portfolio_url: formData.portfolio_url,
        education: formData.education,
        skills: skillsArray,
        projects: formData.projects,
        summary: formData.summary, 
      });

    if (insertError) throw new Error(insertError.message);
  }

  revalidatePath("/", "layout");
  return { success: true };
}

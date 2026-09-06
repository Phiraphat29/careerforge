"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { getAISummary } from "@/services/ai/router";

export async function saveOnboardingData(formData: { 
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

  // Update profile full_name if provided
  if (formData.full_name && formData.full_name.trim()) {
    await supabase
      .from("profiles")
      .update({ full_name: formData.full_name.trim() })
      .eq("user_id", user.id);
  }

  const { error: dbError } = await supabase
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

  if (dbError) throw new Error(dbError.message);

  revalidatePath("/", "layout");
  return { success: true };
}

export async function generateAISummary(education: string, skills: string, experience: string) {
  const skillsArray = skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "");

  return await getAISummary(education, skillsArray, experience);
}
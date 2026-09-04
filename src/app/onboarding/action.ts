// src/app/onboarding/actions.ts (เวอร์ชันเติมสเปก AI Summary Generator)
"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { generateText } from "ai"; // หรือตัวเรียกใช้ Gemini Core SDK ของเรา
import { geminiModel } from "@/services/ai/providers/gemini"; // โมเดลหลักของเรา

export async function saveOnboardingData(formData: { education: string; skills: string; summary: string }) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  // 1. จัดระเบียบสกิลเป็น Array
  const skillsArray = formData.skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "");

  // 3. ยิงเข้า Database ตัวแปรเดียวจบ!
  const { error: dbError } = await supabase
    .from("resumes")
    .insert({
      user_id: user.id,
      education: formData.education,
      skills: skillsArray,
      summary: formData.summary, // ใช้คำโปรยที่ส่งมาจากฟอร์ม
    });

  if (dbError) throw new Error(dbError.message);

  revalidatePath("/", "layout");
  return { success: true };
}

export async function generateAISummary(education: string, skills: string) {
  const skillsArray = skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "");

  try {
    const { text } = await generateText({
      model: geminiModel,
      prompt: `คุณคือผู้เชี่ยวชาญด้านการเขียนเรซูเม่ระดับโลก จงเขียน "Professional Summary" สั้นๆ ความยาว 3-4 บรรทัด เป็นภาษาอังกฤษ เพื่อดึงดูด HR โดยวิเคราะห์และอ้างอิงจากข้อมูลต่อไปนี้:
      - ประวัติการศึกษา: ${education}
      - ทักษะสำคัญ: ${skillsArray.join(", ")}
      
      กฎเหล็ก:
      - ตอบเฉพาะตัวเนื้อความคำโปรยเท่านั้น ไม่ต้องเกริ่นนำหรือใส่เครื่องหมายคำพูดคู่
      - ใช้ภาษาเขียนที่สุภาพ เป็นมืออาชีพ (Professional Tone) น่าดึงดูด`,
    });
    return { summary: text.trim(), error: null };
  } catch (err) {
    console.error("AI Summary generation failed, using fallback:", err);
    return { 
      summary: `A motivated candidate with background in ${education} and skills in ${skillsArray.slice(0, 3).join(", ")}.`, 
      error: null 
    };
  }
}
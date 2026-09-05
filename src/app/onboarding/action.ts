"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { generateText } from "ai"; 
import { geminiModel } from "@/services/ai/providers/gemini"; 
import { compoundModel, gptOssModel, qwenModel } from "@/services/ai/providers/groq";

const aiProviders = [
    { name: 'Gemini 3.1 Flash-Lite (Primary)', model: geminiModel },
    { name: 'Groq Qwen 3.8 27B (Fallback 1)', model: qwenModel },
    { name: 'Groq GPT-OSS 120B (Fallback 2)', model: gptOssModel },
    { name: 'Groq Compound (Fallback 3)', model: compoundModel },
];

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

  const promptText = `คุณคือผู้เชี่ยวชาญด้านการเขียนเรซูเม่ระดับโลก จงเขียน "Professional Summary" สั้นๆ ความยาว 3-4 บรรทัด เป็นภาษาอังกฤษ เพื่อดึงดูด HR โดยวิเคราะห์และอ้างอิงจากข้อมูลต่อไปนี้:
      - ประวัติการศึกษา: ${education}
      - ทักษะสำคัญ: ${skillsArray.join(", ")}
      - ประสบการณ์: ${experience}
      
      กฎเหล็ก:
      - ตอบเฉพาะตัวเนื้อความคำโปรยเท่านั้น ไม่ต้องเกริ่นนำหรือใส่เครื่องหมายคำพูดคู่
      - ใช้ภาษาเขียนที่สุภาพ เป็นมืออาชีพ (Professional Tone) น่าดึงดูด`;

  for (const provider of aiProviders) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(new Error("Timeout")), 8000);

    try {
      console.log(`[AI Summary] 🚀 กำลังเรียกใช้งาน: ${provider.name}...`);
      
      const { text } = await generateText({
        model: provider.model,
        prompt: promptText,
        abortSignal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Remove <think>...</think> reasoning blocks from models like Qwen
      const cleanText = text.replace(/<think>[\s\S]*?<\/think>\n*/g, '').trim();

      console.log(`[AI Summary] ✅ ${provider.name} ตอบกลับสำเร็จ!`);
      return { summary: cleanText, error: null };
    } catch {
      clearTimeout(timeoutId);
      console.warn(`[AI Summary] ⚠️ ${provider.name} ขัดข้องหรือ Timeout! กำลังสับสวิตช์...`);
    }
  }

  console.error("[AI Summary] ❌ AI ทุกค่ายขัดข้อง ใช้ Fallback Mock Response");
  return { 
    summary: `A motivated candidate with background in ${education} and skills in ${skillsArray.slice(0, 3).join(", ")}.`, 
    error: null 
  };
}
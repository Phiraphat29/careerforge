import { generateText } from 'ai';
import { hrSystemPrompt } from './prompts/interview';
import { geminiModel } from './providers/gemini';
import { compoundModel, gptOssModel, qwenModel } from './providers/groq';

const aiProviders = [
    { name: 'Gemini 3.5 Flash-Lite (Primary)', model: geminiModel },
    { name: 'Groq Qwen 3.8 27B (Fallback 1)', model: qwenModel },
    { name: 'Groq GPT-OSS 120B (Fallback 2)', model: gptOssModel },
    { name: 'Groq Compound (Fallback 3)', model: compoundModel },
];

export async function getHRResponse(
  userAnswer: string, 
  jobTitle: string, 
  userSkills: string, 
  chatHistory: string
) {
  const finalPrompt = `
    ประวัติการสัมภาษณ์ที่ผ่านมา: ${chatHistory}
    คำตอบล่าสุดของผู้สมัคร: "${userAnswer}"
    จงประเมินและตั้งคำถามข้อต่อไป
  `;

  for (const provider of aiProviders) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(new Error("Timeout")), 8000);

    try {
      console.log(`[AI Router] 🚀 กำลังเรียกใช้งาน: ${provider.name}...`);

      const { text } = await generateText({
        model: provider.model, 
        system: hrSystemPrompt(jobTitle, userSkills), 
        prompt: finalPrompt,
        abortSignal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Remove <think>...</think> reasoning blocks from models like Qwen
      const cleanText = text.replace(/<think>[\s\S]*?<\/think>\n*/g, '').trim();

      console.log(`[AI Router] ✅ ${provider.name} ตอบกลับสำเร็จ!`);
      
      try {
        const parsedObject = JSON.parse(cleanText);
        return parsedObject; 
      } catch (parseError) {
        console.warn(`[AI Router] ⚠️ Parse JSON พัง! ข้ามไปค่ายถัดไป...`);
        throw new Error("Invalid JSON Format"); 
      }

    } catch (error) {
      clearTimeout(timeoutId);
      console.warn(`[AI Router] ⚠️ ${provider.name} ขัดข้องหรือ Timeout! กำลังสับสวิตช์...`);
    }
  }

  return {
    feedback: "ขออภัยครับ ตอนนี้ HR ของเรากำลังพักดื่มน้ำชั่วคราว",
    next_question: "ระบบขัดข้อง รบกวนลองส่งคำตอบใหม่อีกครั้งนะครับ",
    is_finished: false
  };
}
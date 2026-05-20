import { generateText } from 'ai';
import { hrSystemPrompt } from './prompts/interview';
import { geminiModel } from './providers/gemini';
import { groqModel } from './providers/groq';
import { openRouterModel } from './providers/openRouter';

const aiProviders = [
  { name: 'Gemini 3.1 Flash-Lite (Primary)', model: geminiModel },
  { name: 'Groq Llama-3 70B (Fallback 1)', model: groqModel },
  { name: 'OpenRouter GPT-OSS 120B (Fallback 2)', model: openRouterModel }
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
    try {
      console.log(`[AI Router] 🚀 กำลังเรียกใช้งาน: ${provider.name}...`);

      const { text } = await generateText({
        model: provider.model, 
        system: hrSystemPrompt(jobTitle, userSkills), 
        prompt: finalPrompt,
      });

      console.log(`[AI Router] ✅ ${provider.name} ตอบกลับสำเร็จ!`);
      
      try {
        const parsedObject = JSON.parse(text);
        return parsedObject; 
      } catch (parseError) {
        console.warn(`[AI Router] ⚠️ Parse JSON พัง! ข้ามไปค่ายถัดไป...`);
        throw new Error("Invalid JSON Format"); 
      }

    } catch (error) {
      console.warn(`[AI Router] ⚠️ ${provider.name} ขัดข้อง! กำลังสับสวิตช์...`);
    }
  }

  return {
    feedback: "ขออภัยครับ ตอนนี้ HR ของเรากำลังพักดื่มน้ำชั่วคราว",
    next_question: "ระบบขัดข้อง รบกวนลองส่งคำตอบใหม่อีกครั้งนะครับ",
    is_finished: false
  };
}
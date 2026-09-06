import { generateText } from 'ai';
import { getInterviewPrompt } from './prompts/interview';
import { getSummaryPrompt } from './prompts/summary';
import { getMatchmakerPrompt } from './prompts/matchmaker';
import { geminiModel } from './providers/gemini';
import { compoundModel, gptOssModel, qwenModel } from './providers/groq';

const aiProviders = [
    { name: 'Gemini 3.1 Flash-Lite (Primary)', model: geminiModel },
    { name: 'Groq Qwen 3.8 27B (Fallback 1)', model: qwenModel },
    { name: 'Groq GPT-OSS 120B (Fallback 2)', model: gptOssModel },
    { name: 'Groq Compound (Fallback 3)', model: compoundModel },
];

type FallbackOptions<T> = {
  agentName: string;
  prompt: string;
  system?: string;
  isJsonResponse: boolean;
  timeoutMs?: number;
  mockResponse: T;
};

async function executeWithFallback<T>({
  agentName,
  prompt,
  system,
  isJsonResponse,
  timeoutMs = 8000,
  mockResponse
}: FallbackOptions<T>): Promise<T> {
  for (const provider of aiProviders) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(new Error("Timeout")), timeoutMs);

    try {
      console.log(`[${agentName}] 🚀 กำลังเรียกใช้งาน: ${provider.name}...`);
      
      const { text } = await generateText({
        model: provider.model,
        system,
        prompt,
        abortSignal: controller.signal,
      });

      clearTimeout(timeoutId);

      let cleanText = text.replace(/<think>[\s\S]*?<\/think>\n*/g, '').trim();

      console.log(`[${agentName}] ✅ ${provider.name} ตอบกลับสำเร็จ!`);
      
      if (isJsonResponse) {
        cleanText = cleanText.replace(/```json\n?|\n?```/g, '').trim();
        try {
          return JSON.parse(cleanText) as T;
        } catch (parseError) {
          console.warn(`[${agentName}] ⚠️ Parse JSON พัง! ข้ามไปค่ายถัดไป...`);
          throw new Error("Invalid JSON Format");
        }
      }

      return cleanText as unknown as T;
    } catch (error) {
      clearTimeout(timeoutId);
      console.warn(`[${agentName}] ⚠️ ${provider.name} ขัดข้องหรือ Timeout! กำลังสับสวิตช์...`);
    }
  }

  console.error(`[${agentName}] ❌ AI ทุกค่ายขัดข้อง ใช้ Fallback Mock Response`);
  return mockResponse;
}

// -------------------------------------------------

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

  return executeWithFallback<any>({
    agentName: "AI Interviewer",
    prompt: finalPrompt,
    system: getInterviewPrompt(jobTitle, userSkills),
    isJsonResponse: true,
    mockResponse: {
      feedback: "ขออภัยครับ ตอนนี้ HR ของเรากำลังพักดื่มน้ำชั่วคราว",
      next_question: "ระบบขัดข้อง รบกวนลองส่งคำตอบใหม่อีกครั้งนะครับ",
      is_finished: false
    }
  });
}

// -------------------------------------------------

export async function getAISummary(
  education: string, 
  skills: string[], 
  experience: string
) {
  const summaryText = await executeWithFallback<string>({
    agentName: "AI Summary",
    prompt: getSummaryPrompt(education, skills, experience),
    isJsonResponse: false,
    mockResponse: `A motivated candidate with background in ${education} and skills in ${skills.slice(0, 3).join(", ")}.`
  });

  return { summary: summaryText, error: null };
}

// -------------------------------------------------

export async function getMatchmakerRecommendations(userSkills: string[], jobs: any[]) {
  return executeWithFallback<any>({
    agentName: "AI Matchmaker",
    prompt: getMatchmakerPrompt(userSkills, jobs),
    isJsonResponse: true,
    timeoutMs: 15000, // แมทช์อาชีพใช้เวลาคิดนานกว่าปกติ
    mockResponse: {
      recommendations: jobs.slice(0, 3).map(j => ({
        job_id: j.id || j.job_id,
        match_reason: "ระบบ AI ขัดข้องชั่วคราว นี่คืองานแนะนำจากระบบสำรองของเรา",
        match_percentage: 75
      }))
    }
  });
}
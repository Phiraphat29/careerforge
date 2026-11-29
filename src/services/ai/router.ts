import { generateText } from 'ai';
import type { z } from 'zod';
import {
  getInterviewPrompt,
  getInitialQuestionPrompt,
  HRGender,
  normalizeHRGenderText,
} from './prompts/interview';
import { getHintPrompt } from './prompts/hint';
import { getSummaryPrompt } from './prompts/summary';
import { getMatchmakerPrompt } from './prompts/matchmaker';
import { getEvaluatorPrompt } from './prompts/evaluator';
import { geminiModel } from './providers/gemini';
import { compoundModel, gptOssModel, qwenModel } from './providers/groq';
import {
  initialQuestionSchema,
  hrResponseSchema,
  evaluatorResponseSchema,
  matchmakerResponseSchema,
  hintResponseSchema,
  type InitialQuestionResult,
  type HRResponseResult,
  type EvaluatorResult,
  type MatchmakerResult,
  type HintResult,
} from './schemas';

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
  schema?: z.ZodType<T, unknown>;
  timeoutMs?: number;
  mockResponse: T;
};

async function executeWithFallback<T>({
  agentName,
  prompt,
  system,
  isJsonResponse,
  schema,
  timeoutMs = 8000,
  mockResponse,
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

      if (isJsonResponse) {
        cleanText = cleanText.replace(/```json\n?|\n?```/g, '').trim();

        let parsed: unknown;
        try {
          parsed = JSON.parse(cleanText);
        } catch {
          console.warn(`[${agentName}] ⚠️ Parse JSON พัง! ข้ามไปค่ายถัดไป...`);
          throw new Error("Invalid JSON Format");
        }

        if (schema) {
          const validated = schema.safeParse(parsed);
          if (!validated.success) {
            console.warn(
              `[${agentName}] ⚠️ Zod Schema Validation ไม่ผ่าน! ข้ามไปค่ายถัดไป...`,
              validated.error.issues,
            );
            throw new Error("Invalid Schema Format");
          }
          console.log(`[${agentName}] ✅ ${provider.name} ตอบกลับและผ่าน Zod Validation สำเร็จ!`);
          return validated.data;
        }

        console.log(`[${agentName}] ✅ ${provider.name} ตอบกลับสำเร็จ!`);
        return parsed as T;
      }

      console.log(`[${agentName}] ✅ ${provider.name} ตอบกลับสำเร็จ!`);
      return cleanText as unknown as T;
    } catch {
      clearTimeout(timeoutId);
      console.warn(`[${agentName}] ⚠️ ${provider.name} ขัดข้องหรือ Timeout! กำลังสับสวิตช์...`);
    }
  }

  console.error(`[${agentName}] ❌ AI ทุกค่ายขัดข้อง ใช้ Fallback Mock Response`);
  return mockResponse;
}

export async function getInitialQuestion(
  jobTitle: string,
  userSkills: string,
  difficulty: string = 'intermediate',
  gender: HRGender = 'male',
) {
  const finalPrompt = `จงเริ่มบทสนทนาการสัมภาษณ์ด้วยการทักทายและคำถามแรก`;

  const response = await executeWithFallback<InitialQuestionResult>({
    agentName: "AI Interviewer (Init)",
    prompt: finalPrompt,
    system: getInitialQuestionPrompt(jobTitle, userSkills, difficulty, gender),
    isJsonResponse: true,
    schema: initialQuestionSchema,
    mockResponse: {
      next_question:
        gender === 'female'
          ? `สวัสดีค่ะ ดิฉันเป็นตัวแทน HR ของบริษัท ยินดีต้อนรับสู่การสัมภาษณ์ในตำแหน่ง ${jobTitle} รบกวนคุณแนะนำตัวและเล่าประสบการณ์ที่เกี่ยวข้องให้ฟังหน่อยนะคะ`
          : `สวัสดีครับ ผมเป็นตัวแทน HR ของบริษัท ยินดีต้อนรับสู่การสัมภาษณ์ในตำแหน่ง ${jobTitle} รบกวนคุณแนะนำตัวและเล่าประสบการณ์ที่เกี่ยวข้องให้ฟังหน่อยครับ`,
    },
  });

  if (response?.next_question) {
    response.next_question = normalizeHRGenderText(response.next_question, gender);
  }

  return response;
}

// -------------------------------------------------

export async function getHRResponse(
  userAnswer: string,
  jobTitle: string,
  userSkills: string,
  chatHistory: string,
  difficulty: string = 'intermediate',
  gender: HRGender = 'male',
  nextTurnNumber: number = 2,
) {
  const finalPrompt = `
    ประวัติการสัมภาษณ์ที่ผ่านมา: ${chatHistory}
    คำตอบล่าสุดของผู้สมัคร: "${userAnswer}"
    จงประเมินคำตอบล่าสุดและตั้งคำถามข้อที่ ${nextTurnNumber} จาก 5
  `;

  const response = await executeWithFallback<HRResponseResult>({
    agentName: "AI Interviewer",
    prompt: finalPrompt,
    system: getInterviewPrompt(jobTitle, userSkills, difficulty, gender, nextTurnNumber),
    isJsonResponse: true,
    schema: hrResponseSchema,
    mockResponse:
      gender === 'female'
        ? {
            feedback: "ขออภัยค่ะ ตอนนี้ HR ของเรากำลังพักดื่มน้ำชั่วคราว",
            next_question: "ระบบขัดข้อง รบกวนลองส่งคำตอบใหม่อีกครั้งนะคะ",
          }
        : {
            feedback: "ขออภัยครับ ตอนนี้ HR ของเรากำลังพักดื่มน้ำชั่วคราว",
            next_question: "ระบบขัดข้อง รบกวนลองส่งคำตอบใหม่อีกครั้งนะครับ",
          },
  });

  if (response?.feedback) {
    response.feedback = normalizeHRGenderText(response.feedback, gender);
  }
  if (response?.next_question) {
    response.next_question = normalizeHRGenderText(response.next_question, gender);
  }

  return response;
}

// -------------------------------------------------

export async function getEvaluatorResponse(
  chatHistory: string,
  unfocusCount: number = 0,
  difficulty: string = 'intermediate',
) {
  const finalPrompt = `ประวัติการสัมภาษณ์ทั้งหมด 5 ข้อ (ระดับความยาก: ${difficulty.toUpperCase()}): ${chatHistory}\nจำนวนครั้งที่ผู้สมัครสลับหน้าจอ (Unfocus): ${unfocusCount} ครั้ง\nจงประเมินผลผู้สมัครอย่างยุติธรรมตามเกณฑ์ของระดับความยากนี้`;

  return executeWithFallback<EvaluatorResult>({
    agentName: "AI Evaluator",
    prompt: finalPrompt,
    system: getEvaluatorPrompt(unfocusCount, difficulty),
    isJsonResponse: true,
    schema: evaluatorResponseSchema,
    timeoutMs: 15000, // ให้เวลาคิดมากขึ้นสำหรับการประเมิน
    mockResponse: {
      overall_score: 75,
      strengths: "ระบบ AI ขัดข้องชั่วคราว (คะแนนจำลอง)",
      weaknesses: "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ประเมินผลได้",
      advice: "แนะนำให้ลองทำแบบประเมินใหม่อีกครั้งในภายหลัง",
    },
  });
}

// -------------------------------------------------

export async function getAISummary(
  education: string,
  skills: string[],
  experience: string,
) {
  const summaryText = await executeWithFallback<string>({
    agentName: "AI Summary",
    prompt: getSummaryPrompt(education, skills, experience),
    isJsonResponse: false,
    mockResponse: `A motivated candidate with background in ${education} and skills in ${skills.slice(0, 3).join(", ")}.`,
  });

  return { summary: summaryText, error: null };
}

// -------------------------------------------------

export async function getMatchmakerRecommendations(userSkills: string[], jobs: any[]) {
  return executeWithFallback<MatchmakerResult>({
    agentName: "AI Matchmaker",
    prompt: getMatchmakerPrompt(userSkills, jobs),
    isJsonResponse: true,
    schema: matchmakerResponseSchema,
    timeoutMs: 15000, // แมทช์อาชีพใช้เวลาคิดนานกว่าปกติ
    mockResponse: {
      recommendations: jobs.slice(0, 3).map((j) => ({
        job_id: String(j.id || j.job_id),
        match_reason: "ระบบ AI ขัดข้องชั่วคราว นี่คืองานแนะนำจากระบบสำรองของเรา",
        match_percentage: 75,
      })),
    },
  });
}

// -------------------------------------------------

export async function getHintResponse(currentQuestion: string, userSkills: string) {
  const finalPrompt = `คำถามล่าสุดที่ผู้สมัครนึกคำตอบไม่ออก: "${currentQuestion}"\nจงให้คำใบ้เป็น Guideline สั้นๆ (ไม่เกิน 2-3 ประโยค)`;

  return executeWithFallback<HintResult>({
    agentName: "The Whisperer (Hint)",
    prompt: finalPrompt,
    system: getHintPrompt(userSkills),
    isJsonResponse: true,
    schema: hintResponseSchema,
    mockResponse: {
      hint: "ระบบคำใบ้ขัดข้อง ลองใช้โครงสร้าง STAR Method ในการตอบคำถามดูนะครับ",
    },
  });
}

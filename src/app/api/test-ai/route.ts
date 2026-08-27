import { generateText } from 'ai';
import { geminiModel } from '@/services/ai/providers/gemini';
import { qwenModel, gptOssModel, compoundModel } from '@/services/ai/providers/groq';
import { NextResponse } from 'next/server';

export async function GET() {
  const results: any[] = [];
  const testPrompt = "ตอบสั้นๆ ว่า 'OK'";

  const providers = [
    { name: 'Gemini 3.5 Flash-Lite (Primary)', model: geminiModel },
    { name: 'Groq Qwen 3.8 27B (Fallback 1)', model: qwenModel },
    { name: 'Groq GPT-OSS 120B (Fallback 2)', model: gptOssModel },
    { name: 'Groq Compound (Fallback 3)', model: compoundModel },
  ];

  for (const p of providers) {
    try {
      const { text } = await generateText({
        model: p.model,
        prompt: testPrompt,
      });
      // Remove <think>...</think> reasoning blocks from models like Qwen
      const cleanText = text.replace(/<think>[\s\S]*?<\/think>\n*/g, '').trim();
      results.push({ provider: p.name, status: '✅ Success', response: cleanText });
    } catch (error: any) {
      results.push({ provider: p.name, status: '❌ Failed', error: error.message });
    }
  }

  return NextResponse.json(results);
}
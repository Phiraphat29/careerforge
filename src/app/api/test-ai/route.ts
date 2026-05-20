import { generateText } from 'ai';
import { geminiModel } from '@/services/ai/providers/gemini';
import { groqModel } from '@/services/ai/providers/groq';
import { openRouterModel } from '@/services/ai/providers/openRouter';
import { NextResponse } from 'next/server';

export async function GET() {
  const results: any[] = [];
  const testPrompt = "ตอบสั้นๆ ว่า 'OK'";

  const providers = [
    { name: 'Gemini 3.1 Flash-Lite (Primary)', model: geminiModel },
    { name: 'Groq Llama-3 70B (Fallback 1)', model: groqModel },
    { name: 'OpenRouter GPT-OSS 120B (Fallback 2)', model: openRouterModel }
  ];

  for (const p of providers) {
    try {
      const { text } = await generateText({
        model: p.model,
        prompt: testPrompt,
      });
      results.push({ provider: p.name, status: '✅ Success', response: text });
    } catch (error: any) {
      results.push({ provider: p.name, status: '❌ Failed', error: error.message });
    }
  }

  return NextResponse.json(results);
}
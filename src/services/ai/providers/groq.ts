import { createGroq } from '@ai-sdk/groq';

const groq = createGroq({
    apiKey: process.env.GROQ_API_KEY,
});
// Qwen 3.8 27B (Fallback 1)
export const qwenModel = groq('qwen/qwen3.8-27b');

// GPT-OSS 120B (Fallback 2)
export const gptOssModel = groq('openai/gpt-oss-120b');

// Groq Compound (Fallback 3)
export const compoundModel = groq('groq/compound');
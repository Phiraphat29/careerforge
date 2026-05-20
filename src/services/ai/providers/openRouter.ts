import { createOpenAI } from '@ai-sdk/openai';

const openRouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

// use any model that is free to use
export const openRouterModel = openRouter("openai/gpt-oss-120b:free");
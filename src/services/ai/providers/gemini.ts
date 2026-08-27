import { createGoogleGenerativeAI } from '@ai-sdk/google';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY, 
});

// Gemini 3.5 Flash-Lite (Primary)
export const geminiModel = google('gemini-3.5-flash-lite');
import { z } from 'zod';

// Zod Schemas for Structured AI Outputs
export const initialQuestionSchema = z.object({
  next_question: z.string().min(1),
});

export const hrResponseSchema = z.object({
  feedback: z.string().min(1),
  next_question: z.string().min(1),
});

// ----------------------------------------

export const evaluatorResponseSchema = z.object({
  overall_score: z.coerce.number().min(0).max(100),
  strengths: z.string().min(1),
  weaknesses: z.string().min(1),
  advice: z.string().min(1),
});

// ----------------------------------------

export const matchmakerResponseSchema = z.object({
  recommendations: z
    .array(
      z.object({
        job_id: z.string().min(1),
        match_reason: z.string().min(1),
        match_percentage: z.coerce.number().min(0).max(100),
      }),
    )
    .min(1),
});

// ----------------------------------------

export const hintResponseSchema = z.object({
  hint: z.string().min(1),
});

// ----------------------------------------

export type InitialQuestionResult = z.infer<typeof initialQuestionSchema>;
export type HRResponseResult = z.infer<typeof hrResponseSchema>;
export type EvaluatorResult = z.infer<typeof evaluatorResponseSchema>;
export type MatchmakerResult = z.infer<typeof matchmakerResponseSchema>;
export type HintResult = z.infer<typeof hintResponseSchema>;

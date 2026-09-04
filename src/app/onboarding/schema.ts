import * as z from "zod";

export const onboardingSchema = z.object({
  full_name: z.string().min(2, "กรุณากรอกชื่อ-นามสกุล"),
  email: z.string().email("รูปแบบอีเมลไม่ถูกต้อง"),
  education: z.string().min(5, "กรุณากรอกประวัติการศึกษาคร่าวๆ"),
  skills: z.string().min(2, "กรุณากรอกทักษะของคุณ (คั่นด้วยคอมม่า)"),
  summary: z.string().min(5, "กรุณากรอกคำโปรยแนะนำตัว"),
});

export type OnboardingFormData = z.infer<typeof onboardingSchema>;
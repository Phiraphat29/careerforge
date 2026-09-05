import * as z from "zod";

export const onboardingSchema = z.object({
  full_name: z.string().min(2, "กรุณากรอกชื่อ-นามสกุล"),
  email: z.string().email("รูปแบบอีเมลไม่ถูกต้อง"),
  phone: z.string().min(10, "กรุณากรอกเบอร์โทรศัพท์"),
  education: z.string().min(5, "กรุณากรอกประวัติการศึกษาคร่าวๆ"),
  skills: z.string().min(2, "กรุณากรอกทักษะของคุณ (คั่นด้วยคอมม่า)"),
  projects: z.string().min(5, "กรุณากรอกโปรเจคต์ที่ภาคภูมิใจ หรือประสบการณ์การฝึกงาน"),
  summary: z.string().min(5, "กรุณากรอกคำโปรยแนะนำตัว"),

   github_url: z
    .string()
    .trim()
    .url("Please enter a valid GitHub URL")
    .optional()
    .or(z.literal("")),
    
  linkedin_url: z
    .string()
    .trim()
    .url("Please enter a valid LinkedIn URL")
    .optional()
    .or(z.literal("")),
    
  portfolio_url: z
    .string()
    .trim()
    .url("Please enter a valid Portfolio URL")
    .optional()
    .or(z.literal("")),
});

export type OnboardingFormData = z.infer<typeof onboardingSchema>;
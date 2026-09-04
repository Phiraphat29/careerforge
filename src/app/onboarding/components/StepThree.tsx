"use client";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Label, TextArea, Button } from "@heroui/react";
import { generateAISummary } from "../action";

export default function StepThree() {
  const { register, getValues, setValue, formState: { errors } } = useFormContext();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAI = async () => {
    const education = getValues("education");
    const skills = getValues("skills");
    const experience = getValues("experience");
    
    if (!education || !skills) {
      alert("กรุณากรอกประวัติการศึกษา (ใน Step 2) และทักษะให้ครบถ้วนก่อนให้ AI ช่วยเขียน");
      return;
    }

    setIsGenerating(true);
    try {
      const res = await generateAISummary(education, skills, experience);
      if (res.summary) {
        setValue("summary", res.summary, { shouldValidate: true });
      } else if (res.error) {
        alert("เกิดข้อผิดพลาด: " + res.error);
      }
    } catch (e) {
      alert("เกิดข้อผิดพลาดในการเชื่อมต่อ");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <Label>ทักษะของคุณ <span className="text-red-500">*</span></Label>
        <TextArea 
          placeholder="เช่น React, Next.js, Node.js (พิมพ์คั่นด้วยคอมม่า)" 
          {...register("skills")} 
          color={errors.skills ? "danger" : "default"}
          className='border border-gray-500'
        />
        {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills.message as string}</p>}

        <div className="flex flex-col gap-2">
        <Label>โปรเจคต์ที่ภาคภูมิใจ หรือประสบการณ์การฝึกงาน <span className="text-gray-500">(ไม่บังคับ แต่แนะนำ)</span></Label>
        <TextArea
          placeholder="เล่าถึงผลงานที่ภาคภูมิใจ หรือประสบการณ์การฝึกงาน เช่น พัฒนาเว็บแอป CareerForge โดยใช้ Next.js และ Supabase เพื่อนำ AI มาประยุกต์ใช้ในการจำลองการสัมภาษณ์งาน"
          {...register("projects")}
          color={errors.projects ? "danger" : "default"}
          className='border border-gray-500 min-h-25'
        />
        {errors.projects && <p className="text-red-500 text-sm mt-1">{errors.projects.message as string}</p>}
        <span className="text-gray-500 text-sm mt-1">*ฟีลด์นี้สามารถกรอกเป็นภาษาไทยได้เลย</span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <Label>คำโปรยแนะนำตัว <span className="text-red-500">*</span></Label>
          <Button 
            type="button"
            size="sm" 
            variant="ghost"
            className="text-black hover:text-white hover:bg-linear-to-r from-indigo-400 via-blue-500 to-cyan-500 transition-all duration-300 border-2 border-blue-500"
            onPress={handleGenerateAI} 
            isDisabled={isGenerating}
          >
            {isGenerating ? "✨ กำลังสร้าง..." : "✨ ให้ AI ช่วยเขียน"}
          </Button>
        </div>
        <TextArea
          placeholder="กรอกคำอธิบายเกี่ยวกับตัวคุณเอง"
          {...register("summary")}
          color={errors.summary ? "danger" : "default"}
          className='border border-gray-500 min-h-25'
        />
        {errors.summary && <p className="text-red-500 text-sm mt-1">{errors.summary.message as string}</p>}
      </div>
    </div>
  );
}
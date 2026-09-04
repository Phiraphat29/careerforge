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
    
    if (!education || !skills) {
      alert("กรุณากรอกประวัติการศึกษา (ใน Step 2) และทักษะให้ครบถ้วนก่อนให้ AI ช่วยเขียน");
      return;
    }

    setIsGenerating(true);
    try {
      const res = await generateAISummary(education, skills);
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
        <Label>ทักษะของคุณ</Label>
        <TextArea 
          placeholder="เช่น React, Next.js, Node.js (พิมพ์คั่นด้วยคอมม่า)" 
          {...register("skills")} 
          color={errors.skills ? "danger" : "default"}
          className='border border-gray-500'
        />
        {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills.message as string}</p>}

        <div className="flex justify-between items-center mt-4">
          <Label>คำโปรยแนะนำตัว</Label>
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
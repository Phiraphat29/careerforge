"use client";
import { useFormContext } from "react-hook-form";
import { Label, TextArea } from "@heroui/react";

export default function StepThree() {
  const { register, formState: { errors } } = useFormContext();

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

        <Label>คำโปรยแนะนำตัว</Label>
        <TextArea
          placeholder="กรอกคำอธิบายเกี่ยวกับตัวคุณเอง"
          {...register("summary")}
          color={errors.summary ? "danger" : "default"}
          className='border border-gray-500'
        >
        </TextArea>
      </div>
    </div>
  );
}
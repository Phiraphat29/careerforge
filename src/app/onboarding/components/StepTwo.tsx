"use client";
import { useFormContext } from "react-hook-form";
import { Label, TextArea } from "@heroui/react";

export default function StepTwo() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <Label>ประวัติการศึกษา</Label>
        <TextArea 
          placeholder="เช่น ปริญญาตรี วิศวกรรมคอมพิวเตอร์ มหาวิทยาลัย..." 
          {...register("education")} 
          color={errors.education ? "danger" : "default"}
          className='border border-gray-500'
        />
        {errors.education && <p className="text-red-500 text-sm mt-1">{errors.education.message as string}</p>}
      </div>
    </div>
  );
}
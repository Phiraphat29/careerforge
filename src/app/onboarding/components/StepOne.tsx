"use client";
import { useFormContext } from "react-hook-form";
import { Input, Label } from "@heroui/react";
import { LockIcon } from "lucide-react";

export default function StepOne() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <Label className="text-black">ชื่อ - นามสกุล</Label>
        <Input 
          placeholder="เช่น สมชาย ใจดี" 
          {...register("full_name")} 
          color={errors.full_name ? "danger" : "default"}
          className='border border-gray-500'
        />
        {errors.full_name && <p className="text-red-500 text-sm mt-1">{errors.full_name.message as string}</p>}
      </div>
      <div className="flex flex-col gap-2">
        <Label className="text-black">อีเมล</Label>
        <Input 
          {...register("email")} 
          readOnly
          color={errors.email ? "danger" : "default"}
          className='border border-gray-500'
        />
      </div>
    </div>
  );
}
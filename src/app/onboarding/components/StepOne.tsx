"use client";
import { useFormContext } from "react-hook-form";
import { Input, InputGroup, Label } from "@heroui/react";
import { LockIcon } from "lucide-react";

export default function StepOne() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col gap-2">
        <Label className="text-black">ชื่อ - นามสกุล <span className="text-red-500">*</span></Label>
        <Input 
          placeholder="เช่น Somchai Chaidee" 
          {...register("full_name")} 
          color={errors.full_name ? "danger" : "default"}
          className='border border-gray-500'
        />
        {errors.full_name && <p className="text-red-500 text-sm mt-1">{errors.full_name.message as string}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-black">อีเมล <span className="text-red-500">*</span></Label>
        <InputGroup className="border border-gray-500">
          <InputGroup.Input 
            {...register("email")} 
            readOnly
            color={errors.email ? "danger" : "default"}
          />
          <InputGroup.Suffix>
            <LockIcon />
          </InputGroup.Suffix>
        </InputGroup>
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-black">เบอร์โทรติดต่อ <span className="text-red-500">*</span></Label>
        <Input 
          {...register("phone")} 
          type="tel"
          placeholder="เช่น 098-765-4321"
          color={errors.phone ? "danger" : "default"}
          className='border border-gray-500'
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message as string}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-black">GitHub URL <span className="text-gray-500">(Optional)</span></Label>
        <Input 
          {...register("github_url")}
          placeholder="https://github.com/yourusername"
          className='border border-gray-500'
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-black">LinkedIn URL <span className="text-gray-500">(Optional)</span></Label>
        <Input 
          {...register("linkedin_url")}
          placeholder="https://www.linkedin.com/in/yourusername"
          className='border border-gray-500'
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-black">Portfolio URL <span className="text-gray-500">(Optional)</span></Label>
        <Input 
          {...register("portfolio_url")}
          placeholder="https://portfolio.com"
          className='border border-gray-500'
        />
      </div>
    </div>
  );
}
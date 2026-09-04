"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { onboardingSchema, type OnboardingFormData } from "./schema";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import { saveOnboardingData } from "./action";

export default function OnboardClient({ initialEmail }: { initialEmail?: string }) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Form Config
  const methods = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    mode: "onChange",
    defaultValues: { email: initialEmail || "" }
  });

  const { handleSubmit, trigger } = methods;

  // Next with Validate
  const nextStep = async () => {
    let isValid = false;
    if (step === 1) isValid = await trigger(["full_name", "email", "phone", "github_url", "linkedin_url", "portfolio_url"]);
    else if (step === 2) isValid = await trigger(["education"]);

    if (isValid) setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const onSubmit = async (data: OnboardingFormData) => {
     try {
    const result = await saveOnboardingData({
      phone: data.phone,
      github_url: data.github_url ?? "",
      linkedin_url: data.linkedin_url ?? "",
      portfolio_url: data.portfolio_url ?? "",
      education: data.education,
      skills: data.skills,
      projects: data.projects ?? "",
      summary: data.summary,
    });
    
    if (result.success) {
        router.replace("/resume-preview");
    }

  } catch (err) {
    console.error("Submission failed:", err);
  }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl border border-blue-200 shadow-blue-400">
        
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-black">Step {step} of 3</h2>
        </div>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {step === 1 && <StepOne />}
            {step === 2 && <StepTwo />}
            {step === 3 && <StepThree />}
            <p className="text-sm text-gray-500">กรุณากรอกข้อมูลเป็นภาษาอังกฤษ</p>

            {/* Button */}
            <div className="flex justify-between">
              {step > 1 ? (
                <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white transition-all duration-300" onPress={prevStep}>ย้อนกลับ</Button>
              ) : <div/>}

              {step < 3 ? (
                <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white transition-all duration-300" onPress={nextStep}>ถัดไป</Button>
              ) : (
                <Button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white transition-all duration-300">Save & Generate Resume</Button>
              )}
            </div>
          </form>
        </FormProvider>

      </div>
    </div>
  );
}
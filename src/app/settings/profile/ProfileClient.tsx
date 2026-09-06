"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Save, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import {
  onboardingSchema,
  type OnboardingFormData,
} from "@/app/onboarding/schema";
import StepOne from "@/app/onboarding/components/StepOne";
import StepTwo from "@/app/onboarding/components/StepTwo";
import StepThree from "@/app/onboarding/components/StepThree";
import { updateProfileData } from "./action";

interface ProfileClientProps {
  userId: string;
  initialData: {
    email: string;
    full_name: string;
    phone: string;
    github_url: string;
    linkedin_url: string;
    portfolio_url: string;
    education: string;
    skills: string;
    projects: string;
    summary: string;
  };
}

export default function ProfileClient({
  userId,
  initialData,
}: ProfileClientProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const methods = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    mode: "onChange",
    defaultValues: initialData,
  });

  const { handleSubmit } = methods;

  const onSubmit = async (data: OnboardingFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const result = await updateProfileData({
        full_name: data.full_name,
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
        // Clear job recommendations cache to force refresh with new data
        sessionStorage.removeItem(`careerforge_jobs_${userId}`);

        setSubmitSuccess(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        // Redirect to Jobs after showing success message briefly
        setTimeout(() => {
          router.push("/jobs");
        }, 1500);
      } else {
        setSubmitError("ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setSubmitError(
        "เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาตรวจสอบและลองใหม่อีกครั้ง",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            ⚙️ ข้อมูลส่วนตัวและการตั้งค่า
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            แก้ไขข้อมูลเรซูเม่และโปรไฟล์ของคุณให้เป็นปัจจุบัน
          </p>
        </div>
        <button
          onClick={() => router.push("/jobs")}
          className="p-2 sm:px-4 sm:py-2 bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:block">กลับ</span>
        </button>
      </div>

      {/* 📄 Form Card */}
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-9 relative overflow-hidden">
        {/* Top Accent Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-blue-600 via-indigo-600 to-emerald-400" />

        {/* Submit Alerts */}
        {submitError && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2.5 animate-fade-in">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium">{submitError}</div>
          </div>
        )}

        {submitSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 flex items-start gap-2.5 animate-fade-in">
            <div className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div className="flex-1 font-medium text-sm">
              บันทึกข้อมูลสำเร็จเรียบร้อยแล้ว!
            </div>
          </div>
        )}

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
            {/* Reusing Onboarding Steps but vertically stacked! */}
            <div className="space-y-12 divide-y divide-slate-100">
              <div className="pt-2">
                <StepOne />
              </div>
              <div className="pt-10">
                <StepTwo />
              </div>
              <div className="pt-10">
                <StepThree />
              </div>
            </div>

            {/* Bottom Submit Button */}
            <div className="pt-8 border-t border-slate-100 flex items-center justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-7 py-3 rounded-xl text-sm font-bold text-white bg-linear-to-r from-blue-600 via-indigo-600 to-emerald-400 hover:opacity-95 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 transition-all duration-200 flex items-center gap-2.5 cursor-pointer active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>กำลังบันทึกข้อมูล...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>บันทึกการเปลี่ยนแปลง</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

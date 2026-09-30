"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  Save,
  Loader2,
  AlertCircle,
  ArrowLeft,
  Settings,
  UserCircle,
} from "lucide-react";
import { Button, Card } from "@heroui/react";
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
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 border border-primary-200 text-primary-700 dark:text-primary-50 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <UserCircle className="w-4 h-4 text-primary-600 dark:text-primary-50" />
            Account Settings
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            ข้อมูลส่วนตัวและการตั้งค่า
          </h1>
          <p className="text-slate-500 mt-2 text-sm sm:text-base max-w-2xl">
            แก้ไขข้อมูลเรซูเม่และโปรไฟล์ของคุณให้เป็นปัจจุบัน
            เพื่อเพิ่มโอกาสในการได้งานที่ใช่
          </p>
        </div>
        <Button
          size="md"
          onPress={() => router.push("/jobs")}
          className="text-primary-700 bg-primary-50 font-semibold flex items-center gap-2 shrink-0 mt-2 sm:mt-0"
        >
          <ArrowLeft className="w-4 h-4" />
          กลับไปหน้าหลัก
        </Button>
      </div>

      {/* 📄 Form Card */}
      <Card className="bg-white border border-slate-200/80 shadow-sm p-6 sm:p-9 relative overflow-hidden">
        {/* Top Accent Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary-600 via-secondary-600 to-success-400" />

        {/* Submit Alerts */}
        {submitError && (
          <div className="mb-6 p-4 rounded-xl bg-danger-50 dark:bg-danger-900/40 border border-danger-200 dark:border-danger-700/50 text-sm text-danger-700 dark:text-danger-400 flex items-start gap-2.5 animate-fade-in">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <div className="flex-1 font-medium mt-0.5">{submitError}</div>
          </div>
        )}

        {submitSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-success-50 dark:bg-success-900/40 border border-success-200 dark:border-success-700/50 text-sm text-success-700 dark:text-success-400 flex items-start gap-2.5 animate-fade-in">
            <div className="w-5 h-5 rounded-full bg-success-500 text-white flex items-center justify-center shrink-0">
              <svg
                className="w-3.5 h-3.5"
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
            <div className="flex-1 font-medium mt-0.5">
              บันทึกข้อมูลสำเร็จเรียบร้อยแล้ว!
            </div>
          </div>
        )}

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
            {/* Reusing Onboarding Steps but vertically stacked! */}
            <div className="space-y-12 divide-y divide-slate-100 dark:divide-slate-700/50">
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
            <div className="pt-8 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-end">
              <Button
                type="submit"
                isDisabled={isSubmitting}
                className="px-7 py-5 rounded-xl text-sm font-bold text-white bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 hover:opacity-95 shadow-lg shadow-primary-500/25 transition-all duration-300"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    กำลังบันทึกข้อมูล...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    บันทึกการเปลี่ยนแปลง
                  </>
                )}
              </Button>
            </div>
          </form>
        </FormProvider>
      </Card>
    </div>
  );
}

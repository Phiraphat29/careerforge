"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserCheck,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
  AlertCircle,
  LogOut,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { onboardingSchema, type OnboardingFormData } from "./schema";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import { saveOnboardingData } from "./action";

interface OnboardClientProps {
  initialEmail?: string;
  initialFullName?: string;
}

const STEPS = [
  { id: 1, title: "ข้อมูลติดต่อ", subtitle: "Contact", icon: UserCheck },
  { id: 2, title: "การศึกษา", subtitle: "Education", icon: GraduationCap },
  { id: 3, title: "ทักษะ & สรุป", subtitle: "Skills & AI", icon: Sparkles },
];

export default function OnboardClient({
  initialEmail,
  initialFullName,
}: OnboardClientProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Form Config
  const methods = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    mode: "onChange",
    defaultValues: {
      email: initialEmail || "",
      full_name: initialFullName || "",
      phone: "",
      github_url: "",
      linkedin_url: "",
      portfolio_url: "",
      education: "",
      skills: "",
      projects: "",
      summary: "",
    },
  });

  const { handleSubmit, trigger } = methods;

  // Progress percentage
  const progressPercent = Math.round((step / STEPS.length) * 100);

  // Next Step with Validation
  const nextStep = async (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    let isValid = false;
    if (step === 1) {
      isValid = await trigger([
        "full_name",
        "email",
        "phone",
        "github_url",
        "linkedin_url",
        "portfolio_url",
      ]);
    } else if (step === 2) {
      isValid = await trigger(["education"]);
    }

    if (isValid) {
      setStep((prev) => Math.min(prev + 1, 3));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToSignIn = async () => {
    setIsSigningOut(true);
    try {
      await supabase.auth.signOut();
      router.replace("/sign-in");
    } catch (err) {
      console.error("Sign out failed:", err);
      setIsSigningOut(false);
    }
  };

  const onSubmit = async (data: OnboardingFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await saveOnboardingData({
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
        router.replace("/resume-preview");
      } else {
        setSubmitError("ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setSubmitError(
        "เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาตรวจสอบและลองใหม่อีกครั้ง",
      );
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (step < 3) {
      e.preventDefault();
      nextStep();
      return;
    }
    handleSubmit(onSubmit)(e);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 my-auto">
      {/* 🧭 Top Visual Stepper Header */}
      <div className="mb-8 max-w-xl mx-auto">
        {/* Step Numbers & Titles */}
        <div className="flex items-center justify-between relative">
          {STEPS.map((s) => {
            const IconComponent = s.icon;
            const isCompleted = step > s.id;
            const isCurrent = step === s.id;

            return (
              <div
                key={s.id}
                className="flex flex-col items-center relative z-10"
              >
                {/* Step Circle */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-bold text-sm sm:text-base transition-all duration-300 shadow-xs ${
                    isCompleted
                      ? "bg-success text-white shadow-xs"
                      : isCurrent
                        ? "bg-primary text-primary-foreground shadow-xs ring-4 ring-primary/20"
                        : "bg-surface text-muted border border-border"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  ) : (
                    <IconComponent className="w-5 h-5" />
                  )}
                </div>

                {/* Step Text */}
                <div className="text-center mt-2">
                  <span
                    className={`block text-xs font-bold transition-colors ${
                      isCurrent
                        ? "text-primary"
                        : isCompleted
                          ? "text-foreground"
                          : "text-muted"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="hidden sm:block text-[11px] text-muted">
                    Step {s.id}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Stepper Connecting Background Line */}
          <div className="absolute top-5 sm:top-6 left-6 right-6 h-0.5 bg-border z-0" />

          {/* Active Stepper Connecting Filled Line */}
          <div
            className="absolute top-5 sm:top-6 left-6 h-0.5 bg-primary transition-all duration-500 z-0"
            style={{ width: `${((step - 1) / (STEPS.length - 1)) * 90}%` }}
          />
        </div>

        {/* Dynamic Progress Indicator Pill */}
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span className="font-medium text-foreground">
            ความสมบูรณ์ของข้อมูล:{" "}
            <strong className="text-primary font-bold">
              {progressPercent}%
            </strong>
          </span>
          <span className="text-[11px] text-muted">
            ขั้นตอนที่ {step} จาก 3
          </span>
        </div>

        {/* Mini progress bar */}
        <div className="w-full bg-muted/30 h-1.5 rounded-full overflow-hidden mt-1.5">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 📄 Centered Form Card */}
      <div className="bg-surface rounded-3xl border border-border shadow-xs p-6 sm:p-9 relative overflow-hidden">
        {/* Top Accent Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary via-primary-hover to-secondary" />

        {/* Submit Error Alert */}
        {submitError && (
          <div className="mb-6 p-4 rounded-2xl bg-danger/10 border border-danger/30 text-xs text-danger flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
            <div className="flex-1 font-medium">{submitError}</div>
          </div>
        )}

        <FormProvider {...methods}>
          <form onSubmit={handleFormSubmit} className="space-y-8">
            {/* Animated Step Content Container */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
              >
                {step === 1 && <StepOne />}
                {step === 2 && <StepTwo />}
                {step === 3 && <StepThree />}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Navigation Buttons */}
            <div className="pt-6 border-t border-border flex items-center justify-between gap-4">
              {/* Prev / Switch Account Button */}
              {step > 1 ? (
                <button
                  key="btn-prev"
                  type="button"
                  onClick={prevStep}
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-foreground hover:bg-surface-hover bg-surface-raised border border-border transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>ย้อนกลับ</span>
                </button>
              ) : (
                <button
                  key="btn-signout"
                  type="button"
                  onClick={handleBackToSignIn}
                  disabled={isSigningOut || isSubmitting}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-muted hover:text-danger hover:bg-danger/10 hover:border-danger/30 bg-surface-raised border border-border transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  {isSigningOut ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>กำลังออก...</span>
                    </>
                  ) : (
                    <>
                      <LogOut className="w-4 h-4" />
                      <span>เปลี่ยนบัญชี</span>
                    </>
                  )}
                </button>
              )}

              {/* Next / Submit Button */}
              {step < 3 ? (
                <button
                  key="btn-next"
                  type="button"
                  onClick={nextStep}
                  disabled={isSigningOut}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold text-primary-foreground bg-primary hover:bg-primary-hover shadow-xs transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 ml-auto disabled:opacity-50"
                >
                  <span>ถัดไป</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  key="btn-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-2.5 rounded-xl text-sm font-bold text-primary-foreground bg-primary hover:bg-primary-hover shadow-xs transition-all duration-200 flex items-center gap-2.5 cursor-pointer active:scale-95 ml-auto disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>กำลังสร้างเรซูเม่...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-warning animate-pulse" />
                      <span>บันทึก & สร้างเรซูเม่</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

"use client";

import { useFormContext } from "react-hook-form";
import { GraduationCap, AlertCircle, Sparkles, BookOpen } from "lucide-react";

const EDUCATION_SUGGESTIONS = [
  "B.Sc. in Computer Science",
  "B.Eng. in Computer Engineering",
  "B.Sc. in Information Technology",
  "B.Sc. in Software Engineering",
  "B.Sc. in Data Science & AI",
  "B.B.A. in Business Information Systems",
];

export default function StepTwo() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();
  const currentEducation = watch("education") || "";

  const handleApplySuggestion = (suggestion: string) => {
    if (!currentEducation.trim()) {
      setValue(
        "education",
        `ชื่อมหาวิทยาลัย, ${suggestion}, GPA: 3.xx (ปีเริ่มศึกษา - ปีจบ)`,
        { shouldValidate: true },
      );
    } else if (!currentEducation.includes(suggestion)) {
      setValue(
        "education",
        `${currentEducation}, ${suggestion}, GPA: 3.xx (ปีเริ่มศึกษา - ปีจบ)`,
        { shouldValidate: true },
      );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Step Header */}
      <div>
        <h3 className="text-lg font-bold text-foreground tracking-tight flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary" />
          <span>ประวัติการศึกษา</span>
        </h3>
        <p className="text-xs text-muted mt-1">
          ระบุวุฒิการศึกษา สาขาวิชา
          และสถาบันการศึกษาเพื่อใช้ประเมินพื้นฐานทางวิชาการ
        </p>
      </div>

      {/* Quick Suggestion Chips */}
      <div className="bg-primary/5 rounded-2xl p-4 border border-primary/20">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-2.5">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span>กดเพื่อใส่สาขาวิชายอดนิยม (Quick Fill)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {EDUCATION_SUGGESTIONS.map((deg) => (
            <button
              key={deg}
              type="button"
              onClick={() => handleApplySuggestion(deg)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-surface text-foreground hover:text-primary hover:border-primary border border-border shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-95"
            >
              + {deg}
            </button>
          ))}
        </div>
      </div>

      {/* Main Text Area Field */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
          <label className="block text-xs font-semibold text-foreground">
            สถาบันและวุฒิการศึกษา <span className="text-danger">*</span>
          </label>
          <span className="text-[11px] text-primary font-medium">
            กรอกเป็นภาษาอังกฤษ
          </span>
        </div>

        <div className="relative rounded-2xl shadow-2xs">
          <textarea
            rows={4}
            placeholder="เช่น Southeast Asia University, B.Sc. in Information Technology, GPA 3.xx (2021 - 2025)"
            {...register("education")}
            className={`w-full p-3.5 bg-surface text-sm text-foreground placeholder:text-muted rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
              errors.education
                ? "border-danger focus:border-danger focus:ring-3 focus:ring-danger/15"
                : "border-border hover:border-border-subtle focus:border-primary focus:ring-3 focus:ring-primary/15"
            }`}
          />
        </div>

        {errors.education && (
          <p className="flex items-center gap-1.5 text-danger text-xs mt-1.5 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.education.message as string}</span>
          </p>
        )}

        {/* Example format helper box */}
        <div className="mt-3 flex items-start gap-2 text-xs text-muted bg-surface-raised p-3 rounded-xl border border-border">
          <BookOpen className="w-4 h-4 text-muted shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-semibold text-foreground">
              ตัวอย่างรูปแบบที่แนะนำ:
            </span>
            <br />
            [ชื่อมหาวิทยาลัย], [ระดับปริญญา] in [สาขาวิชา], (Optional GPA 3.xx)
            [(ปีที่เริ่มศึกษา - ปีที่คาดว่าจะจบ)]
          </div>
        </div>
      </div>
    </div>
  );
}

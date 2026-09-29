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
        <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary-600" />
          <span>ประวัติการศึกษา</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          ระบุวุฒิการศึกษา สาขาวิชา
          และสถาบันการศึกษาเพื่อใช้ประเมินพื้นฐานทางวิชาการ
        </p>
      </div>

      {/* Quick Suggestion Chips */}
      <div className="bg-primary-50/50 dark:bg-primary-900/10 rounded-2xl p-4 border border-primary-100 dark:border-primary-800/50">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary-900 dark:text-primary-400 mb-2.5">
          <Sparkles className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
          <span>กดเพื่อใส่สาขาวิชายอดนิยม (Quick Fill)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {EDUCATION_SUGGESTIONS.map((deg) => (
            <button
              key={deg}
              type="button"
              onClick={() => handleApplySuggestion(deg)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-primary-700 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-600 border border-slate-200/90 dark:border-slate-700 shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-95"
            >
              + {deg}
            </button>
          ))}
        </div>
      </div>

      {/* Main Text Area Field */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            สถาบันและวุฒิการศึกษา <span className="text-danger-500">*</span>
          </label>
          <span className="text-[11px] text-primary-600 font-medium">
            กรอกเป็นภาษาอังกฤษ
          </span>
        </div>

        <div className="relative rounded-2xl shadow-2xs">
          <textarea
            rows={4}
            placeholder="เช่น Southeast Asia University, B.Sc. in Information Technology, GPA 3.xx (2021 - 2025)"
            {...register("education")}
            className={`w-full p-3.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
              errors.education
                ? "border-danger-400 focus:border-danger-500 focus:ring-3 focus:ring-danger-500/15"
                : "border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15"
            }`}
          />
        </div>

        {errors.education && (
          <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1.5 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.education.message as string}</span>
          </p>
        )}

        {/* Example format helper box */}
        <div className="mt-3 flex items-start gap-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200/60">
          <BookOpen className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-semibold text-slate-700">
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

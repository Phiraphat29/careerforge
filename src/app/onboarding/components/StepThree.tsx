"use client";

import { useState, useMemo } from "react";
import { useFormContext } from "react-hook-form";
import {
  Sparkles,
  Wrench,
  Briefcase,
  Bot,
  AlertCircle,
  Check,
  X,
  Loader2,
} from "lucide-react";
import { generateAISummary } from "../action";

const POPULAR_SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Tailwind CSS",
  "Python",
  "PostgreSQL",
  "Docker",
  "Git",
  "REST APIs",
  "Figma",
];

export default function StepThree() {
  const {
    register,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);

  const skillsValue = watch("skills") || "";
  const summaryValue = watch("summary") || "";

  // Parse current skills into array
  const currentSkills = useMemo(() => {
    if (!skillsValue.trim()) return [];
    return skillsValue
      .split(",")
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0);
  }, [skillsValue]);

  // Toggle skill from chip
  const handleToggleSkill = (skill: string) => {
    const exists = currentSkills.some(
      (s: string) => s.toLowerCase() === skill.toLowerCase(),
    );

    let updated: string[];
    if (exists) {
      updated = currentSkills.filter(
        (s: string) => s.toLowerCase() !== skill.toLowerCase(),
      );
    } else {
      updated = [...currentSkills, skill];
    }
    setValue("skills", updated.join(", "), { shouldValidate: true });
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    const updated = currentSkills.filter((s: string) => s !== skillToRemove);
    setValue("skills", updated.join(", "), { shouldValidate: true });
  };

  // AI Summary Generator
  const handleGenerateAI = async () => {
    setGenerateError(null);
    const education = getValues("education");
    const skills = getValues("skills");
    const projects = getValues("projects") || "";

    if (!education || !skills) {
      setGenerateError(
        "กรุณากรอกประวัติการศึกษา (ใน Step 2) และทักษะของคุณให้ครบถ้วนก่อนให้ AI ช่วยเขียน",
      );
      return;
    }

    setIsGenerating(true);
    try {
      const res = await generateAISummary(education, skills, projects);
      if (res.summary) {
        setValue("summary", res.summary, { shouldValidate: true });
      } else if (res.error) {
        setGenerateError("เกิดข้อผิดพลาด: " + res.error);
      }
    } catch {
      setGenerateError(
        "เกิดข้อผิดพลาดในการเชื่อมต่อกับ AI กรุณาลองใหม่อีกครั้ง",
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Step Header */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Wrench className="w-5 h-5 text-secondary-600" />
          <span>ทักษะ ผลงาน และคำโปรยแนะนำตัว</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          ระบุทักษะเทคนิค ประสบการณ์ และให้ AI ช่วยสร้าง Professional Summary
          ที่โดดเด่น
        </p>
      </div>

      {/* 1. Skills Section */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <label className="block text-xs font-semibold text-slate-700">
            ทักษะความเชี่ยวชาญ (Skills) <span className="text-danger-500">*</span>
          </label>
          <span className="text-[11px] text-slate-400">
            คั่นแต่ละทักษะด้วยเครื่องหมายคอมม่า (,)
          </span>
        </div>

        {/* Quick Skill Selector Chips */}
        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
          <span className="block text-[11px] font-semibold text-slate-600 mb-2">
            คลิกเพื่อเพิ่มทักษะยอดนิยม:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_SKILLS.map((skill) => {
              const isSelected = currentSkills.some(
                (s: string) => s.toLowerCase() === skill.toLowerCase(),
              );
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleToggleSkill(skill)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer flex items-center gap-1 active:scale-95 ${
                    isSelected
                      ? "bg-primary-600 text-white shadow-xs"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3" />}
                  <span>{skill}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Skills Input */}
        <div className="relative rounded-2xl shadow-2xs">
          <textarea
            rows={2}
            placeholder="เช่น React, Next.js, Node.js, TypeScript, Tailwind CSS, PostgreSQL"
            {...register("skills")}
            className={`w-full p-3.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
              errors.skills
                ? "border-danger-400 focus:border-danger-500 focus:ring-3 focus:ring-danger-500/15"
                : "border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15"
            }`}
          />
        </div>

        {/* Render Selected Skill Badges */}
        {currentSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {currentSkills.map((skill: string) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-primary-50 text-primary-700 border border-primary-200/80 shadow-2xs animate-fade-in"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="hover:text-danger-600 transition-colors p-0.5 rounded cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {errors.skills && (
          <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.skills.message as string}</span>
          </p>
        )}
      </div>

      {/* 2. Projects & Experience Section */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>โปรเจกต์ที่ภาคภูมิใจ หรือประสบการณ์การฝึกงาน</span>
            <span className="text-danger-500">*</span>
          </label>
          <span className="text-[11px] text-success-600 font-medium">
            กรอกภาษาไทยได้
          </span>
        </div>

        <div className="relative rounded-2xl shadow-2xs">
          <textarea
            rows={3}
            placeholder="เล่าถึงผลงานเด่น เช่น พัฒนาระบบ Full-stack Web App จำลองการสัมภาษณ์งานด้วย AI โดยใช้ Next.js 16, Supabase, และ Tailwind CSS มีผู้ทดลองใช้งานกว่า 500 คน"
            {...register("projects")}
            className={`w-full p-3.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
              errors.projects
                ? "border-danger-400 focus:border-danger-500 focus:ring-3 focus:ring-danger-500/15"
                : "border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15"
            }`}
          />
        </div>

        {errors.projects && (
          <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.projects.message as string}</span>
          </p>
        )}
      </div>

      {/* 3. AI Summary Section */}
      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-2">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span className="truncate">
              คำโปรยแนะนำตัว (Professional Summary)
            </span>
            <span className="text-danger-500">*</span>
          </label>

          {/* AI Magic Generator Button */}
          <button
            type="button"
            onClick={handleGenerateAI}
            disabled={isGenerating}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all duration-300 cursor-pointer ${
              isGenerating
                ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                : "bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 text-white hover:opacity-95 hover:shadow-md hover:shadow-primary-500/25 active:scale-95"
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>AI กำลังเขียน...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-warning-300 animate-pulse" />
                <span>ให้ AI ช่วยเขียนคำโปรย</span>
              </>
            )}
          </button>
        </div>

        {/* Generate Error Alert */}
        {generateError && (
          <div className="p-3 bg-danger-50 border border-danger-200 rounded-xl text-xs text-danger-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-danger-500 shrink-0 mt-0.5" />
            <div className="flex-1">{generateError}</div>
          </div>
        )}

        <div className="relative rounded-2xl shadow-2xs">
          <textarea
            rows={3}
            placeholder="สรุปความเป็นมืออาชีพ ทักษะเด่น และเป้าหมายการทำงาน (หรือกดปุ่ม 'ให้ AI ช่วยเขียน' ด้านบน)"
            {...register("summary")}
            className={`w-full p-3.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
              errors.summary
                ? "border-danger-400 focus:border-danger-500 focus:ring-3 focus:ring-danger-500/15"
                : "border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15"
            }`}
          />
        </div>

        <div className="flex justify-between items-center text-[11px] text-slate-400">
          <span>*เขียนเป็นภาษาอังกฤษเพื่อความน่าเชื่อถือตามมาตรฐาน HR</span>
          <span>{summaryValue.length} ตัวอักษร</span>
        </div>

        {errors.summary && (
          <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.summary.message as string}</span>
          </p>
        )}
      </div>
    </div>
  );
}

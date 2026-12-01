"use client";

import { useState, useMemo, useEffect } from "react";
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
import StreamingMessage from "@/components/StreamingMessage";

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
    setFocus,
    formState: { errors },
  } = useFormContext();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isStreamingSummary, setIsStreamingSummary] = useState(false);
  const [streamingSummary, setStreamingSummary] = useState("");
  const [generateError, setGenerateError] = useState<string | null>(null);

  const skillsValue = watch("skills") || "";
  const summaryValue = watch("summary") || "";

  // Ensure summary is preserved if unmounted during streaming
  useEffect(() => {
    return () => {
      if (isStreamingSummary && streamingSummary) {
        setValue("summary", streamingSummary, { shouldValidate: true });
      }
    };
  }, [isStreamingSummary, streamingSummary, setValue]);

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
        setStreamingSummary(res.summary);
        setIsStreamingSummary(true);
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
        <h3 className="text-lg font-bold text-foreground tracking-tight flex items-center gap-2">
          <Wrench className="w-5 h-5 text-primary" />
          <span>ทักษะ ผลงาน และคำโปรยแนะนำตัว</span>
        </h3>
        <p className="text-xs text-muted mt-1">
          ระบุทักษะเทคนิค ประสบการณ์ และให้ AI ช่วยสร้าง Professional Summary
          ที่โดดเด่น
        </p>
      </div>

      {/* 1. Skills Section */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <label className="block text-xs font-semibold text-foreground">
            ทักษะความเชี่ยวชาญ (Skills) <span className="text-danger">*</span>
          </label>
          <span className="text-[11px] text-muted">
            คั่นแต่ละทักษะด้วยเครื่องหมายคอมม่า (,)
          </span>
        </div>

        {/* Quick Skill Selector Chips */}
        <div className="bg-surface-raised p-3.5 rounded-2xl border border-border">
          <span className="block text-[11px] font-semibold text-muted mb-2">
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
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-surface text-foreground hover:bg-surface-hover border border-border"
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
            className={`w-full p-3.5 bg-surface text-sm text-foreground placeholder:text-muted rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
              errors.skills
                ? "border-danger focus:border-danger focus:ring-3 focus:ring-danger/15"
                : "border-border hover:border-border-subtle focus:border-primary focus:ring-3 focus:ring-primary/15"
            }`}
          />
        </div>

        {/* Render Selected Skill Badges */}
        {currentSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {currentSkills.map((skill: string) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary border border-primary/20 shadow-2xs animate-fade-in"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="hover:text-danger transition-colors p-0.5 rounded cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {errors.skills && (
          <p className="flex items-center gap-1.5 text-danger text-xs mt-1 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.skills.message as string}</span>
          </p>
        )}
      </div>

      {/* 2. Projects & Experience Section */}
      <div className="space-y-2 pt-2 border-t border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-muted shrink-0" />
            <span>โปรเจกต์ที่ภาคภูมิใจ หรือประสบการณ์การฝึกงาน</span>
            <span className="text-danger">*</span>
          </label>
          <span className="text-[11px] text-success font-medium">
            กรอกภาษาไทยได้
          </span>
        </div>

        <div className="relative rounded-2xl shadow-2xs">
          <textarea
            rows={3}
            placeholder="เล่าถึงผลงานเด่น เช่น พัฒนาระบบ Full-stack Web App จำลองการสัมภาษณ์งานด้วย AI โดยใช้ Next.js 16, Supabase, และ Tailwind CSS มีผู้ทดลองใช้งานกว่า 500 คน"
            {...register("projects")}
            className={`w-full p-3.5 bg-surface text-sm text-foreground placeholder:text-muted rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
              errors.projects
                ? "border-danger focus:border-danger focus:ring-3 focus:ring-danger/15"
                : "border-border hover:border-border-subtle focus:border-primary focus:ring-3 focus:ring-primary/15"
            }`}
          />
        </div>

        {errors.projects && (
          <p className="flex items-center gap-1.5 text-danger text-xs mt-1 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.projects.message as string}</span>
          </p>
        )}
      </div>

      {/* 3. AI Summary Section */}
      <div className="space-y-2.5 pt-2 border-t border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">
              คำโปรยแนะนำตัว (Professional Summary)
            </span>
            <span className="text-danger">*</span>
          </label>

          {/* AI Magic Generator Button */}
          <button
            type="button"
            onClick={handleGenerateAI}
            disabled={isGenerating || isStreamingSummary}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all duration-300 ${
              isGenerating || isStreamingSummary
                ? "bg-primary/15 text-primary border border-primary/30 cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary-hover active:scale-95 cursor-pointer"
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                <span>AI กำลังเขียน...</span>
              </>
            ) : isStreamingSummary ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>AI กำลังพิมพ์คำโปรย...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-warning animate-pulse" />
                <span>ให้ AI ช่วยเขียนคำโปรย</span>
              </>
            )}
          </button>
        </div>

        {/* Generate Error Alert */}
        {generateError && (
          <div className="p-3 bg-danger/10 border border-danger/30 rounded-xl text-xs text-danger flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
            <div className="flex-1">{generateError}</div>
          </div>
        )}

        <div className="relative rounded-2xl shadow-2xs">
          {isStreamingSummary ? (
            <div className="w-full min-h-24 p-3.5 bg-surface text-sm text-foreground rounded-2xl border border-primary/40 ring-3 ring-primary/10 transition-all duration-200">
              <StreamingMessage
                content={streamingSummary}
                isStreaming={isStreamingSummary}
                textClassName="text-sm text-foreground leading-relaxed whitespace-pre-wrap"
                onTick={(textSoFar) => {
                  setValue("summary", textSoFar, { shouldValidate: false });
                }}
                onFinish={() => {
                  setValue("summary", streamingSummary, {
                    shouldValidate: true,
                  });
                  setIsStreamingSummary(false);
                  setTimeout(() => setFocus("summary"), 50);
                }}
              />
            </div>
          ) : (
            <textarea
              rows={3}
              placeholder="สรุปความเป็นมืออาชีพ ทักษะเด่น และเป้าหมายการทำงาน (หรือกดปุ่ม 'ให้ AI ช่วยเขียน' ด้านบน)"
              {...register("summary")}
              className={`w-full p-3.5 bg-surface text-sm text-foreground placeholder:text-muted rounded-2xl border transition-all duration-200 outline-none resize-none leading-relaxed ${
                errors.summary
                  ? "border-danger focus:border-danger focus:ring-3 focus:ring-danger/15"
                  : "border-border hover:border-border-subtle focus:border-primary focus:ring-3 focus:ring-primary/15"
              }`}
            />
          )}
        </div>

        <div className="flex justify-between items-center text-[11px] text-muted">
          <span>*เขียนเป็นภาษาอังกฤษเพื่อความน่าเชื่อถือตามมาตรฐาน HR</span>
          <span>{summaryValue.length} ตัวอักษร</span>
        </div>

        {errors.summary && (
          <p className="flex items-center gap-1.5 text-danger text-xs mt-1 font-medium animate-fade-in">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.summary.message as string}</span>
          </p>
        )}
      </div>
    </div>
  );
}

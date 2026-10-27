"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  BarChart2,
  UserCheck,
  FileText,
  Target,
} from "lucide-react";
import Footer from "@/components/Footer";

export default function Page() {
  const [bentoInView, setBentoInView] = useState(false);
  const bentoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setBentoInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    if (bentoRef.current) {
      observer.observe(bentoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full flex flex-col overflow-x-hidden light-theme-page bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative w-full bg-slate-50/50 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-100 overflow-hidden">
        {/* Subtle Ambient Decorative Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-glow" />
        <div className="pointer-events-none absolute top-1/2 -right-24 w-96 h-96 bg-indigo-200/25 rounded-full blur-3xl -z-10 animate-glow delay-500" />

        <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            {/* Pill Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-subtle border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>สนามซ้อมสัมภาษณ์ที่ไม่ต้องกลัวตอบผิด</span>
            </div>

            {/* Main Heading */}
            <h1 className="animate-fade-in-up delay-150 text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-tight mb-4 sm:mb-6">
              <span className="inline-block">ซ้อมให้มั่นใจ</span> <br />
              <span className="inline-block bg-linear-to-r from-primary-hover via-primary to-indigo-600 bg-clip-text text-transparent">
                ก่อนเจอคำถามจริงในห้องสัมภาษณ์
              </span>
            </h1>

            {/* Description */}
            <p className="animate-fade-in-up delay-250 text-slate-600 text-base sm:text-lg leading-relaxed max-w-lg mb-8">
              เพราะการสัมภาษณ์งานคือทักษะที่ฝึกฝนกันได้
              ลองตอบคำถามตรงสายงานจากเรซูเม่จริง ตอบผิดได้ไม่จำกัด
              พร้อมรับข้อเสนอแนะที่ตรงไปตรงมาเพื่อเตรียมตัวให้พร้อมที่สุด
            </p>

            {/* CTA Button */}
            <div className="animate-fade-in-up delay-300">
              <Link
                href="/sign-in"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-base transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.99] cursor-pointer"
              >
                <span>เริ่มลองซ้อมสัมภาษณ์</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column / Hero Media Card */}
          <div className="relative flex justify-center md:justify-end w-full animate-fade-in-scale delay-200">
            {/* Background Offset Card Accent */}
            <div className="relative w-full max-w-125">
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-full h-full bg-slate-200/60 rounded-[2rem] -z-10" />

              {/* Main Card Container */}
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden relative">
                {/* Window top bar */}
                <div className="h-8 bg-slate-50/90 border-b border-slate-100 flex items-center px-4 gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-300/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-300/80" />
                </div>

                {/* Candidate Interview Image */}
                <div className="relative overflow-hidden aspect-4/3 sm:aspect-square bg-slate-100">
                  <Image
                    src="/interview_hero.jpg"
                    alt="AI Interview Session"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover object-center"
                  />

                  {/* Floating AI Feedback Badge */}
                  <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-white/95 backdrop-blur-md rounded-xl p-3.5 shadow-xl border border-slate-100/90 max-w-65 z-10 animate-fade-in-up delay-500 animate-float">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <BarChart2 className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs font-bold text-slate-800">
                        คำแนะนำหลังตอบ
                      </span>
                    </div>
                    {/* Tiny Progress Bar */}
                    <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden mb-2">
                      <div className="h-full bg-primary rounded-full animate-progress-75" />
                    </div>
                    <p className="text-[11px] leading-snug text-slate-600 font-normal">
                      &ldquo;คำตอบชัดเจนดีแล้ว
                      ลองเพิ่มตัวเลขผลลัพธ์หรือระยะเวลาที่ทำ
                      จะช่วยให้น้ำหนักความน่าเชื่อถือสูงขึ้น&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools for Career Advancement Section */}
      <section className="w-full py-16 lg:py-24 bg-white" ref={bentoRef}>
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header with scroll trigger */}
          <div
            className={`text-center max-w-2xl mx-auto mb-14 sm:mb-16 transition-all duration-700 ${
              bentoInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-slate-900 tracking-tight mb-3">
              เพราะไม่มีใครเก่งสัมภาษณ์มาตั้งแต่เกิด
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              พื้นที่จำลองสถานการณ์จริงให้คุณได้ลองพูด ลองคิด
              และเรียบเรียงคำตอบให้คมชัดขึ้นในทุกรอบที่ซ้อม
            </p>
          </div>

          {/* Bento Grid with staggered reveal on scroll */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Card 1: AI Mock Interviews */}
            <div
              className={`md:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs transition-all duration-700 ${
                bentoInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-primary-subtle text-primary flex items-center justify-center border border-primary/20">
                  <UserCheck className="w-5 h-5 text-primary" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold tracking-wider uppercase border border-slate-200">
                  ห้องซ้อมแบบ Turn-based
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  จำลองการสัมภาษณ์แบบถาม-ตอบทีละข้อ
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  ตั้งคำถามเจาะลึกตามเรซูเม่และตำแหน่งที่คุณสนใจ
                  พร้อมคำถามติดตาม (Follow-up) จากคำตอบก่อนหน้า
                  ให้ความรู้สึกเหมือนกำลังคุยกับผู้สัมภาษณ์จริงในห้อง
                </p>
              </div>
            </div>

            {/* Card 2: Resume Builder */}
            <div
              style={{ transitionDelay: bentoInView ? "150ms" : "0ms" }}
              className={`md:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs transition-all duration-700 ${
                bentoInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center border border-slate-200/80">
                <FileText className="w-5 h-5 text-slate-600" />
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  จัดระเบียบเรซูเม่ให้อ่านง่าย
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  ช่วยเรียบเรียงทักษะและประสบการณ์ออกมาเป็น Professional Summary
                  ที่กระชับ พร้อมพรีวิวหน้าเรซูเม่ขนาด 1 แผ่นมาตรฐาน A4
                  ที่พร้อมส่งจริง
                </p>
              </div>
            </div>

            {/* Card 3: Behavioral Coaching */}
            <div
              style={{ transitionDelay: bentoInView ? "300ms" : "0ms" }}
              className={`md:col-span-4 bg-white border border-slate-200/90 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-xs transition-all duration-700 ${
                bentoInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-primary-subtle text-primary flex items-center justify-center mb-4 border border-primary/20">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                มีตัวช่วยกระซิบ เมื่อนึกไม่ออก
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-65">
                ถ้าตันหรือคิดคำตอบไม่ทัน มีระบบ Hint แนะนำโครงสร้าง STAR Method
                ช่วยดึงสติและเรียงลำดับเรื่องราวต่อได้ด้วยตัวเอง
              </p>
            </div>

            {/* Card 4: Detailed Skill Gap Analysis */}
            <div
              style={{ transitionDelay: bentoInView ? "450ms" : "0ms" }}
              className={`md:col-span-8 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xs transition-all duration-700 ${
                bentoInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Report Card บอกจุดเด่นและจุดควรปรับ
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
                  ซ้อมเสร็จแล้วไม่เคว้ง ระบบจะสรุปผลประเมินว่าข้อไหนตอบได้ดี
                  และข้อไหนที่ควรเพิ่มบริบทหรือตัวเลขผลลัพธ์เพื่อนำไปซ้อมต่อได้ตรงจุด
                </p>
              </div>

              {/* Progress Bars with animated fill */}
              <div className="w-full md:w-5/12 flex flex-col gap-4">
                {/* Metric 1 */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                    <span className="text-slate-800">
                      โครงสร้างคำตอบ (STAR Method)
                    </span>
                    <span className="text-primary font-bold">88%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-primary rounded-full ${
                        bentoInView ? "animate-progress-92" : "w-0"
                      }`}
                    />
                  </div>
                </div>

                {/* Metric 2 */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                    <span className="text-slate-800">
                      ความตรงประเด็นและชัดเจน
                    </span>
                    <span className="text-primary font-bold">82%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-primary rounded-full ${
                        bentoInView ? "animate-progress-78" : "w-0"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

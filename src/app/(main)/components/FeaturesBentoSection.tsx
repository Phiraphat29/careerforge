"use client";

import { useEffect, useRef, useState } from "react";
import { UserCheck, FileText, Target } from "lucide-react";

export default function FeaturesBentoSection() {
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
    <section
      id="features"
      className="w-full py-16 lg:py-24 bg-white scroll-mt-16"
      ref={bentoRef}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header with scroll trigger */}
        <div
          className={`text-center max-w-2xl mx-auto mb-14 sm:mb-16 transition-all duration-700 ${
            bentoInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary bg-primary-subtle px-3 py-1 rounded-full border border-primary/20 mb-3">
            Core Features
          </span>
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
  );
}


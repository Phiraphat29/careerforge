import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight, BarChart2 } from "lucide-react";

export default function HeroSection() {
  return (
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

          {/* CTA Buttons */}
          <div className="animate-fade-in-up delay-300 flex flex-wrap items-center gap-3.5">
            <Link
              href="/sign-in"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-base transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.99] cursor-pointer"
            >
              <span>เริ่มลองซ้อมสัมภาษณ์</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-base border border-slate-200/90 transition-all duration-200 cursor-pointer"
            >
              <span>ดูขั้นตอนการใช้งาน</span>
            </a>
          </div>

          {/* Quick Highlight Stats */}
          <div className="animate-fade-in-up delay-400 mt-10 pt-8 border-t border-slate-200/70 grid grid-cols-3 gap-6 sm:gap-8 w-full max-w-md">
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                30+
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                อาชีพมาตรฐานไอทีและธุรกิจ
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                3 ระดับ
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                ความเข้มข้นของ HR จำลอง
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-primary">
                STAR
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                เกณฑ์วัดผลมาตรฐานสากล
              </div>
            </div>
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
  );
}


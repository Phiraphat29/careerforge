import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ArrowRight,
  BarChart2,
  UserCheck,
  FileText,
  Target,
} from 'lucide-react';

export default function Page() {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="w-full bg-slate-50/50 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>เตรียมสัมภาษณ์งานยุคใหม่ด้วย AI</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              <span className="inline-block">พิชิตทุกการสัมภาษณ์งาน</span> <br />
              <span className="inline-block">อย่างมั่นใจด้วยพลัง AI</span>
            </h1>

            {/* Description */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-lg mb-8">
              ระบบจำลองการสัมภาษณ์งานอัจฉริยะที่ออกแบบคำถามเฉพาะทางตามสายงานและระดับประสบการณ์ 
              พร้อมประเมินทักษะการสื่อสาร ความตรงประเด็น และไหวพริบอย่างเป็นกลาง
            </p>

            {/* CTA Button */}
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-linear-to-r from-blue-700 via-blue-600 to-blue-500 hover:opacity-90 text-white font-medium text-base transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
            >
              <span>เริ่มต้นใช้งาน</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Column / Hero Media Card */}
          <div className="relative flex justify-center md:justify-end w-full">
            {/* Background Offset Card Accent */}
            <div className="relative w-full max-w-125">
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-full h-full bg-slate-200/50 rounded-[2rem] -z-10" />

              {/* Main Card Container */}
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden relative">
                {/* Window top bar */}
                <div className="h-8 bg-slate-50/90 border-b border-slate-100 flex items-center px-4 gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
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
                  <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-white/95 backdrop-blur-md rounded-xl p-3.5 shadow-lg border border-slate-100/90 max-w-65 z-10">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <BarChart2 className="w-3.5 h-3.5 text-blue-600" />
                      <span className="text-xs font-bold text-slate-800">
                        ข้อเสนอแนะจาก AI
                      </span>
                    </div>
                    {/* Tiny Progress Bar */}
                    <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden mb-2">
                      <div className="h-full bg-blue-600 rounded-full w-3/4" />
                    </div>
                    <p className="text-[11px] leading-snug text-slate-600 font-normal">
                      &ldquo;โครงสร้างคำตอบชัดเจนและตรงประเด็น แนะนำให้เสริมข้อมูลเชิงตัวเลขเพิ่มเติม&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools for Career Advancement Section */}
      <section className="w-full py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-slate-900 tracking-tight mb-3">
              เครื่องมือยกระดับสู่ความสำเร็จในอาชีพ
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              ระบบจำลองสถานการณ์จริงด้วย AI ที่ออกแบบมาเพื่อดึงศักยภาพ
              และเสริมความมั่นใจให้คุณพร้อมในทุกสนามสัมภาษณ์
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Card 1: AI Mock Interviews */}
            <div className="md:col-span-7 bg-[#ffffff] border border-[#E0EBF7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-white text-blue-600 flex items-center justify-center shadow-xs border border-slate-100">
                  <UserCheck className="w-5 h-5 text-blue-600" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white text-blue-600 text-[10px] font-bold tracking-wider uppercase shadow-xs border border-blue-100">
                  วิเคราะห์ผลแบบเรียลไทม์
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  จำลองการสัมภาษณ์ด้วย AI
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  สร้างชุดคำถามแบบไดนามิกตามเรซูเม่และตำแหน่งที่คุณสมัคร พร้อมระบบประเมินเนื้อหาและไหวพริบอย่างเป็นกลาง
                </p>
              </div>
            </div>

            {/* Card 2: Resume Builder */}
            <div className="md:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center border border-slate-100">
                <FileText className="w-5 h-5 text-slate-600" />
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  สร้างเรซูเม่อย่างมืออาชีพ
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  AI ช่วยจัดโครงสร้าง ขัดเกลาสำนวนภาษา และแนะนำคีย์เวิร์ดสำคัญที่ตรงกับตำแหน่งงานที่คุณต้องการสมัครโดยเฉพาะ
                </p>
              </div>
            </div>

            {/* Card 3: Behavioral Coaching */}
            <div className="md:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                โค้ชชิ่งการตอบเชิงพฤติกรรม
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-65">
                AI ช่วยโค้ชชิ่งการตอบคำถามด้วยเทคนิค STAR Method เรียบเรียงเรื่องราวให้กระชับ ชัดเจน และเห็นภาพผลงานอย่างเป็นรูปธรรม
              </p>
            </div>

            {/* Card 4: Detailed Skill Gap Analysis */}
            <div className="md:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  เจาะลึกและวิเคราะห์ช่องว่างทักษะ
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
                  AI จะประเมินความพร้อมรอบด้านและ แนะนำแหล่งเรียนรู้และหัวข้อที่คุณต้องทำการบ้านเพิ่มเพื่อปิดทุกช่องว่างทักษะ
                </p>
              </div>

              {/* Progress Bars */}
              <div className="w-full md:w-5/12 flex flex-col gap-4">
                {/* Metric 1 */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                    <span className="text-slate-800">ทักษะการสื่อสาร</span>
                    <span className="text-blue-600 font-bold">92%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full w-[92%]" />
                  </div>
                </div>

                {/* Metric 2 */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                    <span className="text-slate-800">ความเชี่ยวชาญทางเทคนิค</span>
                    <span className="text-blue-600 font-bold">78%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full w-[78%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-8">
        <div className="mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-bold text-slate-900 text-sm block">
              CareerForge
            </span>
            <p className="text-xs text-slate-500 mt-1">
              &copy; {new Date().getFullYear()} CareerForge.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
            >
              นโยบายความเป็นส่วนตัว
            </Link>
            <Link
              href="#"
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
            >
              ข้อกำหนดการให้บริการ
            </Link>
            <div className="flex items-center gap-3 ml-2">
              {/* <a
                href="#"
                className="text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Twitter / X"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.66 1.66 0 0 0-1.67 1.67c0 .92.75 1.67 1.67 1.67a1.67 1.67 0 0 0 1.67-1.67c0-.92-.75-1.67-1.67-1.67" />
                </svg>
              </a> */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

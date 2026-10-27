"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Bot,
  UserRound,
  Award,
  Zap,
  Briefcase,
  TrendingUp,
  AlertCircle,
  X,
  Cpu,
} from "lucide-react";
import SignInButton from "./components/SignInButton";

function AuthErrorAlert() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const [dismissed, setDismissed] = useState(false);

  if (!error || dismissed) return null;

  let errorMessage =
    "เกิดข้อผิดพลาดในการเชื่อมต่อเข้าสู่ระบบ กรุณาลองใหม่อีกครั้ง";
  if (error === "auth_failed") {
    errorMessage = "การยืนยันตัวตนด้วย Google ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง";
  } else if (error === "no_session") {
    errorMessage = "ไม่พบเซสชันการเข้าสู่ระบบ กรุณาลองใหม่อีกครั้ง";
  } else if (error === "callback_error") {
    errorMessage = "เกิดข้อผิดพลาดระหว่างรับการตอบกลับจาก Google";
  }

  return (
    <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200/80 flex items-start gap-3 text-rose-800 text-sm animate-fade-in shadow-xs">
      <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
      <div className="flex-1 font-medium">{errorMessage}</div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="text-rose-400 hover:text-rose-600 transition-colors p-0.5 rounded-md hover:bg-rose-100"
        aria-label="Dismiss error"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function SignInClient() {
  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col justify-between overflow-x-hidden light-theme-page">
      {/* Top Navigation Bar */}
      <header className="w-full px-6 sm:px-10 lg:px-16 py-4 flex items-center justify-between border-b border-slate-200/70 bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-primary transition-colors group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-primary-subtle group-hover:text-primary transition-all duration-200 border border-slate-200/60">
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </div>
          <span>กลับสู่หน้าหลัก</span>
        </Link>

        {/* Right Status Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-slate-600 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>เข้าสู่ระบบอย่างปลอดภัยด้วย Google</span>
        </div>
      </header>

      {/* Main Content Area: Split View on Desktop */}
      <main className="flex-1 flex flex-col lg:flex-row items-stretch justify-center">
        {/* Left Section: Authentication Form & Platform Info */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-12 lg:px-16 py-8 sm:py-10 relative">
          {/* Ambient Glow behind left panel */}
          <div className="pointer-events-none absolute top-12 left-8 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="pointer-events-none absolute bottom-12 right-8 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl -z-10" />

          <div className="w-full max-w-md flex flex-col animate-fade-in-up">
            {/* Brand Logo & Pill */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight bg-linear-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
                  CareerForge
                </span>
                <span className="block text-[11px] font-medium text-slate-400 tracking-wide">
                  สนามซ้อมสัมภาษณ์งานออนไลน์
                </span>
              </div>
            </div>

            {/* Heading & Subtitle */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mt-1 mb-2">
              ยินดีต้อนรับสู่ CareerForge
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              เข้าสู่ระบบเพื่อเริ่มซ้อมตอบคำถามจำลอง บันทึกประวัติการสัมภาษณ์
              และดูข้อเสนอแนะเพื่อเตรียมตัวก่อนเจอสนามจริง
            </p>

            {/* Error Alert if redirected from OAuth callback with error */}
            <Suspense fallback={null}>
              <AuthErrorAlert />
            </Suspense>

            {/* Sign-In Action Card */}
            <div className="relative bg-white rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-200/50 p-5 sm:p-7 overflow-hidden transition-all duration-300">
              {/* Top decorative gradient border accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary to-indigo-600" />

              <div className="mb-5">
                <h2 className="text-base font-bold text-slate-900">
                  เข้าสู่ระบบด้วยบัญชีผู้ใช้
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  คลิกเดียวเพื่อเริ่มใช้งาน ไม่ต้องตั้งรหัสผ่านใหม่
                </p>
              </div>

              {/* Google Sign-in Button */}
              <SignInButton />

              {/* Divider with Text */}
              <div className="relative my-6 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative bg-white px-3 text-[11px] font-medium tracking-wide text-slate-400">
                  พร้อมเริ่มซ้อมได้ทันที
                </div>
              </div>

              {/* Feature List Inside Card */}
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-primary-subtle text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-3 h-3" />
                  </div>
                  <span>
                    <strong className="font-semibold text-slate-900">
                      เริ่มซ้อมได้ฟรี
                    </strong>{" "}
                    ไม่มีค่าใช้จ่ายแอบแฝง ไม่ต้องผูกบัตรเครดิต
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Briefcase className="w-3 h-3" />
                  </div>
                  <span>
                    <strong className="font-semibold text-slate-900">
                      คำถามตรงสายงาน
                    </strong>{" "}
                    จำลองคำถามจากเรซูเม่และ Job Description จริง
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <span>
                    <strong className="font-semibold text-slate-900">
                      วิเคราะห์ตาม STAR Method
                    </strong>{" "}
                    รับ Report Card สรุปจุดเด่นและจุดที่ควรเสริม
                  </span>
                </div>
              </div>
            </div>

            {/* Security Assurance Footer */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>ข้อมูลเรซูเม่และการสัมภาษณ์ของคุณจะถูกเก็บเป็นส่วนตัว</span>
            </div>
          </div>
        </div>

        {/* Right Section: AI Product Preview & Live Showcase (Desktop view) */}
        <div className="hidden lg:flex flex-1 relative bg-white p-12 xl:p-16 flex-col justify-between overflow-hidden border-l border-slate-200/80">
          {/* Background Tech Mesh & Glow Elements */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl animate-glow delay-500" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: "radial-gradient(#1e293b 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Showcase Header */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-subtle border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-4 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>ตัวอย่างห้องซ้อมสัมภาษณ์จริง</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              ซ้อมตอบคำถามทีละข้อ <br />
              <span className="bg-linear-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
                พร้อมรับฟีดแบ็กทันทีหลังตอบ
              </span>
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mt-2 max-w-lg">
              จำลองบทสนทนาถาม-ตอบแบบ Turn-based พร้อมคำถามติดตาม เพื่อให้คุณได้ฝึกคิดและเรียบเรียงคำตอบอย่างเป็นธรรมชาติ
            </p>
          </div>

          {/* Showcase Interactive Window Card */}
          <div className="relative z-10 my-8">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-200/70 overflow-hidden animate-fade-in-scale">
              {/* Window Header Bar */}
              <div className="h-9 bg-slate-50/90 border-b border-slate-200/80 px-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs text-slate-600 font-mono ml-2 font-medium">
                    Mock Interview Session: Frontend Developer
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>สถานะ: พร้อมซ้อม</span>
                </div>
              </div>

              {/* Chat Conversation Preview (Harmonized, Staggered & Clean) */}
              <div className="p-5 space-y-4 font-sans text-xs sm:text-[13px] bg-slate-50/50">
                {/* 1. AI HR Question Message */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 text-primary flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="max-w-[80%] bg-white border border-slate-200/80 rounded-2xl rounded-tl-xs p-3.5 text-slate-800 leading-relaxed shadow-2xs">
                    <p>
                      &ldquo;สวัสดีครับ ช่วยแนะนำตัวสั้นๆ และเล่าประสบการณ์พัฒนาเว็บด้วย Next.js และ Tailwind CSS ให้ฟังหน่อยครับ&rdquo;
                    </p>
                  </div>
                </div>

                {/* 2. Candidate Answer Message with HR Advice */}
                <div className="flex items-start gap-3 justify-end">
                  <div className="max-w-[80%] flex flex-col items-end">
                    <div className="bg-linear-to-r from-primary to-indigo-600 border border-primary/20 rounded-2xl rounded-tr-xs p-3.5 text-white leading-relaxed shadow-md shadow-primary/20 w-full">
                      <p className="text-white">
                        &ldquo;ผมพัฒนาเว็บด้วย Next.js และ Tailwind CSS โดยเน้นโค้ดที่คลีน โหลดไว และ UX/UI ที่ตอบโจทย์ผู้ใช้งานจริงครับ&rdquo;
                      </p>
                    </div>

                    {/* HR Feedback Box */}
                    <div className="mt-2 w-full text-xs bg-indigo-50/80 border border-indigo-100 text-indigo-900 p-2.5 sm:p-3 rounded-xl flex items-start gap-2.5 text-left shadow-2xs">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      <p className="text-[11px] leading-relaxed">
                        <strong className="font-semibold text-indigo-950">ข้อเสนอแนะ:</strong>{" "}
                        ตอบกระชับตรงประเด็นดีแล้ว หากเสริมตัวอย่างฟีเจอร์เด่นหรือความท้าทายที่เคยเจอ จะช่วยให้เห็นภาพการแก้ปัญหาชัดเจนยิ่งขึ้น
                      </p>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-primary border border-primary/40 flex items-center justify-center text-white shrink-0 shadow-md shadow-primary/20 mt-0.5">
                    <UserRound className="w-4.5 h-4.5" />
                  </div>
                </div>

                {/* 3. AI HR Follow-up Question */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 text-primary flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="max-w-[80%] bg-white border border-slate-200/80 rounded-2xl rounded-tl-xs p-3.5 text-slate-800 leading-relaxed shadow-2xs">
                    <p>
                      &ldquo;หากดีไซน์มีความซับซ้อนจนกระทบต่อ Performance คุณมีแนวทางสื่อสารและปรับจูนกับทีมดีไซน์อย่างไรครับ?&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Feature Badges */}
          <div className="relative z-10 grid grid-cols-3 gap-3">
            <div className="bg-white border border-slate-200/80 rounded-xl p-3 text-center shadow-xs">
              <Cpu className="w-4 h-4 text-primary mx-auto mb-1" />
              <div className="text-[11px] font-bold text-slate-800">
                ตอบสนองลื่นไหล
              </div>
              <div className="text-[10px] text-slate-500">
                ระบบประมวลผลคำตอบไว
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-3 text-center shadow-xs">
              <TrendingUp className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-slate-800">
                STAR Method
              </div>
              <div className="text-[10px] text-slate-500">โครงสร้างคำตอบสากล</div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-3 text-center shadow-xs">
              <Award className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-slate-800">
                Report Card สรุปผล
              </div>
              <div className="text-[10px] text-slate-500">เห็นจุดเด่นและจุดควรปรับ</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

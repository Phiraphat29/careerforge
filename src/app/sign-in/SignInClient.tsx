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
    Star,
    Award,
    Zap,
    Briefcase,
    TrendingUp,
    AlertCircle,
    X,
    Cpu,
} from "lucide-react";
import SignInButton from "@/components/SignInButton";

function AuthErrorAlert() {
    const searchParams = useSearchParams();
    const error = searchParams.get("error");
    const [dismissed, setDismissed] = useState(false);

    if (!error || dismissed) return null;

    let errorMessage = "เกิดข้อผิดพลาดในการเชื่อมต่อเข้าสู่ระบบ กรุณาลองใหม่อีกครั้ง";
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
        <div className="min-h-screen w-full bg-slate-50 flex flex-col justify-between overflow-x-hidden">
            {/* Top Navigation Bar */}
            <header className="w-full px-6 sm:px-10 lg:px-16 py-4 flex items-center justify-between border-b border-slate-200/70 bg-white/80 backdrop-blur-md sticky top-0 z-30">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors group cursor-pointer"
                >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-all duration-200 border border-slate-200/60">
                        <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                    </div>
                    <span>กลับสู่หน้าหลัก</span>
                </Link>

                {/* Right Status Badge */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>ระบบความปลอดภัยระดับสูง</span>
                </div>
            </header>

            {/* Main Content Area: Split View on Desktop */}
            <main className="flex-1 flex flex-col lg:flex-row items-stretch justify-center">
                {/* Left Section: Authentication Form & Platform Info */}
                <div className="flex-1 flex items-center justify-center px-6 py-10 sm:px-12 lg:px-16 relative">
                    {/* Ambient Glow behind left panel */}
                    <div className="pointer-events-none absolute top-12 left-8 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl -z-10" />
                    <div className="pointer-events-none absolute bottom-12 right-8 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl -z-10" />

                    <div className="w-full max-w-md flex flex-col animate-fade-in-up">
                        {/* Brand Logo & Pill */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <div>
                                <span className="text-xl font-bold bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                    CareerForge
                                </span>
                                <span className="block text-[11px] font-medium text-slate-400 tracking-wide">
                                    AI-POWERED PLATFORM
                                </span>
                            </div>
                        </div>

                        {/* Heading & Subtitle */}
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mt-1 mb-2">
                            ยินดีต้อนรับสู่ CareerForge
                        </h1>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                            ลงชื่อเข้าใช้เพื่อเริ่มต้นฝึกซ้อมสัมภาษณ์งานกับ AI อัจฉริยะ ประเมินผลแบบเรียลไทม์ และเตรียมตัวให้พร้อมสำหรับงานในฝัน
                        </p>

                        {/* Error Alert if redirected from OAuth callback with error */}
                        <Suspense fallback={null}>
                            <AuthErrorAlert />
                        </Suspense>

                        {/* Sign-In Action Card */}
                        <div className="relative bg-white rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-200/50 p-6 sm:p-7 overflow-hidden transition-all duration-300">
                            {/* Top decorative gradient border accent */}
                            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-400" />

                            <div className="mb-5">
                                <h2 className="text-base font-bold text-slate-900">
                                    เข้าสู่ระบบด้วยบัญชีผู้ใช้
                                </h2>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    รวดเร็ว ปลอดภัย ไม่ต้องจำรหัสผ่าน
                                </p>
                            </div>

                            {/* Google Sign-in Button */}
                            <SignInButton />

                            {/* Divider with Text */}
                            <div className="relative my-6 flex items-center justify-center">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-200" />
                                </div>
                                <div className="relative bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                                    สิทธิประโยชน์ที่คุณจะได้รับ
                                </div>
                            </div>

                            {/* Feature List Inside Card */}
                            <div className="space-y-3">
                                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                                    <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <Zap className="w-3 h-3" />
                                    </div>
                                    <span>
                                        <strong className="font-semibold text-slate-900">เริ่มใช้งานได้ฟรีทันที</strong> ไม่ต้องผูกบัตรเครดิต ไม่มีค่าใช้จ่ายแอบแฝง
                                    </span>
                                </div>

                                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                                    <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <Briefcase className="w-3 h-3" />
                                    </div>
                                    <span>
                                        <strong className="font-semibold text-slate-900">ครอบคลุม 30+ อาชีพ</strong> คำถามเฉพาะทางตรงตามเรซูเม่และ Job Description
                                    </span>
                                </div>

                                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle2 className="w-3 h-3" />
                                    </div>
                                    <span>
                                        <strong className="font-semibold text-slate-900">วิเคราะห์ตาม STAR Method</strong> รับ Report Card สรุปจุดแข็งและข้อควรปรับปรุง
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Security Assurance Footer */}
                        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>ข้อมูลเรซูเม่และการสัมภาษณ์ของคุณจะถูกเก็บเป็นความลับ</span>
                        </div>

                        {/* Terms footnote */}
                        <p className="mt-4 text-center text-[11px] text-slate-400 leading-relaxed">
                            การดำเนินการต่อถือว่าคุณยอมรับ{" "}
                            <span className="text-slate-600 underline underline-offset-2">ข้อกำหนดการใช้งาน</span>{" "}
                            และ{" "}
                            <span className="text-slate-600 underline underline-offset-2">นโยบายความเป็นส่วนตัว</span>{" "}
                            ของ CareerForge
                        </p>
                    </div>
                </div>

                {/* Right Section: AI Product Preview & Live Showcase (Desktop view) */}
                <div className="hidden lg:flex flex-1 relative bg-gradient-to-br from-slate-950 via-[#0B1528] to-[#101b33] p-12 xl:p-16 flex-col justify-between overflow-hidden border-l border-slate-800">
                    {/* Background Tech Mesh & Glow Elements */}
                    <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-glow" />
                    <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl animate-glow delay-500" />
                    <div
                        className="pointer-events-none absolute inset-0 opacity-15"
                        style={{
                            backgroundImage: "radial-gradient(#3b82f6 1px, transparent 1px)",
                            backgroundSize: "28px 28px",
                        }}
                    />

                    {/* Showcase Header */}
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/25 text-blue-300 text-xs font-semibold tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                            <span>AI INTERVIEW SIMULATION PREVIEW</span>
                        </div>
                        <h2 className="text-3xl font-extrabold text-white tracking-tight leading-snug">
                            ซ้อมสัมภาษณ์เหมือนจริง <br />
                            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-300 bg-clip-text text-transparent">
                                พร้อมวิเคราะห์ผลแบบเรียลไทม์
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm leading-relaxed mt-2 max-w-lg">
                            ระบบจำลองห้องสัมภาษณ์แบบ Turn-based โดย AI จะตั้งคำถามเจาะลึกเฉพาะบุคคล พร้อมให้คะแนนและชี้แนะทันที
                        </p>
                    </div>

                    {/* Showcase Interactive Window Card */}
                    <div className="relative z-10 my-8">
                        <div className="bg-slate-900/90 rounded-2xl border border-slate-700/80 shadow-2xl backdrop-blur-xl overflow-hidden animate-fade-in-scale">
                            {/* Window Header Bar */}
                            <div className="h-9 bg-slate-950/80 border-b border-slate-800/80 px-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                    <span className="text-xs text-slate-400 font-mono ml-2">
                                        Mock Interview Session #01
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-800/60">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <span>AI Active</span>
                                </div>
                            </div>

                            {/* Chat Conversation Preview */}
                            <div className="p-5 space-y-4 font-sans text-xs">
                                {/* HR Question Message */}
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shrink-0 shadow-md">
                                        <Bot className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 bg-slate-800/90 border border-slate-700/70 rounded-2xl rounded-tl-sm p-3.5 text-slate-200 leading-relaxed shadow-sm">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-bold text-blue-400 text-[11px]">
                                                AI Interviewer (HR Lead)
                                            </span>
                                            <span className="text-[10px] text-slate-500">คำถามที่ 2/5</span>
                                        </div>
                                        <p>
                                            &ldquo;จากประสบการณ์ที่คุณเคยทำโปรเจกต์ระบบมีผู้ใช้งานสูง ช่วยเล่าเหตุการณ์ที่คุณต้องรับมือกับปัญหาคอขวด (Bottleneck) ให้ฟังหน่อยครับ?&rdquo;
                                        </p>
                                    </div>
                                </div>

                                {/* Candidate Answer Message */}
                                <div className="flex items-start gap-3 justify-end">
                                    <div className="flex-1 bg-blue-600/20 border border-blue-500/40 rounded-2xl rounded-tr-sm p-3.5 text-slate-200 leading-relaxed shadow-sm max-w-sm">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-[10px] text-blue-400">คำตอบของคุณ</span>
                                            <span className="text-[10px] text-emerald-400 font-semibold">
                                                STAR Method Match
                                            </span>
                                        </div>
                                        <p className="text-slate-300">
                                            &ldquo;ผมใช้เทคนิควิเคราะห์ Root Cause โดยเริ่มจากทำ Database Indexing และใส่ Caching Layer ส่งผลให้ Response Time ลดลง 65%...&rdquo;
                                        </p>
                                    </div>
                                    <div className="w-8 h-8 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-200 shrink-0 font-bold text-xs">
                                        YOU
                                    </div>
                                </div>

                                {/* Live AI Feedback Card */}
                                <div className="bg-gradient-to-r from-blue-950/80 to-indigo-950/80 border border-blue-500/30 rounded-xl p-3.5 text-slate-200 shadow-lg">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-1.5">
                                            <Award className="w-4 h-4 text-amber-400" />
                                            <span className="font-bold text-amber-300 text-xs">
                                                การประเมินเบื้องต้น (STAR Score: 94%)
                                            </span>
                                        </div>
                                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                                            ยอดเยี่ยม
                                        </span>
                                    </div>
                                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-2">
                                        <div className="bg-gradient-to-r from-blue-500 to-emerald-400 h-full w-[94%] rounded-full" />
                                    </div>
                                    <p className="text-[11px] text-slate-300 leading-snug">
                                        💡 <strong>คำแนะนำ:</strong> อธิบาย Action และ Result ได้ชัดเจนมาก หากเสริมส่วนของ Task หรือเป้าหมายของทีมอีกนิดจะสมบูรณ์แบบ
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Feature Badges & Testimonial */}
                    <div className="relative z-10 grid grid-cols-3 gap-3">
                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-center">
                            <Cpu className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                            <div className="text-[11px] font-bold text-slate-200">Multi-Model AI</div>
                            <div className="text-[10px] text-slate-400">Gemini & Groq Router</div>
                        </div>

                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-center">
                            <TrendingUp className="w-4 h-4 text-indigo-400 mx-auto mb-1" />
                            <div className="text-[11px] font-bold text-slate-200">STAR Method</div>
                            <div className="text-[10px] text-slate-400">เกณฑ์มาตรฐานสากล</div>
                        </div>

                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-center">
                            <div className="flex justify-center text-amber-400 mb-1">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                            </div>
                            <div className="text-[11px] font-bold text-slate-200">ความมั่นใจ +80%</div>
                            <div className="text-[10px] text-slate-400">จากผู้ใช้งานจริง</div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

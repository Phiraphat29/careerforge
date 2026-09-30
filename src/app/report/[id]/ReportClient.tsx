"use client";

import { useState } from "react";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { Card, Button } from "@heroui/react";
import {
  Trophy,
  ArrowLeft,
  Target,
  AlertTriangle,
  Lightbulb,
  MessageCircle,
} from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import ShareSessionAlertDialog from "@/app/report/components/ShareSessionAlertDialog";
import { toggleInterviewVisibility } from "@/app/actions/consent";

interface ReportData {
  overall_score: number;
  strengths: string;
  weaknesses: string;
  advice: string;
}

interface Log {
  turn_number: number;
  question_text: string;
  answer_text: string;
  ai_feedback: string | null;
}

interface ReportClientProps {
  user: User;
  reportId: string;
  jobTitle: string;
  reportData: ReportData;
  logs: Log[];
  isOwnProfile?: boolean;
  isShared?: boolean;
  sessionId: string;
  difficulty?: string | null;
}

export default function ReportClient({
  user,
  jobTitle,
  reportData,
  logs,
  isOwnProfile = true,
  isShared = false,
  sessionId,
  difficulty,
}: ReportClientProps) {
  const router = useRouter();
  const [isPublic, setIsPublic] = useState(isShared);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const handleToggle = async (val: boolean) => {
    if (val) {
      setIsShareModalOpen(true);
    } else {
      setIsUpdating(true);
      setIsPublic(false);
      await toggleInterviewVisibility(sessionId, false);
      setIsUpdating(false);
    }
  };

  const handleConfirmShare = async () => {
    setIsUpdating(true);
    setIsPublic(true);
    await toggleInterviewVisibility(sessionId, true);
    setIsUpdating(false);
  };

  // Parse bullets if AI returns a numbered list or bulleted string
  const formatList = (text: string) => {
    return text
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .map((line, idx) => {
        // Remove starting bullet (- or *) or numbers
        const cleanLine = line.replace(/^[\s*\-\d\.]+\s*/, "").trim();
        return (
          <li key={idx} className="text-slate-600 leading-relaxed text-sm">
            {cleanLine}
          </li>
        );
      });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success-500";
    if (score >= 60) return "text-primary-500";
    if (score >= 40) return "text-warning-500";
    return "text-danger-500";
  };

  const getScoreRingColor = (score: number) => {
    if (score >= 80) return "border-success-500";
    if (score >= 60) return "border-primary-500";
    if (score >= 40) return "border-warning-500";
    return "border-danger-500";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800/50 text-primary-700 dark:text-primary-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Trophy className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            Interview Report Card
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            ผลประเมินการสัมภาษณ์
          </h1>
          <p className="text-slate-500 mt-2 text-lg">
            ตำแหน่ง:{" "}
            <span className="font-semibold text-slate-700">{jobTitle}</span>
            {difficulty && (
              <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-secondary-100 dark:bg-secondary-900/40 text-secondary-800 dark:text-secondary-300 border border-secondary-200 dark:border-secondary-800/50 uppercase tracking-wide align-middle">
                Level: {difficulty}
              </span>
            )}
          </p>

          {isOwnProfile && (
            <div className="mt-6 flex items-center justify-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm max-w-sm w-full">
              <span className="text-sm font-medium text-slate-700">
                แชร์รายงานนี้ให้ Recruiter ดู:
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isPublic}
                disabled={isUpdating}
                onClick={() => handleToggle(!isPublic)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${isPublic ? "bg-secondary-600" : "bg-slate-300"} ${isUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <span className="sr-only">Toggle Share Interview</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${isPublic ? "translate-x-5" : "translate-x-1"}`}
                />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column: Overall Score */}
          <div className="lg:col-span-1">
            <Card className="bg-white border border-slate-200/80 shadow-sm p-8 flex flex-col items-center justify-center h-full text-center rounded-3xl">
              <h2 className="text-lg font-bold text-slate-700 uppercase tracking-wide mb-6">
                คะแนนภาพรวม (Overall Score)
              </h2>

              <div
                className={`w-48 h-48 rounded-full border-12 flex flex-col items-center justify-center ${getScoreRingColor(reportData.overall_score)} shadow-inner mb-6 relative`}
              >
                <div className="absolute inset-0 rounded-full bg-linear-to-b from-white to-slate-50/50 -z-10" />
                <span
                  className={`text-5xl font-black tracking-tighter ${getScoreColor(reportData.overall_score)}`}
                >
                  {reportData.overall_score}
                </span>
                <span className="text-slate-400 font-bold text-sm mt-1">
                  / 100
                </span>
              </div>

              <p className="text-sm text-slate-500 max-w-50 leading-relaxed">
                ประเมินจากหลักเกณฑ์ STAR Method และความสอดคล้องกับตำแหน่งงาน
              </p>
            </Card>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Strengths */}
            <Card className="bg-white border border-success-200/60 dark:border-success-900/50 shadow-sm overflow-hidden rounded-3xl">
              <div className="bg-success-50/80 dark:bg-success-900/20 border-b border-success-100 dark:border-success-900/50 px-5 py-4 rounded-3xl flex items-center gap-2">
                <Target className="w-5 h-5 text-success-600 dark:text-success-400" />
                <h3 className="font-bold text-success-800 dark:text-success-300">
                  จุดแข็งที่พบ (Strengths)
                </h3>
              </div>
              <div className="p-5">
                <ul className="space-y-3 list-disc list-inside">
                  {formatList(reportData.strengths)}
                </ul>
              </div>
            </Card>

            {/* Weaknesses */}
            <Card className="bg-white border border-warning-200/60 dark:border-warning-900/50 shadow-sm overflow-hidden rounded-3xl">
              <div className="bg-warning-50/80 dark:bg-warning-900/20 border-b border-warning-100 dark:border-warning-900/50 px-5 py-4 rounded-3xl flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning-600 dark:text-warning-400" />
                <h3 className="font-bold text-warning-800 dark:text-warning-300">
                  สิ่งที่ควรพัฒนา (Areas for Improvement)
                </h3>
              </div>
              <div className="p-5">
                <ul className="space-y-3 list-disc list-inside">
                  {formatList(reportData.weaknesses)}
                </ul>
              </div>
            </Card>

            {/* Advice */}
            <Card className="bg-white border border-primary-200/60 dark:border-primary-900/50 shadow-sm overflow-hidden rounded-3xl">
              <div className="bg-primary-50/80 dark:bg-primary-900/20 border-b border-primary-100 dark:border-primary-900/50 px-5 py-4 rounded-3xl flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <h3 className="font-bold text-primary-800 dark:text-primary-300">
                  คำแนะนำจาก HR AI (Advice)
                </h3>
              </div>
              <div className="p-5">
                <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-wrap">
                  {reportData.advice}
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Transcript Section */}
        <div className="mt-12">
          <h2 className="text-xl font-extrabold text-slate-800 mb-6 flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-secondary-500" />
            บันทึกการสนทนา (Interview Transcript)
          </h2>
          <Card className="bg-white border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 sm:p-6 space-y-8">
              {logs && logs.length > 0 ? (
                logs.map((log, idx) => (
                  <div key={idx} className="space-y-4">
                    {/* HR Question */}
                    <div className="flex gap-3 sm:gap-4 max-w-[90%] mr-auto">
                      <div className="w-8 h-8 rounded-full shrink-0 bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-[10px] border border-primary-200">
                        HR
                      </div>
                      <div className="flex flex-col items-start">
                        <div className="p-3 sm:p-4 rounded-2xl bg-slate-100 text-slate-800 rounded-tl-sm">
                          <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                            {log.question_text}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Candidate Answer */}
                    <div className="flex gap-3 sm:gap-4 max-w-[90%] ml-auto flex-row-reverse">
                      <div className="w-8 h-8 rounded-full shrink-0 bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-[10px] border border-slate-300">
                        ME
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="p-3 sm:p-4 rounded-2xl bg-primary-600 text-white rounded-tr-sm shadow-md">
                          <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap text-left">
                            {log.answer_text || "(No answer provided)"}
                          </p>
                        </div>

                        {log.ai_feedback && (
                          <div className="mt-2 text-xs sm:text-sm bg-secondary-50 dark:bg-secondary-900/30 border border-secondary-200 dark:border-secondary-800/60 text-secondary-700 dark:text-secondary-300 p-3 sm:p-4 rounded-xl flex items-start gap-2 max-w-full text-left">
                            <p className="leading-relaxed text-justify">
                              <b>คำแนะนำ:</b> {log.ai_feedback}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-500">
                  ไม่พบข้อมูลบันทึกการสนทนา
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            variant="outline"
            onPress={() =>
              isOwnProfile ? router.push("/jobs") : router.back()
            }
            className="border-slate-300 text-slate-700 font-semibold flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {isOwnProfile ? "กลับไปหน้าหางาน" : "กลับหน้า Recruiter"}
          </Button>

          {isOwnProfile && (
            <Button
              size="lg"
              onPress={() => router.push("/jobs")}
              className="bg-primary-600 hover:bg-primary-700 shadow-md shadow-primary-500/30 text-white font-semibold flex items-center gap-2"
            >
              <Trophy className="w-4 h-4" />
              ไปดูงานที่ระบบแนะนำ
            </Button>
          )}
        </div>
      </main>

      <ShareSessionAlertDialog
        isOpen={isShareModalOpen}
        onOpenChange={setIsShareModalOpen}
        onConfirm={handleConfirmShare}
      />

      <Footer />
    </div>
  );
}

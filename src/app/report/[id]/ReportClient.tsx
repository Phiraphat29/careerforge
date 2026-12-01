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
  RotateCcw,
  FileText,
  UserRound,
} from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import ShareSessionAlertDialog from "@/app/report/components/ShareSessionAlertDialog";
import DifficultyModal from "@/app/jobs/components/DifficultyModal";
import HrAvatar from "@/components/HrAvatar";
import { toggleInterviewVisibility } from "@/app/actions/consent";
import { getHRGenderFromSessionId } from "@/services/ai/prompts/interview";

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
  jobId?: string | null;
  jobTitle: string;
  reportData: ReportData;
  logs: Log[];
  isOwnProfile?: boolean;
  isShared?: boolean;
  sessionId: string;
  difficulty?: string | null;
  candidateUserId?: string | null;
  canViewCandidateResume?: boolean;
  candidateAvatarUrl?: string | null;
}

export default function ReportClient({
  user,
  jobId,
  jobTitle,
  reportData,
  logs,
  isOwnProfile = true,
  isShared = false,
  sessionId,
  difficulty,
  candidateUserId,
  canViewCandidateResume = false,
  candidateAvatarUrl,
}: ReportClientProps) {
  const router = useRouter();
  const hrGender = getHRGenderFromSessionId(sessionId);
  const resolvedCandidateAvatar =
    candidateAvatarUrl || (isOwnProfile ? user.user_metadata?.avatar_url || null : null);
  const [isPublic, setIsPublic] = useState(isShared);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isDifficultyModalOpen, setIsDifficultyModalOpen] = useState(false);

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

  // Parse bullets if AI returns a numbered list (newline or inline) or bulleted string
  const formatList = (text: string, textClassName = "text-muted") => {
    if (!text) return null;

    let normalized = text.trim();
    if (/(?:^|\s)1\.\s/.test(normalized) && /\s2\.\s/.test(normalized)) {
      normalized = normalized.replace(/\s+(?=\d+\.\s)/g, "\n");
    }

    return normalized
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .map((line, idx) => {
        // Remove starting bullet (-, •, *) or numbers (1., 2.)
        const cleanLine = line.replace(/^\s*(?:[-•*]|\d+\.)\s*/, "").trim();
        return (
          <li key={idx} className={`${textClassName} leading-relaxed text-sm`}>
            {cleanLine}
          </li>
        );
      });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-primary";
    if (score >= 40) return "text-warning";
    return "text-danger";
  };

  const getScoreRingColor = (score: number) => {
    if (score >= 80) return "border-success";
    if (score >= 60) return "border-primary";
    if (score >= 40) return "border-warning";
    return "border-danger";
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <Trophy className="w-4 h-4 text-primary" />
            Interview Report Card
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            ผลประเมินการสัมภาษณ์
          </h1>
          <p className="text-muted mt-2 text-lg">
            ตำแหน่ง:{" "}
            <span className="font-semibold text-foreground">{jobTitle}</span>
            {difficulty && (
              <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/30 uppercase tracking-wide align-middle">
                Level: {difficulty}
              </span>
            )}
          </p>

          {isOwnProfile && (
            <div className="mt-6 flex items-center justify-center gap-3 bg-surface p-3 rounded-xl border border-border shadow-xs max-w-sm w-full">
              <span className="text-sm font-medium text-foreground">
                แชร์รายงานนี้ให้ Recruiter ดู:
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isPublic}
                disabled={isUpdating}
                onClick={() => handleToggle(!isPublic)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${isPublic ? "bg-primary" : "bg-muted"} ${isUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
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
            <Card className="bg-surface border border-border shadow-xs p-8 flex flex-col items-center justify-center h-full text-center rounded-2xl">
              <h2 className="text-lg font-bold text-foreground uppercase tracking-wide mb-6">
                คะแนนภาพรวม
              </h2>

              <div
                className={`w-48 h-48 rounded-full border-12 flex flex-col items-center justify-center ${getScoreRingColor(reportData.overall_score)} shadow-inner mb-6 relative`}
              >
                <div className="absolute inset-0 rounded-full bg-linear-to-b from-surface to-surface-raised -z-10" />
                <span
                  className={`text-5xl font-black tracking-tighter ${getScoreColor(reportData.overall_score)}`}
                >
                  {reportData.overall_score}
                </span>
                <span className="text-muted font-bold text-sm mt-1">/ 100</span>
              </div>

              <p className="text-sm text-muted max-w-50 leading-relaxed">
                ประเมินจากหลักเกณฑ์ STAR Method และความสอดคล้องกับตำแหน่งงาน
              </p>
            </Card>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Strengths */}
            <Card className="bg-surface border border-success/30 shadow-xs overflow-hidden rounded-2xl">
              <div className="bg-success/10 border-b border-success/20 px-5 py-4 rounded-t-2xl flex items-center gap-2">
                <Target className="w-5 h-5 text-success" />
                <h3 className="font-bold text-success">จุดแข็งที่พบ</h3>
              </div>
              <div className="p-5">
                <ul className="space-y-2.5 list-disc pl-5">
                  {formatList(reportData.strengths, "text-muted")}
                </ul>
              </div>
            </Card>

            {/* Weaknesses */}
            <Card className="bg-surface border border-warning/30 shadow-xs overflow-hidden rounded-2xl">
              <div className="bg-warning/10 border-b border-warning/20 px-5 py-4 rounded-t-2xl flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                <h3 className="font-bold text-warning">สิ่งที่ควรพัฒนา</h3>
              </div>
              <div className="p-5">
                <ul className="space-y-2.5 list-disc pl-5">
                  {formatList(reportData.weaknesses, "text-muted")}
                </ul>
              </div>
            </Card>

            {/* Advice */}
            <Card className="bg-surface border border-primary/30 shadow-xs overflow-hidden rounded-2xl">
              <div className="bg-primary/10 border-b border-primary/20 px-5 py-4 rounded-t-2xl flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-primary">คำแนะนำจาก AI</h3>
              </div>
              <div className="p-5">
                <ul className="space-y-2.5 list-disc pl-5">
                  {formatList(reportData.advice, "text-foreground")}
                </ul>
              </div>
            </Card>
          </div>
        </div>

        {/* Transcript Section */}
        <div className="mt-12">
          <h2 className="text-xl font-extrabold text-foreground mb-6 flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-primary" />
            บันทึกการสนทนา (Interview Transcript)
          </h2>
          <Card className="bg-surface border border-border shadow-xs overflow-hidden flex flex-col rounded-2xl">
            <div className="p-4 sm:p-6 space-y-8">
              {logs && logs.length > 0 ? (
                logs.map((log, idx) => (
                  <div key={idx} className="space-y-4">
                    {/* HR Question */}
                    <div className="flex gap-3 sm:gap-4 max-w-[90%] mr-auto">
                      <HrAvatar gender={hrGender} />
                      <div className="flex flex-col items-start">
                        <div className="p-3 sm:p-4 rounded-2xl bg-surface-raised text-foreground border border-border/50 rounded-tl-xs">
                          <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                            {log.question_text}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Candidate Answer */}
                    <div className="flex gap-3 sm:gap-4 max-w-[90%] ml-auto flex-row-reverse">
                      {resolvedCandidateAvatar ? (
                        <img
                          src={resolvedCandidateAvatar}
                          alt="Candidate Avatar"
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover shrink-0 border border-border shadow-xs"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full shrink-0 bg-primary text-primary-foreground flex items-center justify-center border border-primary/20">
                          <UserRound className="w-4 h-4" />
                        </div>
                      )}
                      <div className="flex flex-col items-end">
                        <div className="p-3 sm:p-4 rounded-2xl bg-primary text-primary-foreground rounded-tr-xs shadow-xs">
                          <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap text-left">
                            {log.answer_text || "(No answer provided)"}
                          </p>
                        </div>

                        {log.ai_feedback && (
                          <div className="mt-2 text-xs sm:text-sm bg-success/10 border border-success/30 text-success p-3 sm:p-4 rounded-xl flex items-start gap-2 max-w-full text-left">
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
                <div className="text-center py-8 text-muted">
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
            className="border-border text-foreground font-semibold flex items-center gap-2 hover:bg-surface-hover rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            {isOwnProfile ? "กลับไปหน้าหางาน" : "กลับหน้า Recruiter"}
          </Button>

          {isOwnProfile && jobId && (
            <Button
              size="lg"
              onPress={() => setIsDifficultyModalOpen(true)}
              className="bg-primary hover:bg-primary-hover shadow-xs text-primary-foreground font-semibold flex items-center gap-2 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              ซ้อมสัมภาษณ์ตำแหน่งนี้อีกครั้ง
            </Button>
          )}

          {!isOwnProfile && canViewCandidateResume && candidateUserId && (
            <Button
              size="lg"
              onPress={() =>
                router.push(`/resume-preview?userId=${candidateUserId}`)
              }
              className="bg-primary hover:bg-primary-hover shadow-xs text-primary-foreground font-semibold flex items-center gap-2 rounded-xl cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              ดูเรซูเม่ของผู้สมัคร
            </Button>
          )}
        </div>
      </main>

      <ShareSessionAlertDialog
        isOpen={isShareModalOpen}
        onOpenChange={setIsShareModalOpen}
        onConfirm={handleConfirmShare}
      />

      <DifficultyModal
        isOpen={isDifficultyModalOpen}
        onOpenChange={setIsDifficultyModalOpen}
        jobId={jobId ?? null}
      />

      <Footer />
    </div>
  );
}

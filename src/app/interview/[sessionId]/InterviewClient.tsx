"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { Button, Card, Spinner } from "@heroui/react";
import { CheckCircle2, Lightbulb, LogOut, UserRound, AlertTriangle, Mic } from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import DeleteSessionAlertDialog from "@/components/DeleteSessionAlertDialog";
import InterviewInputArea from "../components/InterviewInputArea";
import WarningModal from "../components/WarningModal";
import StreamingMessage from "../components/StreamingMessage";
import HrAvatar from "@/components/HrAvatar";
import { getHRGenderFromSessionId } from "@/services/ai/prompts/interview";

interface InterviewClientProps {
  user: User;
  session: any;
  jobTitle: string;
  logs: any[];
}

interface Message {
  role: "ai" | "user";
  content: string;
  feedback?: string;
  isStreaming?: boolean;
}

export default function InterviewClient({
  user,
  session,
  jobTitle,
  logs,
}: InterviewClientProps) {
  const router = useRouter();
  const hrGender = getHRGenderFromSessionId(session.session_id);
  const candidateAvatarUrl = user.user_metadata?.avatar_url || null;

  // Construct initial messages and turn from DB logs
  const initialMessages: Message[] = [];
  let maxTurn = 1;

  logs.forEach((log) => {
    if (log.turn_number > maxTurn) maxTurn = log.turn_number;
    if (log.question_text) {
      initialMessages.push({ role: "ai", content: log.question_text });
    }
    if (log.answer_text) {
      initialMessages.push({
        role: "user",
        content: log.answer_text,
        feedback: log.ai_feedback,
      });
    }
  });

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isSending, setIsSending] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isQuitting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [turn, setTurn] = useState(maxTurn);

  const [showHintBtn, setShowHintBtn] = useState(false);
  const [currentHint, setCurrentHint] = useState<string | null>(null);
  const [isFetchingHint, setIsFetchingHint] = useState(false);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [unfocusCount, setUnfocusCount] = useState(0);
  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const lastUnfocusTime = useRef<number>(0);

  // Load initial unfocus count from sessionStorage
  useEffect(() => {
    const savedCount = sessionStorage.getItem(`unfocus_${session.session_id}`);
    if (savedCount) {
      setUnfocusCount(parseInt(savedCount, 10));
    }
  }, [session.session_id]);

  useEffect(() => {
    const handleUnfocus = () => {
      // Avoid triggering when evaluating or already finished
      if (isEvaluating || turn > 5) return;
      
      const now = Date.now();
      // Debounce by 1 second to prevent double counting from blur + visibilitychange firing at the same time
      if (now - lastUnfocusTime.current < 1000) return;
      
      lastUnfocusTime.current = now;
      setUnfocusCount((prev) => {
        const newCount = prev + 1;
        sessionStorage.setItem(`unfocus_${session.session_id}`, newCount.toString());
        if (prev === 0) setIsWarningModalOpen(true);
        return newCount;
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleUnfocus();
      }
    };

    window.addEventListener("blur", handleUnfocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("blur", handleUnfocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isEvaluating, turn]);

  const isAnyStreaming = messages.some((m) => m.isStreaming);

  const handleStreamingFinish = (msgIdx: number) => {
    setMessages((prev) =>
      prev.map((m, idx) => (idx === msgIdx ? { ...m, isStreaming: false } : m))
    );
  };

  const handleSkipStreaming = () => {
    if (isAnyStreaming) {
      setMessages((prev) =>
        prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m))
      );
    }
  };

  // Stream Turn 1 question when candidate enters the room freshly
  const isInitialTurnOne = logs.length === 1 && !logs[0].answer_text;
  useEffect(() => {
    if (isInitialTurnOne) {
      const key = `streamed_turn1_${session.session_id}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "true");
        setMessages((prev) =>
          prev.map((m, idx) => (idx === 0 ? { ...m, isStreaming: true } : m))
        );
      }
    }
  }, [isInitialTurnOne, session.session_id]);

  // Idle Timer logic
  useEffect(() => {
    if (isSending || isEvaluating || isQuitting || isAnyStreaming || turn > 5) {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      setShowHintBtn(false);
      return;
    }

    const resetTimer = () => {
      setShowHintBtn(false);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        setShowHintBtn(true);
      }, 30000); // 30 seconds
    };

    resetTimer();

    window.addEventListener("keydown", resetTimer);
    return () => {
      window.removeEventListener("keydown", resetTimer);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [isSending, isEvaluating, isQuitting, isAnyStreaming, turn]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isEvaluating, isSending, isAnyStreaming]);

  const handleSend = async (currentAnswer: string): Promise<boolean> => {
    setCurrentHint(null);
    setShowHintBtn(false);
    setMessages((prev) => [...prev, { role: "user", content: currentAnswer }]);
    setIsSending(true);

    try {
      const res = await fetch("/api/interview/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.session_id,
          turnNumber: turn,
          answerText: currentAnswer,
          messages,
          unfocusCount,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send answer");

      // Update the last user message with feedback if any
      if (data.feedback) {
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastUserIndex = newMessages.length - 1;
          if (
            lastUserIndex >= 0 &&
            newMessages[lastUserIndex].role === "user"
          ) {
            newMessages[lastUserIndex].feedback = data.feedback;
          }
          return newMessages;
        });
      }

      if (data.isFinished || turn >= 5) {
        setIsEvaluating(true);
        setIsSending(false);
        // Call evaluator
        const evalRes = await fetch("/api/interview/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: session.session_id,
            messages: [...messages, { role: "user", content: currentAnswer }],
            unfocusCount: unfocusCount,
          }),
        });
        const evalData = await evalRes.json();
        if (!evalRes.ok)
          throw new Error(evalData.error || "Failed to evaluate");

        router.push(`/report/${evalData.reportId}`);
        return true;
      }

      // Add next AI question
      setTurn(data.nextTurnNumber);
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: data.nextQuestion, isStreaming: true },
      ]);
      return true;
    } catch (err: any) {
      console.error(err);
      alert(err.message || "เกิดข้อผิดพลาดในการส่งข้อความ");
      // Remove the user message if it failed so they can try again
      setMessages((prev) => prev.slice(0, -1));
      return false;
    } finally {
      setIsSending(false);
    }
  };

  const handleGetHint = async () => {
    const lastAiMsg = [...messages].reverse().find((m) => m.role === "ai");
    if (!lastAiMsg) return;

    setIsFetchingHint(true);
    setCurrentHint(null);
    try {
      const res = await fetch("/api/interview/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: lastAiMsg.content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setCurrentHint(data.hint);
      setShowHintBtn(false);
    } catch (err: any) {
      console.error(err);
      alert("ไม่สามารถดึงคำใบ้ได้: " + err.message);
    } finally {
      setIsFetchingHint(false);
    }
  };

  const handleQuit = () => {
    setIsDeleteDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center select-none">
        {unfocusCount > 0 && (
          <div className="w-full mb-4 bg-danger/10 border border-danger/30 text-danger px-4 py-3 rounded-xl flex items-center gap-3 animate-fade-in-up shadow-xs">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span className="text-sm font-medium">
              ระบบตรวจพบการสลับหน้าจอไปแล้ว {unfocusCount} ครั้ง (ข้อมูลนี้จะถูกบันทึกลงใบประเมิน)
            </span>
          </div>
        )}

        {/* Header */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center bg-surface p-4 sm:px-6 rounded-2xl shadow-xs border border-border mb-6 shrink-0">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Mic className="w-5 h-5 text-primary shrink-0" />
              <span>
                จำลองสัมภาษณ์: <span className="text-primary">{jobTitle}</span>
              </span>
            </h1>
            <p className="text-muted text-sm mt-1">
              พยายามตอบคำถามโดยใช้หลัก STAR Method (Situation, Task, Action,
              Result)
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-muted uppercase tracking-wider">
                ความคืบหน้า
              </span>
              <div className="bg-muted/30 rounded-full h-2.5 w-24 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-500 ease-out"
                  style={{ width: `${(Math.min(turn, 5) / 5) * 100}%` }}
                />
              </div>
              <span className="text-sm font-bold text-primary">
                {Math.min(turn, 5)}/5
              </span>
            </div>

            <Button
              size="sm"
              variant="ghost"
              onPress={handleQuit}
              isDisabled={isSending || isEvaluating || isQuitting}
              className="font-medium text-danger hover:bg-danger/10 rounded-xl"
            >
              {isQuitting ? (
                <Spinner size="sm" color="current" />
              ) : (
                <LogOut className="w-4 h-4 mr-1" />
              )}
              ยกเลิก
            </Button>
          </div>
        </div>

        {/* Chat Box */}
        <Card
          onClick={handleSkipStreaming}
          className="flex-1 bg-surface border border-border shadow-xs overflow-hidden flex flex-col mb-4 min-h-100 rounded-2xl select-none"
        >
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 select-none">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 sm:gap-4 max-w-[90%] select-none ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                {msg.role === "ai" ? (
                  <HrAvatar gender={hrGender} />
                ) : candidateAvatarUrl ? (
                  <img
                    src={candidateAvatarUrl}
                    alt="Candidate Avatar"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover shrink-0 border border-border shadow-xs"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full shrink-0 bg-primary text-primary-foreground flex items-center justify-center shadow-xs">
                    <UserRound className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`flex flex-col select-none ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`p-3 sm:p-4 rounded-2xl select-none ${
                      msg.role === "ai"
                        ? "bg-surface-raised text-foreground border border-border/50 rounded-tl-xs"
                        : "bg-primary text-primary-foreground rounded-tr-xs shadow-xs"
                    }`}
                  >
                    {msg.role === "ai" ? (
                      <StreamingMessage
                        content={msg.content}
                        isStreaming={msg.isStreaming}
                        onUpdate={() =>
                          messagesEndRef.current?.scrollIntoView({
                            behavior: "smooth",
                          })
                        }
                        onFinish={() => handleStreamingFinish(idx)}
                      />
                    ) : (
                      <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap select-none">
                        {msg.content}
                      </p>
                    )}
                  </div>

                  {msg.feedback && (
                    <div className="mt-2 text-xs sm:text-sm bg-success/10 border border-success/30 text-success p-3 sm:p-4 rounded-xl flex items-start gap-2 max-w-full text-left animate-fade-in-up select-none">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-success" />
                      <p className="leading-relaxed text-justify select-none">
                        <b>คำแนะนำจาก HR:</b> {msg.feedback}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isSending && !isEvaluating && (
              <div className="flex gap-3 sm:gap-4 max-w-[80%] mr-auto items-center text-muted">
                <Spinner size="sm" color="current" />
                <span className="text-sm animate-pulse">
                  HR กำลังพิมพ์คำถามถัดไป...
                </span>
              </div>
            )}

            {isEvaluating && (
              <div className="flex flex-col items-center justify-center p-8 text-primary gap-4 bg-primary-subtle rounded-xl border border-primary/20 my-4 animate-fade-in-up">
                <Spinner size="lg" />
                <div className="text-center">
                  <p className="font-bold text-lg">โปรดรอสักครู่</p>
                  <p className="text-sm text-primary/80 mt-1">
                    ขณะนี้ HR กำลังประเมินการสัมภาษณ์ของคุณ
                  </p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {currentHint && (
            <div className="mx-4 sm:mx-6 mb-4 p-3 sm:p-4 bg-warning/10 border border-warning/30 rounded-xl flex items-start gap-3 animate-fade-in-up select-none">
              <Lightbulb className="w-5 h-5 text-warning shrink-0 mt-0.5" />
              <div className="text-sm text-warning leading-relaxed select-none">
                <span className="font-bold">คำใบ้</span> {currentHint}
              </div>
            </div>
          )}

          <InterviewInputArea
            onSend={handleSend}
            isSending={isSending}
            isEvaluating={isEvaluating}
            isQuitting={isQuitting}
            isStreaming={isAnyStreaming}
            showHintBtn={showHintBtn}
            isFetchingHint={isFetchingHint}
            handleGetHint={handleGetHint}
          />
        </Card>
      </main>

      <Footer />

      <DeleteSessionAlertDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        sessionId={session.session_id}
        onSuccess={() => router.push("/jobs")}
      />

      <WarningModal 
        isOpen={isWarningModalOpen}
        onOpenChange={setIsWarningModalOpen}
        unfocusCount={unfocusCount}
      />
    </div>
  );
}

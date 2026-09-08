"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { Button, Card, Spinner, TextArea, Avatar } from "@heroui/react";
import { Send, CheckCircle2, Lightbulb } from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

interface InterviewClientProps {
  user: User;
  jobId: string;
  jobTitle: string;
  difficulty: string;
}

interface Message {
  role: "ai" | "user";
  content: string;
  feedback?: string;
}

export default function InterviewClient({
  user,
  jobId,
  jobTitle,
  difficulty,
}: InterviewClientProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [turn, setTurn] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const [showHintBtn, setShowHintBtn] = useState(false);
  const [currentHint, setCurrentHint] = useState<string | null>(null);
  const [isFetchingHint, setIsFetchingHint] = useState(false);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Idle Timer logic
  useEffect(() => {
    if (loading || isSending || isEvaluating || !!error || turn > 5) {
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
  }, [loading, isSending, isEvaluating, error, turn]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isEvaluating]);

  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const initSession = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/interview/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ jobId, difficulty }),
        });

        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || "Failed to initialize interview");

        setSessionId(data.sessionId);
        setTurn(data.turnNumber);
        setMessages([{ role: "ai", content: data.question }]);
      } catch (err: any) {
        setError(err.message || "เกิดข้อผิดพลาดในการเริ่มต้นเซสชัน");
      } finally {
        setLoading(false);
      }
    };

    initSession();
  }, [jobId]);

  const handleSend = async () => {
    if (!answer.trim() || !sessionId || isSending || isEvaluating) return;

    const currentAnswer = answer.trim();
    setAnswer("");
    setCurrentHint(null);
    setShowHintBtn(false);
    setMessages((prev) => [...prev, { role: "user", content: currentAnswer }]);
    setIsSending(true);

    try {
      const res = await fetch("/api/interview/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          turnNumber: turn,
          answerText: currentAnswer,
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
            sessionId,
            messages: [...messages, { role: "user", content: currentAnswer }],
          }),
        });
        const evalData = await evalRes.json();
        if (!evalRes.ok)
          throw new Error(evalData.error || "Failed to evaluate");

        router.push(`/report/${evalData.reportId}`);
        return;
      }

      // Add next AI question
      setTurn(data.nextTurnNumber);
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: data.nextQuestion },
      ]);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "เกิดข้อผิดพลาดในการส่งข้อความ");
      // Remove the user message if it failed so they can try again
      setMessages((prev) => prev.slice(0, -1));
      setAnswer(currentAnswer);
    } finally {
      setIsSending(false);
    }
  };

  const handleGetHint = async () => {
    const lastAiMsg = [...messages].reverse().find(m => m.role === "ai");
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col h-[calc(100vh-64px)]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 sm:px-6 rounded-2xl shadow-sm border border-slate-200/80 mb-6 shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              🎙️ จำลองสัมภาษณ์:{" "}
              <span className="text-blue-600">{jobTitle}</span>
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              พยายามตอบคำถามโดยใช้หลัก STAR Method (Situation, Task, Action,
              Result)
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              ความคืบหน้า
            </span>
            <div className="bg-slate-100 rounded-full h-2.5 w-24 overflow-hidden">
              <div
                className="bg-blue-600 h-full transition-all duration-500 ease-out"
                style={{ width: `${(Math.min(turn, 5) / 5) * 100}%` }}
              />
            </div>
            <span className="text-sm font-bold text-blue-700">
              {Math.min(turn, 5)}/5
            </span>
          </div>
        </div>

        {/* Chat Box */}
        <Card className="flex-1 bg-white border border-slate-200/80 shadow-sm overflow-hidden flex flex-col mb-4 min-h-100">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {loading && (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3">
                <Spinner size="lg" />
                <p className="animate-pulse font-medium">
                  กำลังเตรียมห้องสัมภาษณ์...
                </p>
              </div>
            )}

            {error && (
              <div className="flex flex-col items-center justify-center h-full text-red-500 gap-3">
                <span className="text-4xl">⚠️</span>
                <p className="font-bold">{error}</p>
                <Button onPress={() => window.location.reload()} size="sm">
                  ลองใหม่อีกครั้ง
                </Button>
              </div>
            )}

            {!loading &&
              !error &&
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 sm:gap-4 max-w-[90%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  <Avatar
                    // icon={msg.role === "ai" ? undefined : <UserIcon size={20} />}
                    // src={msg.role === "ai" ? "https://i.pravatar.cc/150?u=a04258114e29026702d" : undefined} // Placeholder for AI
                    className={`shrink-0 ${msg.role === "ai" ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-600"}`}
                    size="sm"
                  />

                  <div
                    className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`p-3 sm:p-4 rounded-2xl ${
                        msg.role === "ai"
                          ? "bg-slate-100 text-slate-800 rounded-tl-sm"
                          : "bg-blue-600 text-white rounded-tr-sm shadow-md"
                      }`}
                    >
                      <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </p>
                    </div>

                    {msg.feedback && (
                      <div className="mt-2 text-xs sm:text-sm bg-indigo-50 border border-indigo-100 text-indigo-700 p-2 sm:p-3 rounded-lg flex items-start gap-2 max-w-full">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-indigo-500" />
                        <p className="leading-relaxed text-justify">
                          <b>คำแนะนำจาก HR:</b> {msg.feedback}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}

            {isSending && !isEvaluating && (
              <div className="flex gap-3 sm:gap-4 max-w-[80%] mr-auto items-center text-slate-400">
                <Spinner size="sm" color="current" />
                <span className="text-sm animate-pulse">
                  HR กำลังพิมพ์คำถามถัดไป...
                </span>
              </div>
            )}

            {isEvaluating && (
              <div className="flex flex-col items-center justify-center p-8 text-blue-600 gap-4 bg-blue-50/50 rounded-xl border border-blue-100 my-4 animate-fade-in-up">
                <Spinner size="lg" />
                <div className="text-center">
                  <p className="font-bold text-lg">โปรดรอสักครู่</p>
                  <p className="text-sm text-blue-500/80 mt-1">
                    ขณะนี้ HR กำลังประเมินการสัมภาษณ์ของคุณ
                  </p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {currentHint && (
            <div className="mx-4 sm:mx-6 mb-4 p-3 sm:p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 animate-fade-in-up">
              <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800 leading-relaxed">
                <span className="font-bold">คำใบ้จาก The Whisperer:</span> {currentHint}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200/80 shrink-0">
            <div className="flex gap-2 sm:gap-3 items-end">
              <TextArea
                placeholder="พิมพ์คำตอบของคุณที่นี่..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                disabled={loading || isSending || isEvaluating || !!error}
                className="flex-1 text-sm sm:text-base resize-none bg-white border-slate-300 shadow-sm rounded-xl p-3"
                onKeyDown={(e: React.KeyboardEvent<HTMLTextAreaElement>) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              
              {showHintBtn && !currentHint && (
                <Button
                  isIconOnly
                  size="lg"
                  className="shrink-0 bg-amber-100 text-amber-600 hover:bg-amber-200 shadow-sm h-13 w-13 animate-pulse"
                  onPress={handleGetHint}
                  isDisabled={isFetchingHint}
                >
                  {isFetchingHint ? <Spinner size="sm" color="warning" /> : <Lightbulb className="w-5 h-5" />}
                </Button>
              )}

              <Button
                isIconOnly
                size="lg"
                className="shrink-0 bg-blue-600 hover:bg-blue-700 shadow-md h-13 w-13"
                onPress={handleSend}
                isDisabled={
                  !answer.trim() ||
                  loading ||
                  !!error ||
                  isSending ||
                  isEvaluating
                }
              >
                {isSending || isEvaluating ? (
                  <Spinner size="sm" color="current" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </Button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-2">
              เคล็ดลับ: สามารถกด Shift + Enter เพื่อขึ้นบรรทัดใหม่
            </p>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

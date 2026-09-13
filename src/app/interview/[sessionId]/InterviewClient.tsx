"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { Button, Card, Spinner, TextArea, Avatar, toast } from "@heroui/react";
import { Send, CheckCircle2, Lightbulb, LogOut } from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import DeleteSessionAlertDialog from "@/components/DeleteSessionAlertDialog";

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
}

export default function InterviewClient({
  user,
  session,
  jobTitle,
  logs,
}: InterviewClientProps) {
  const router = useRouter();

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
  const [answer, setAnswer] = useState("");
  const [isStarMode, setIsStarMode] = useState(false);
  const [starSituation, setStarSituation] = useState("");
  const [starTask, setStarTask] = useState("");
  const [starAction, setStarAction] = useState("");
  const [starResult, setStarResult] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isQuitting, setIsQuitting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [turn, setTurn] = useState(maxTurn);

  const [showHintBtn, setShowHintBtn] = useState(false);
  const [currentHint, setCurrentHint] = useState<string | null>(null);
  const [isFetchingHint, setIsFetchingHint] = useState(false);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Idle Timer logic
  useEffect(() => {
    if (isSending || isEvaluating || isQuitting || turn > 5) {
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
  }, [isSending, isEvaluating, isQuitting, turn]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isEvaluating]);

  const handleSend = async () => {
    let currentAnswer = "";
    if (isStarMode) {
      const isAllEmpty =
        !starSituation.trim() &&
        !starTask.trim() &&
        !starAction.trim() &&
        !starResult.trim();
      if (isAllEmpty || isSending || isEvaluating) return;
      currentAnswer = `ในสถานการณ์: ${starSituation}\nสิ่งที่ผมรับผิดชอบคือ: ${starTask}\nผมจึง: ${starAction}\nและผลลัพธ์คือ: ${starResult}`;
    } else {
      currentAnswer = answer.trim();
      if (!currentAnswer || isSending || isEvaluating) return;
    }

    const savedSituation = starSituation;
    const savedTask = starTask;
    const savedAction = starAction;
    const savedResult = starResult;
    const savedAnswer = answer;

    setAnswer("");
    setStarSituation("");
    setStarTask("");
    setStarAction("");
    setStarResult("");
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
      setAnswer(savedAnswer);
      setStarSituation(savedSituation);
      setStarTask(savedTask);
      setStarAction(savedAction);
      setStarResult(savedResult);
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
          <div className="mt-4 sm:mt-0 flex items-center gap-4">
            <div className="flex items-center gap-2">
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

            <Button
              size="sm"
              variant="ghost"
              onPress={handleQuit}
              isDisabled={isSending || isEvaluating || isQuitting}
              className="font-medium text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200"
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
        <Card className="flex-1 bg-white border border-slate-200/80 shadow-sm overflow-hidden flex flex-col mb-4 min-h-100">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 sm:gap-4 max-w-[90%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <Avatar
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
                <span className="font-bold">คำใบ้จาก The Whisperer:</span>{" "}
                {currentHint}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200/80 shrink-0 flex flex-col gap-3">
            <div className="flex justify-end items-center gap-2">
              <span
                className="text-xs text-slate-600 font-medium cursor-pointer select-none"
                onClick={() => setIsStarMode(!isStarMode)}
              >
                ช่วยใบ้โครงสร้างคำตอบ (STAR)
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isStarMode}
                onClick={() => setIsStarMode(!isStarMode)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                  isStarMode ? "bg-blue-600" : "bg-slate-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    isStarMode ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className="flex gap-2 sm:gap-3 items-end">
              <div className="flex-1 flex flex-col gap-2">
                {!isStarMode ? (
                  <TextArea
                    placeholder="พิมพ์คำตอบของคุณที่นี่..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    disabled={isSending || isEvaluating || isQuitting}
                    className="w-full text-sm sm:text-base resize-none bg-white border-slate-300 shadow-sm rounded-xl p-3 animate-fade-in-up"
                    onKeyDown={(
                      e: React.KeyboardEvent<HTMLTextAreaElement>,
                    ) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                  />
                ) : (
                  <div className="flex flex-col gap-3 bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm animate-fade-in-up">
                    <div className="flex flex-row items-start gap-2 sm:gap-3">
                      <label className="text-sm text-slate-700 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                        สถานการณ์:
                      </label>
                      <TextArea
                        placeholder="<กรอกเหตุการณ์ที่คุณเจอ>"
                        value={starSituation}
                        onChange={(e: any) => setStarSituation(e.target.value)}
                        disabled={isSending || isEvaluating || isQuitting}
                        className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5"
                      />
                    </div>
                    <div className="flex flex-row items-start gap-2 sm:gap-3">
                      <label className="text-sm text-slate-700 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                        หน้าที่ความรับผิดชอบ:
                      </label>
                      <TextArea
                        placeholder="<สิ่งที่คุณต้องทำเพื่อแก้ปัญหา>"
                        value={starTask}
                        onChange={(e: any) => setStarTask(e.target.value)}
                        disabled={isSending || isEvaluating || isQuitting}
                        className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5"
                      />
                    </div>
                    <div className="flex flex-row items-start gap-2 sm:gap-3">
                      <label className="text-sm text-slate-700 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                        การดำเนินการ:
                      </label>
                      <TextArea
                        placeholder="<วิธีที่คุณลงมือทำ>"
                        value={starAction}
                        onChange={(e: any) => setStarAction(e.target.value)}
                        disabled={isSending || isEvaluating || isQuitting}
                        className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5"
                      />
                    </div>
                    <div className="flex flex-row items-start gap-2 sm:gap-3">
                      <label className="text-sm text-slate-700 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                        ผลลัพธ์ที่ได้:
                      </label>
                      <TextArea
                        placeholder="<ผลลัพธ์จากการกระทำของคุณ>"
                        value={starResult}
                        onChange={(e: any) => setStarResult(e.target.value)}
                        disabled={isSending || isEvaluating || isQuitting}
                        className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 mb-1 shrink-0">
                {showHintBtn && !currentHint && (
                  <Button
                    isIconOnly
                    size="lg"
                    className="bg-amber-100 text-amber-600 hover:bg-amber-200 shadow-sm h-13 w-13 animate-pulse"
                    onPress={handleGetHint}
                    isDisabled={isFetchingHint}
                  >
                    {isFetchingHint ? (
                      <Spinner size="sm" color="warning" />
                    ) : (
                      <Lightbulb className="w-5 h-5" />
                    )}
                  </Button>
                )}

                <Button
                  isIconOnly
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 shadow-md h-13 w-13"
                  onPress={handleSend}
                  isDisabled={
                    (isStarMode
                      ? !starSituation.trim() &&
                        !starTask.trim() &&
                        !starAction.trim() &&
                        !starResult.trim()
                      : !answer.trim()) ||
                    isSending ||
                    isEvaluating ||
                    isQuitting
                  }
                >
                  {isSending || isEvaluating ? (
                    <Spinner size="sm" color="current" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </div>
            {!isStarMode && (
              <p className="text-[10px] text-center text-slate-400 mt-2">
                เคล็ดลับ: สามารถกด Shift + Enter เพื่อขึ้นบรรทัดใหม่
              </p>
            )}
          </div>
        </Card>
      </main>

      <Footer />

      <DeleteSessionAlertDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        sessionId={session.session_id}
        onSuccess={() => router.push("/jobs")}
      />
    </div>
  );
}

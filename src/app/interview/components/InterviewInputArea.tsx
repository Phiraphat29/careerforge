"use client";

import { useState } from "react";
import { Button, Spinner, TextArea } from "@heroui/react";
import { Send, Lightbulb } from "lucide-react";

interface InterviewInputAreaProps {
  onSend: (text: string) => Promise<boolean>;
  isSending: boolean;
  isEvaluating: boolean;
  isQuitting: boolean;
  showHintBtn: boolean;
  isFetchingHint: boolean;
  handleGetHint: () => void;
}

export default function InterviewInputArea({
  onSend,
  isSending,
  isEvaluating,
  isQuitting,
  showHintBtn,
  isFetchingHint,
  handleGetHint,
}: InterviewInputAreaProps) {
  const [answer, setAnswer] = useState("");
  const [isStarMode, setIsStarMode] = useState(false);
  const [starSituation, setStarSituation] = useState("");
  const [starTask, setStarTask] = useState("");
  const [starAction, setStarAction] = useState("");
  const [starResult, setStarResult] = useState("");

  const handleSendClick = async () => {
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

    const success = await onSend(currentAnswer);
    if (success) {
      setAnswer("");
      setStarSituation("");
      setStarTask("");
      setStarAction("");
      setStarResult("");

      document.querySelectorAll("textarea").forEach((el) => {
        el.style.height = "auto";
      });
    }
  };

  const isSendDisabled =
    (isStarMode
      ? !starSituation.trim() &&
        !starTask.trim() &&
        !starAction.trim() &&
        !starResult.trim()
      : !answer.trim()) ||
    isSending ||
    isEvaluating ||
    isQuitting;

  const autoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const target = e.target;
    target.style.height = "auto";
    target.style.height = `${target.scrollHeight}px`;
  };

  return (
    <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200/80 dark:border-slate-700/50 rounded-2xl shrink-0 flex flex-col gap-3">
      <div className="flex justify-end items-center gap-2">
        <span
          className="text-xs text-slate-600 dark:text-slate-400 font-medium cursor-pointer select-none"
          onClick={() => setIsStarMode(!isStarMode)}
        >
          ช่วยใบ้โครงสร้างคำตอบ (STAR)
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={isStarMode}
          onClick={() => setIsStarMode(!isStarMode)}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 ${
            isStarMode ? "bg-primary-600" : "bg-slate-300"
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
              onChange={(e: any) => {
                setAnswer(e.target.value);
                autoResize(e);
              }}
              disabled={isSending || isEvaluating || isQuitting}
              className="w-full text-sm sm:text-base resize-none bg-white dark:bg-slate-900/50 border-slate-300 dark:border-slate-700 shadow-sm rounded-xl p-3 animate-fade-in-up transition-height duration-200"
              style={{ minHeight: "80px" }}
              onKeyDown={(e: any) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendClick();
                }
              }}
            />
          ) : (
            <div className="flex flex-col gap-3 bg-white dark:bg-slate-900/30 p-3 sm:p-4 rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-sm animate-fade-in-up">
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-slate-700 dark:text-slate-300 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  สถานการณ์:
                </label>
                <TextArea
                  placeholder="<กรอกเหตุการณ์ที่คุณเจอ>"
                  value={starSituation}
                  onChange={(e: any) => {
                    setStarSituation(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting}
                  className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5 transition-height duration-200"
                  style={{ minHeight: "60px" }}
                />
              </div>
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-slate-700 dark:text-slate-300 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  หน้าที่ความรับผิดชอบ:
                </label>
                <TextArea
                  placeholder="<สิ่งที่คุณต้องทำเพื่อแก้ปัญหา>"
                  value={starTask}
                  onChange={(e: any) => {
                    setStarTask(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting}
                  className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5 transition-height duration-200"
                  style={{ minHeight: "60px" }}
                />
              </div>
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-slate-700 dark:text-slate-300 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  การดำเนินการ:
                </label>
                <TextArea
                  placeholder="<วิธีที่คุณลงมือทำ>"
                  value={starAction}
                  onChange={(e: any) => {
                    setStarAction(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting}
                  className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5 transition-height duration-200"
                  style={{ minHeight: "60px" }}
                />
              </div>
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-slate-700 dark:text-slate-300 font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  ผลลัพธ์ที่ได้:
                </label>
                <TextArea
                  placeholder="<ผลลัพธ์จากการกระทำของคุณ>"
                  value={starResult}
                  onChange={(e: any) => {
                    setStarResult(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting}
                  className="flex-1 w-full text-sm resize-none bg-slate-50 border-slate-200 rounded-lg p-2.5 transition-height duration-200"
                  style={{ minHeight: "60px" }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2 mb-1 shrink-0">
          {showHintBtn && (
            <Button
              isIconOnly
              size="lg"
              className="bg-warning-100 dark:bg-warning-900/30 text-warning-600 dark:text-warning-400 hover:bg-warning-200 dark:hover:bg-warning-900/50 shadow-sm h-13 w-13 animate-pulse"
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
            className="bg-primary-600 hover:bg-primary-700 shadow-md h-13 w-13"
            onPress={handleSendClick}
            isDisabled={isSendDisabled}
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
  );
}

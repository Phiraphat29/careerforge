"use client";

import { useState } from "react";
import { Button, Spinner, TextArea } from "@heroui/react";
import { Send, Lightbulb } from "lucide-react";

interface InterviewInputAreaProps {
  onSend: (text: string) => Promise<boolean>;
  isSending: boolean;
  isEvaluating: boolean;
  isQuitting: boolean;
  isStreaming?: boolean;
  showHintBtn: boolean;
  isFetchingHint: boolean;
  handleGetHint: () => void;
}

export default function InterviewInputArea({
  onSend,
  isSending,
  isEvaluating,
  isQuitting,
  isStreaming = false,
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

    const prevValues = {
      answer,
      starSituation,
      starTask,
      starAction,
      starResult,
    };

    // Clear input fields immediately on send
    setAnswer("");
    setStarSituation("");
    setStarTask("");
    setStarAction("");
    setStarResult("");
    document.querySelectorAll("textarea").forEach((el) => {
      el.style.height = "auto";
    });

    const success = await onSend(currentAnswer);
    if (!success) {
      // Restore input values if sending failed so user doesn't lose their answer
      setAnswer(prevValues.answer);
      setStarSituation(prevValues.starSituation);
      setStarTask(prevValues.starTask);
      setStarAction(prevValues.starAction);
      setStarResult(prevValues.starResult);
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
    isQuitting ||
    isStreaming;

  const autoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const target = e.target;
    target.style.height = "auto";
    target.style.height = `${target.scrollHeight}px`;
  };

  return (
    <div className="p-3 sm:p-4 bg-surface-raised border-t border-border shrink-0 flex flex-col gap-3">
      <div className="flex justify-end items-center gap-2">
        <span
          className="text-xs text-muted font-medium cursor-pointer select-none"
          onClick={() => setIsStarMode(!isStarMode)}
        >
          ช่วยใบ้โครงสร้างคำตอบ (STAR)
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={isStarMode}
          onClick={() => setIsStarMode(!isStarMode)}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
            isStarMode ? "bg-primary" : "bg-muted"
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
              placeholder={isStreaming ? "HR กำลังพูดคำถาม กรุณารอสักครู่..." : "พิมพ์คำตอบของคุณที่นี่..."}
              value={answer}
              onChange={(e: any) => {
                setAnswer(e.target.value);
                autoResize(e);
              }}
              disabled={isSending || isEvaluating || isQuitting || isStreaming}
              className="w-full text-sm sm:text-base resize-none bg-surface border-border shadow-xs rounded-xl p-3 animate-fade-in-up transition-height duration-200"
              style={{ minHeight: "80px" }}
              onKeyDown={(e: any) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendClick();
                }
              }}
            />
          ) : (
            <div className="flex flex-col gap-3 bg-surface p-3 sm:p-4 rounded-xl border border-border shadow-xs animate-fade-in-up">
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-foreground font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  สถานการณ์:
                </label>
                <TextArea
                  placeholder="<กรอกเหตุการณ์ที่คุณเจอ>"
                  value={starSituation}
                  onChange={(e: any) => {
                    setStarSituation(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting || isStreaming}
                  className="flex-1 w-full text-sm resize-none bg-surface-raised border-border rounded-lg p-2.5 transition-height duration-200"
                  style={{ minHeight: "60px" }}
                />
              </div>
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-foreground font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  หน้าที่ความรับผิดชอบ:
                </label>
                <TextArea
                  placeholder="<สิ่งที่คุณต้องทำเพื่อแก้ปัญหา>"
                  value={starTask}
                  onChange={(e: any) => {
                    setStarTask(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting || isStreaming}
                  className="flex-1 w-full text-sm resize-none bg-surface-raised border-border rounded-lg p-2.5 transition-height duration-200"
                  style={{ minHeight: "60px" }}
                />
              </div>
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-foreground font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  การดำเนินการ:
                </label>
                <TextArea
                  placeholder="<วิธีที่คุณลงมือทำ>"
                  value={starAction}
                  onChange={(e: any) => {
                    setStarAction(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting || isStreaming}
                  className="flex-1 w-full text-sm resize-none bg-surface-raised border-border rounded-lg p-2.5 transition-height duration-200"
                  style={{ minHeight: "60px" }}
                />
              </div>
              <div className="flex flex-row items-start gap-2 sm:gap-3">
                <label className="text-sm text-foreground font-bold shrink-0 mt-2.5 min-w-36 text-right">
                  ผลลัพธ์ที่ได้:
                </label>
                <TextArea
                  placeholder="<ผลลัพธ์จากการกระทำของคุณ>"
                  value={starResult}
                  onChange={(e: any) => {
                    setStarResult(e.target.value);
                    autoResize(e);
                  }}
                  disabled={isSending || isEvaluating || isQuitting || isStreaming}
                  className="flex-1 w-full text-sm resize-none bg-surface-raised border-border rounded-lg p-2.5 transition-height duration-200"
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
              className="bg-warning/15 text-warning hover:bg-warning/25 shadow-xs h-13 w-13 animate-pulse rounded-xl"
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
            className="bg-primary hover:bg-primary-hover text-primary-foreground shadow-xs h-13 w-13 rounded-xl"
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
        <p className="text-[10px] text-center text-muted mt-2">
          เคล็ดลับ: สามารถกด Shift + Enter เพื่อขึ้นบรรทัดใหม่
        </p>
      )}
    </div>
  );
}

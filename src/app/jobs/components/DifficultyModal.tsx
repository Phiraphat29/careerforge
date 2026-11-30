"use client";

import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, X, ArrowRight, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { startInterviewSession } from "@/app/interview/action";

interface DifficultyModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  jobId: string | null;
}

export default function DifficultyModal({
  isOpen,
  onOpenChange,
  jobId,
}: DifficultyModalProps) {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState("intermediate");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      document.body.style.overflow = "hidden";
      setDifficulty("intermediate");
    } else {
      document.body.style.paddingRight = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.paddingRight = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleStart = async () => {
    if (jobId) {
      setIsLoading(true);
      try {
        const result = await startInterviewSession(jobId, difficulty);
        router.push(`/interview/${result.sessionId}`);
      } catch (error) {
        console.error("Failed to start interview:", error);
        setIsLoading(false);
        alert("เกิดข้อผิดพลาดในการสร้างห้องสัมภาษณ์ กรุณาลองใหม่อีกครั้ง");
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => !isLoading && onOpenChange(false)}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              className="w-full max-w-md bg-surface rounded-2xl shadow-2xl border border-border pointer-events-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 pb-4 border-b border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <BrainCircuit className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground">
                    เลือกระดับความยาก
                  </h3>
                </div>
                <button
                  onClick={() => onOpenChange(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-muted hover:bg-surface-raised hover:text-foreground transition-colors cursor-pointer"
                  disabled={isLoading}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 py-5 space-y-4">
                <p className="text-muted text-sm leading-relaxed mb-4">
                  ระบบจะปรับรูปแบบคำถามและพฤติกรรมของ AI (HR)
                  ตามระดับความยากที่คุณเลือก
                </p>

                <div className="space-y-3">
                  <label
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      difficulty === "basic"
                        ? "border-success bg-success/10 text-success"
                        : "border-border hover:border-muted/50 bg-surface text-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="difficulty"
                      value="basic"
                      checked={difficulty === "basic"}
                      onChange={(e) => setDifficulty(e.target.value)}
                      className="mt-1 accent-emerald-600 cursor-pointer w-4 h-4"
                    />
                    <div>
                      <div className="font-bold text-success">
                        Basic (ผู้เริ่มต้น)
                      </div>
                      <div className="text-xs text-muted mt-1">
                        ใจดี ให้กำลังใจ คำถามเปิดกว้าง ไม่กดดัน
                        และช่วยไกด์แนวทางตอบ
                      </div>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      difficulty === "intermediate"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-muted/50 bg-surface text-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="difficulty"
                      value="intermediate"
                      checked={difficulty === "intermediate"}
                      onChange={(e) => setDifficulty(e.target.value)}
                      className="mt-1 accent-primary cursor-pointer w-4 h-4"
                    />
                    <div>
                      <div className="font-bold text-primary">
                        Intermediate (มาตรฐาน)
                      </div>
                      <div className="text-xs text-muted mt-1">
                        ถามเชิงพฤติกรรมตามมาตรฐาน HR ทั่วไป
                        เน้นการประยุกต์ใช้จริง
                      </div>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      difficulty === "advanced"
                        ? "border-danger bg-danger/10 text-danger"
                        : "border-border hover:border-muted/50 bg-surface text-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="difficulty"
                      value="advanced"
                      checked={difficulty === "advanced"}
                      onChange={(e) => setDifficulty(e.target.value)}
                      className="mt-1 accent-rose-600 cursor-pointer w-4 h-4"
                    />
                    <div>
                      <div className="font-bold text-danger">
                        Advanced (ผู้เชี่ยวชาญ)
                      </div>
                      <div className="text-xs text-muted mt-1">
                        กดดัน เจาะลึกถึงแก่น ท้าทายความคิด
                        เหมาะสำหรับผู้ที่ต้องการความท้าทายสูงสุด
                      </div>
                    </div>
                  </label>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-surface-raised/70 border border-border-subtle px-3.5 py-3 text-xs leading-relaxed text-muted">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground font-semibold">หมายเหตุ:</strong>{" "}
                    ระบบไม่ส่งข้อมูลติดต่อส่วนตัวให้ AI แนะนำให้หลีกเลี่ยงการพิมพ์ข้อมูลความลับหรือข้อมูลอ่อนไหวในช่องแชท
                  </span>
                </div>
              </div>

              <div className="p-6 pt-0 flex justify-end gap-3">
                <button
                  onClick={() => onOpenChange(false)}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl text-muted font-medium hover:bg-surface-raised hover:text-foreground transition-all duration-300 disabled:opacity-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleStart}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary-hover shadow-sm hover:shadow-md shadow-primary/25 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>กำลังเตรียมการ...</span>
                    </>
                  ) : (
                    <>
                      <span>เริ่มสัมภาษณ์</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

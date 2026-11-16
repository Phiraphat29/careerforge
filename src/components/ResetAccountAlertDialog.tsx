"use client";

import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";
import { resetUserAccount } from "@/app/actions/account";

interface ResetAccountAlertDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  userId: string;
}

export default function ResetAccountAlertDialog({
  isOpen,
  onOpenChange,
  userId,
}: ResetAccountAlertDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.paddingRight = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.paddingRight = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleReset = async () => {
    setIsLoading(true);
    try {
      await resetUserAccount();
      sessionStorage.removeItem(`careerforge_jobs_${userId}`);
      sessionStorage.removeItem(`careerforge_jobs_v2_${userId}`);
      toast.success("รีเซ็ตข้อมูลบัญชีเรียบร้อยแล้ว");
      onOpenChange(false);
      router.push("/onboarding");
    } catch (error: any) {
      alert("รีเซ็ตข้อมูลไม่สำเร็จ: " + (error.message || "เกิดข้อผิดพลาด"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-100 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => !isLoading && onOpenChange(false)}
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              className="w-full max-w-md bg-surface rounded-2xl shadow-2xl border border-border pointer-events-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Icon */}
              <div className="p-6 pb-4 border-b border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-danger/10 flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-danger" />
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground">
                    ยืนยันการรีเซ็ตข้อมูลบัญชี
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

              {/* Body */}
              <div className="p-6 py-5 space-y-2">
                <p className="text-muted text-sm leading-relaxed">
                  คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลผู้ใช้และรีเซ็ตบัญชีใหม่ทั้งหมด?
                </p>
                <p className="text-danger text-xs sm:text-sm font-semibold leading-relaxed">
                  ข้อมูลเรซูเม่ ประวัติการสัมภาษณ์ และใบประเมินผลทั้งหมดของคุณจะถูกลบอย่างถาวร และระบบจะพาคุณกลับไปยังหน้าสร้างเรซูเม่ (Onboarding) ใหม่อีกครั้ง
                </p>
              </div>

              {/* Footer */}
              <div className="p-6 pt-0 flex justify-end gap-3">
                <button
                  onClick={() => onOpenChange(false)}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl text-muted font-medium hover:bg-surface-raised hover:text-foreground transition-colors disabled:opacity-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleReset}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl bg-danger text-white font-medium hover:opacity-90 shadow-sm hover:shadow-md shadow-danger/25 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>กำลังรีเซ็ต...</span>
                    </>
                  ) : (
                    <span>ลบข้อมูลและรีเซ็ต</span>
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

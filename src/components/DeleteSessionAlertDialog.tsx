"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { useState, useEffect } from "react";
import { deleteInterviewSession } from "@/app/history/action";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";

interface DeleteSessionAlertDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  sessionId: string | null;
  onSuccess?: () => void;
}

export default function DeleteSessionAlertDialog({
  isOpen,
  onOpenChange,
  sessionId,
  onSuccess,
}: DeleteSessionAlertDialogProps) {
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

  const handleDelete = async () => {
    if (!sessionId) return;

    setIsLoading(true);
    try {
      await deleteInterviewSession(sessionId);
      toast.success("ลบประวัติการสัมภาษณ์เรียบร้อยแล้ว");
      if (onSuccess) onSuccess();
      onOpenChange(false);
      router.refresh();
    } catch (error: any) {
      alert("ลบไม่สำเร็จ: " + error.message);
    } finally {
      setIsLoading(false);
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
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 pointer-events-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Icon */}
              <div className="p-6 pb-4 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-danger-50 dark:bg-danger-900/30 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-danger-500" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">
                    ยืนยันการลบประวัติ
                  </h3>
                </div>
                <button
                  onClick={() => onOpenChange(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  disabled={isLoading}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 py-5">
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  คุณแน่ใจหรือไม่ว่าต้องการลบประวัติการสัมภาษณ์นี้?
                  <br />
                  <span className="text-danger-500 dark:text-danger-400 font-semibold mt-1 inline-block">
                    ข้อมูลแชทและใบประเมินทั้งหมดจะหายไปและไม่สามารถกู้คืนได้
                  </span>
                </p>
              </div>

              <div className="p-6 pt-0 flex justify-end gap-3">
                <button
                  onClick={() => onOpenChange(false)}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl bg-danger-500 dark:bg-danger-600 text-white font-medium hover:bg-danger-600 dark:hover:bg-danger-700 shadow-sm hover:shadow-md shadow-danger-500/25 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>กำลังลบ...</span>
                    </>
                  ) : (
                    <span>ลบทิ้งเลย</span>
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

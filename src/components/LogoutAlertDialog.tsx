"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LogOut, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useState, useEffect } from "react";

interface LogoutAlertDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function LogoutAlertDialog({
  isOpen,
  onOpenChange,
}: LogoutAlertDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Prevent scrolling and layout shift when modal is open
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

  const handleLogout = async () => {
    setIsLoading(true);
    await supabase.auth.signOut();
    setIsLoading(false);
    onOpenChange(false);
    router.push("/sign-in");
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
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 pointer-events-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Icon */}
              <div className="p-6 pb-4 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-danger-50 dark:bg-danger-900/30 flex items-center justify-center">
                    <LogOut className="w-5 h-5 text-danger-500" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">
                    ออกจากระบบ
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

              {/* Body */}
              <div className="p-6 py-5">
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  คุณแน่ใจหรือไม่ว่าต้องการออกจากระบบ CareerForge?
                  <br />
                  คุณจะต้องเข้าสู่ระบบใหม่หากต้องการใช้งานอีกครั้ง
                </p>
              </div>

              {/* Footer */}
              <div className="p-6 pt-0 flex justify-end gap-3">
                <button
                  onClick={() => onOpenChange(false)}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleLogout}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl bg-danger-500 dark:bg-danger-600 text-white font-medium hover:bg-danger-600 dark:hover:bg-danger-700 shadow-sm hover:shadow-md shadow-danger-500/25 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>กำลังออก...</span>
                    </>
                  ) : (
                    <span>ยืนยันการออก</span>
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

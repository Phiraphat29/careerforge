import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface WarningModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  unfocusCount: number;
}

export default function WarningModal({
  isOpen,
  onOpenChange,
  unfocusCount,
}: WarningModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 pointer-events-auto overflow-hidden"
            >
              <div className="p-6 pb-4 border-b border-slate-50 dark:border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-danger-50 dark:bg-danger-900/30 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-danger-500" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">
                  ตรวจพบการสลับหน้าจอ!
                </h3>
              </div>

              <div className="p-6 py-5">
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  ระบบได้บันทึกประวัติการละสายตาหรือสลับหน้าจอไว้แล้ว <br />
                  <span className="text-danger-500 dark:text-danger-400 font-bold text-base mt-2 inline-block">
                    (จำนวน {unfocusCount} ครั้ง)
                  </span>
                  <br />
                  <br />
                  ข้อมูลนี้จะถูกนำไปคำนวณใน <b>คะแนนความโปร่งใส</b>{" "}
                  บนใบประเมินผล
                  กรุณาทำสัมภาษณ์ให้เสร็จสิ้นโดยไม่เปิดแท็บอื่นหรือใช้ตัวช่วยภายนอก
                </p>
              </div>

              <div className="p-6 pt-0 flex justify-end">
                <button
                  onClick={() => onOpenChange(false)}
                  className="px-5 py-2.5 rounded-xl bg-danger-500 dark:bg-danger-600 text-white font-medium hover:bg-danger-600 dark:hover:bg-danger-700 shadow-sm hover:shadow-md shadow-danger-500/25 transition-all active:scale-95 flex items-center gap-2 cursor-pointer w-full justify-center"
                >
                  รับทราบ และกลับสู่การสัมภาษณ์
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

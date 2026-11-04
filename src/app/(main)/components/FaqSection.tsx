"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "ยังไม่มีประสบการณ์ทำงาน หรือเป็นนักศึกษาจบใหม่ ใช้ซ้อมได้ไหม?",
    answer:
      "ใช้งานได้เต็มที่ เพียงระบุข้อมูลโปรเจกต์สมัยเรียน กิจกรรมที่เคยทำ หรือการฝึกงานลงในโปรไฟล์ แล้วเริ่มต้นจากโหมด Basic ซึ่ง AI จะตั้งคำถามที่เปิดโอกาสให้ดึงศักยภาพและวิธีคิดออกมาตอบได้อย่างเป็นธรรมชาติโดยไม่กดดัน",
  },
  {
    question: "คำถามในการซ้อมมาจากไหน เหมือนกันทุกคนไหม?",
    answer:
      "คำถามจะถูกสร้างขึ้นใหม่แบบเฉพาะบุคคล โดยนำทักษะและประสบการณ์จากเรซูเม่ของคุณมาจับคู่กับ Job Description ของตำแหน่งที่เลือก พร้อมตั้งคำถามเจาะลึกต่อเนื่องจากคำตอบก่อนหน้าของคุณโดยตรง",
  },
  {
    question: "ถ้าระหว่างซ้อมเกิดตื่นเต้นจนนึกคำตอบไม่ออก ต้องทำอย่างไร?",
    answer:
      "ภายในห้องสัมภาษณ์มีระบบตัวช่วยกระซิบคอยซัพพอร์ต เมื่อคุณติดขัดหรือกดขอคำใบ้ ระบบจะแสดงไกด์ไลน์โครงสร้างการตอบตามหลัก STAR Method ทันที โดยไม่เฉลยคำตอบตรง ๆ เพื่อให้คุณฝึกเรียบเรียงคำพูดด้วยตัวเอง",
  },
  {
    question: "เกณฑ์การประเมินผล STAR Method คืออะไร?",
    answer:
      "STAR Method คือโครงสร้างการตอบคำถามเชิงพฤติกรรมตามมาตรฐานสากลที่ HR ใช้ประเมินผู้สมัคร ประกอบด้วย Situation (สถานการณ์ที่เจอ), Task (โจทย์หรือหน้าที่), Action (วิธีลงมือแก้ปัญหา) และ Result (ผลลัพธ์ที่วัดผลได้) ซึ่งระบบจะใช้วิเคราะห์ความครบถ้วนและน้ำหนักของคำตอบในแต่ละข้อ",
  },
  {
    question: "สามารถซ้อมซ้ำหรือเปลี่ยนสายงานได้กี่ครั้ง?",
    answer:
      "ซ้อมได้ไม่จำกัดจำนวนครั้ง คุณสามารถสลับซ้อมได้ครบทั้ง 30 อาชีพมาตรฐาน ปรับระดับความท้าทายตั้งแต่ Basic ไปจนถึง Advanced และเปิดดูประวัติผลการประเมินย้อนหลังเพื่อติดตามพัฒนาการของตัวเองได้ตลอดเวลา",
  },
];

export default function FaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full py-16 lg:py-24 bg-slate-50/70 border-t border-slate-100 scroll-mt-16"
    >
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary bg-primary-subtle px-3 py-1 rounded-full border border-primary/20 mb-3">
            FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            คำถามที่พบบ่อย
          </h2>
          <p className="text-sm sm:text-base text-slate-500">
            ข้อสงสัยเกี่ยวกับการซ้อมสัมภาษณ์และการประเมินผลใน CareerForge
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

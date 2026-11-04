import {
  FileText,
  Briefcase,
  MessageSquare,
  Award,
  Smile,
  ShieldCheck,
  Flame,
} from "lucide-react";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "สร้างโปรไฟล์และสรุปเรซูเม่",
    description:
      "กรอกข้อมูลการศึกษา ทักษะ และประสบการณ์ของคุณ ระบบ AI จะช่วยเรียบเรียง Professional Summary ให้อ่านง่ายและเป็นมืออาชีพในพริบตา",
    icon: FileText,
    badge: "The Summary Agent",
  },
  {
    step: "02",
    title: "จับคู่อาชีพ & เลือกความเข้มข้น",
    description:
      "ระบบวิเคราะห์ทักษะเพื่อแนะนำ 3 ตำแหน่งงานที่เหมาะกับคุณที่สุดจาก 30 อาชีพมาตรฐาน (หรือเลือกเองได้) พร้อมปรับระดับความยากของ HR ได้ 3 ระดับ",
    icon: Briefcase,
    badge: "The Matchmaker Agent",
  },
  {
    step: "03",
    title: "ซ้อมสัมภาษณ์ 5 คำถามเจาะลึก",
    description:
      "โต้ตอบแบบ Turn-based กับ HR จำลองที่ตั้งคำถามจากเรซูเม่จริงของคุณ หากคิดคำตอบไม่ออก มีปุ่มขอคำใบ้ (Whisperer Hint) ช่วยไกด์โครงสร้าง STAR",
    icon: MessageSquare,
    badge: "HR & Whisperer Agents",
  },
  {
    step: "04",
    title: "รับใบประเมินผล STAR Report Card",
    description:
      "จบเซสชันปุ๊บ รับผลวิเคราะห์คะแนนรวม จุดแข็ง จุดที่ควรปรับปรุง และคำแนะนำรายข้อตามหลัก STAR Method เพื่อนำไปพัฒนาต่อได้ทันที",
    icon: Award,
    badge: "The Evaluator Agent",
  },
];

const DIFFICULTY_MODES = [
  {
    level: "Basic",
    subtitle: "โหมดผู้เริ่มต้น (ใจดี & ให้กำลังใจ)",
    description:
      "คำถามเปิดกว้าง ไม่กดดัน เน้นทำความคุ้นเคยกับการเล่าเรื่องและช่วยไกด์แนวทางตอบ เหมาะสำหรับนักศึกษาจบใหม่หรือการซ้อมรอบแรก",
    icon: Smile,
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconClass: "bg-emerald-50 text-emerald-600 border-emerald-200/80",
  },
  {
    level: "Intermediate",
    subtitle: "โหมดมาตรฐาน HR (ถามเชิงพฤติกรรม)",
    description:
      "จำลองบรรยากาศการสัมภาษณ์จริงตามมาตรฐานองค์กรทั่วไป เน้นถามประสบการณ์การทำงาน การแก้ปัญหา และการประยุกต์ใช้ทักษะจริง",
    icon: ShieldCheck,
    badgeClass: "bg-primary-subtle text-primary border-primary/20",
    iconClass: "bg-primary-subtle text-primary border-primary/20",
  },
  {
    level: "Advanced",
    subtitle: "โหมดผู้เชี่ยวชาญ (กดดัน & เจาะลึกถึงแก่น)",
    description:
      "ตั้งคำถามจี้จุด ท้าทายตรรกะและวิธีคิดเชิงลึก พร้อม Follow-up ทันทีเมื่อคำตอบยังมีช่องโหว่ เหมาะสำหรับผู้ที่ต้องการเตรียมพร้อมขั้นสุด",
    icon: Flame,
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    iconClass: "bg-rose-50 text-rose-600 border-rose-200/80",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full py-16 lg:py-24 bg-slate-50/70 border-y border-slate-100 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary bg-primary-subtle px-3 py-1 rounded-full border border-primary/20 mb-3">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-slate-900 tracking-tight mb-3">
            เริ่มต้นซ้อมสัมภาษณ์ง่ายๆ ใน 4 ขั้นตอน
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            ทำงานร่วมกับ AI เฉพาะทางทั้ง 5 บทบาทที่ดูแลคุณตั้งแต่จัดทำเรซูเม่
            จับคู่สายงาน ไปจนถึงวิเคราะห์ผลการสัมภาษณ์รายข้อ
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between hover:border-primary/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-primary-subtle text-primary flex items-center justify-center border border-primary/20">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-200 tracking-tight">
                      {item.step}
                    </span>
                  </div>
                  <span className="inline-block text-[11px] font-semibold text-primary bg-primary-subtle/70 px-2.5 py-0.5 rounded-md mb-2.5">
                    {item.badge}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3 Difficulty Modes Sub-section */}
        <div className="mt-14 pt-12 border-t border-slate-200/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                เลือกระดับความเข้มข้นของ HR ได้ตามความพร้อม
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                ไม่ว่าจะเพิ่งเริ่มหัดตอบครั้งแรก หรืออยากลองของกับคำถามสุดหิน
                ระบบก็ปรับคาแรกเตอร์ผู้สัมภาษณ์ให้เหมาะกับคุณได้
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFFICULTY_MODES.map((mode) => {
              const ModeIcon = mode.icon;
              return (
                <div
                  key={mode.level}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${mode.iconClass}`}
                      >
                        <ModeIcon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full border ${mode.badgeClass}`}
                      >
                        {mode.level}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mb-2">
                      {mode.subtitle}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {mode.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


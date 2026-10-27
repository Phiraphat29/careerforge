"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Chip } from "@heroui/react";
import {
  Mail,
  Phone,
  Globe,
  GraduationCap,
  Code2,
  Sparkles,
  Layers,
  Languages,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import {
  categorizeSkills,
  getDynamicCompetencies,
  parseEducation,
  formatUrl,
} from "./skills";
import { toggleResumeVisibility } from "@/app/actions/consent";

interface ResumeData {
  full_name: string;
  email: string;
  avatar_url?: string | null;
  education?: string | null;
  skills: string[];
  summary: string;
  phone?: string | null;
  github_url?: string | null;
  linkedin_url?: string | null;
  portfolio_url?: string | null;
  projects?: string | null;
}

// 🌐 Inline Crisp SVGs for GitHub and LinkedIn (Resolves missing font glyphs)
const GithubIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z" />
  </svg>
);

export default function ResumePreviewClient({
  resume,
  isOwnProfile,
  isPublicProfile = false,
}: {
  resume: ResumeData;
  isOwnProfile?: boolean;
  isPublicProfile?: boolean;
}) {
  const router = useRouter();
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isPublic, setIsPublic] = useState(isPublicProfile);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggle = async (val: boolean) => {
    setIsPublic(val);
    setIsUpdating(true);
    await toggleResumeVisibility(val);
    setIsUpdating(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const categorizedSkills = categorizeSkills(resume.skills || []);
  const dynamicCompetencies = getDynamicCompetencies(resume.skills || []);
  const eduInfo = parseEducation(resume.education || "");
  const isTechMajor = /computer|software|information|tech|data|engineer/i.test(
    `${eduInfo.school} ${eduInfo.degree}`,
  );

  return (
    <div className="light-theme-page min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-10 px-4 print:bg-white! print:p-0! print:text-black">
      {/* 🛠️ Floating Controls Bar (ซ่อนอัตโนมัติตอนคลิกดาวน์โหลด/พริ้นท์) */}
      <div className="w-full max-w-[210mm] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 print:hidden">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span>
              {isOwnProfile
                ? "ตรวจทานเรซูเม่ของคุณ"
                : `เรซูเม่ของ ${resume.full_name}`}
            </span>
          </h1>
          {isOwnProfile && (
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              จัดรูปแบบให้สวยงาม กระชับ ครบถ้วน พร้อมดาวน์โหลดเป็น PDF 1
              แผ่นมาตรฐาน
            </p>
          )}
        </div>

        {isOwnProfile && (
          <div className="flex flex-col gap-3 w-full sm:w-auto items-end">
            <div className="flex items-center gap-2 bg-slate-900/50 p-2 rounded-lg border border-slate-800">
              <span className="text-sm font-medium text-slate-300">
                เปิดเป็นสาธารณะให้บริษัทค้นหา:
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isPublic}
                disabled={isUpdating}
                onClick={() => handleToggle(!isPublic)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${isPublic ? "bg-emerald-500" : "bg-slate-600"} ${isUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <span className="sr-only">Toggle Public Profile</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${isPublic ? "translate-x-5" : "translate-x-1"}`}
                />
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button
                onPress={handlePrint}
                className="w-full sm:w-auto bg-linear-to-r from-primary to-indigo-600 text-white font-semibold shadow-lg hover:opacity-90 transition-all duration-300 cursor-pointer rounded-xl"
              >
                🖨️ พิมพ์เรซูเม่ / เซฟเป็น PDF
              </Button>
              <Button
                onPress={() => {
                  router.replace("/jobs");
                }}
                className="w-full sm:w-auto bg-transparent border border-slate-700 text-slate-200 cursor-pointer transition-all duration-300 hover:opacity-80"
              >
                ไปดูตำแหน่งงานที่เหมาะกับคุณ 🚀
              </Button>
            </div>
          </div>
        )}

        {!isOwnProfile && (
          <Button
            onPress={() => router.back()}
            className="bg-slate-800 text-white border border-slate-700"
          >
            กลับสู่หน้า Talent Pool
          </Button>
        )}
      </div>

      {/* 📄 ตัวกระดาษเรซูเม่ (A4 Proportion: 210mm x 297mm) */}
      <div
        ref={resumeRef}
        className="print-resume-container w-full max-w-[210mm] bg-white text-slate-800 p-8 sm:p-12 md:p-[18mm] shadow-2xl rounded-2xl border border-slate-200 flex flex-col justify-between 
                   print:shadow-none! print:border-none! print:rounded-none! print:w-full print:max-w-none print:min-h-0 print:m-0! print:bg-white!"
      >
        <div className="space-y-5">
          {/* Header Section: ข้อมูลชื่อและช่องทางติดต่อ */}
          <div className="border-b-2 border-[#0047AB] pb-4 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase print:text-black">
                {resume.full_name}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-extrabold text-[#0047AB] tracking-wide uppercase print:text-black">
                  SOFTWARE DEVELOPER / CANDIDATE FOR IT
                </span>
              </div>
            </div>

            {/* ข้อมูลช่องทางติดต่อฝั่งขวา (ใช้ SVG Icons ที่แสดงผลคมชัดทุกเบราว์เซอร์) */}
            <div className="text-left sm:text-right text-xs text-slate-600 space-y-1 print:text-black min-w-50 w-full sm:w-auto">
              <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                <Mail
                  size={12}
                  className="text-[#0047AB] shrink-0 print:text-black"
                />
                <span className="text-slate-800 print:text-black">
                  {resume.email}
                </span>
              </p>

              {resume.phone && (
                <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                  <Phone
                    size={12}
                    className="text-[#0047AB] shrink-0 print:text-black"
                  />
                  <span className="text-slate-800 print:text-black">
                    {resume.phone}
                  </span>
                </p>
              )}

              {resume.github_url && (
                <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                  <GithubIcon className="w-3 h-3 text-[#0047AB] shrink-0 print:text-black" />
                  <a
                    href={resume.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0047AB] hover:underline font-semibold print:text-black"
                  >
                    {formatUrl(resume.github_url)}
                  </a>
                </p>
              )}

              {resume.linkedin_url && (
                <p className="flex items-start justify-start sm:justify-end gap-1.5 font-medium">
                  <LinkedinIcon className="w-3 h-3 mt-0.5 text-[#0047AB] shrink-0 print:text-black" />
                  <a
                    href={resume.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0047AB] hover:underline font-semibold print:text-black break-all sm:weap-break-word text-right"
                  >
                    {formatUrl(resume.linkedin_url)}
                  </a>
                </p>
              )}

              {resume.portfolio_url && (
                <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                  <Globe
                    size={12}
                    className="text-[#0047AB] shrink-0 print:text-black"
                  />
                  <a
                    href={resume.portfolio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0047AB] hover:underline font-semibold print:text-black"
                  >
                    {formatUrl(resume.portfolio_url)}
                  </a>
                </p>
              )}

              <p className="text-[10px] text-slate-400 pt-0.5 text-left sm:text-right print:text-slate-500">
                Verified Candidate Profile • CareerForge
              </p>
            </div>
          </div>

          {/* Section 1: Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-extrabold text-[#0047AB] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1 print:text-black print:border-black">
              <Sparkles size={14} className="text-[#0047AB] print:text-black" />
              <span>Professional Summary</span>
            </h2>
            <div className="border-l-3 border-[#0047AB] pl-3.5 py-1 bg-slate-50/70 rounded-r-md print:bg-transparent print:border-[#0047AB]">
              <p className="text-slate-700 leading-relaxed text-justify text-xs sm:text-sm font-normal print:text-black">
                {resume.summary ||
                  "A highly motivated and adaptable developer passionate about modern web technologies and software engineering. Committed to building clean, scalable applications and continuously learning new tools to deliver high-impact results."}
              </p>
            </div>
          </div>

          {/* Section 2: Core Competencies (Dynamic ตามชุดสกิลของผู้ใช้) */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-extrabold text-[#0047AB] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1 print:text-black print:border-black">
              <Layers size={14} className="text-[#0047AB] print:text-black" />
              <span>Core Competencies & Capabilities</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {dynamicCompetencies.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/40 space-y-1 print:border-slate-300 print:bg-transparent"
                >
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 print:text-black">
                    <CheckCircle2
                      size={12}
                      className="text-emerald-600 print:text-black shrink-0"
                    />
                    <span>{comp.title}</span>
                  </div>
                  <p className="text-slate-600 leading-normal pl-4 text-[11px] print:text-slate-700">
                    {comp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Key Technical Skills (จัดกลุ่มหมวดหมู่เป็นระเบียบตามมาตรฐาน ATS) */}
          <div className="space-y-2.5">
            <h2 className="text-xs sm:text-sm font-extrabold text-[#0047AB] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1 print:text-black print:border-black">
              <Code2 size={14} className="text-[#0047AB] print:text-black" />
              <span>Technical Skills & Tools</span>
            </h2>

            {/* โครงสร้างแยกตามหมวดหมู่ */}
            <div className="space-y-2 text-xs">
              {categorizedSkills.map(([category, items]) => (
                <div
                  key={category}
                  className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3"
                >
                  <span className="sm:w-44 shrink-0 font-bold text-slate-800 text-[11px] sm:text-xs print:text-black">
                    {category}:
                  </span>

                  {/* Chips ในหน้าจอบราวเซอร์ */}
                  <div className="flex flex-wrap gap-1.5 print:hidden">
                    {items.map((skill, idx) => (
                      <Chip
                        key={idx}
                        size="sm"
                        className="bg-slate-100 text-slate-800 border border-slate-200/80 font-medium text-[11px] h-6"
                      >
                        {skill}
                      </Chip>
                    ))}
                  </div>

                  {/* ข้อความพิมพ์ ATS ในโหมด Print */}
                  <span className="hidden print:inline text-xs text-slate-900 font-normal leading-relaxed">
                    {items.join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Projects (ถ้ามีข้อมูลส่งมา ให้แสดงผลแบบ Structured) */}
          {resume.projects && (
            <div className="space-y-2">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0047AB] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1 print:text-black print:border-black">
                <BookOpen
                  size={14}
                  className="text-[#0047AB] print:text-black"
                />
                <span>Featured Projects & Experience</span>
              </h2>
              <div className="text-slate-700 leading-relaxed text-xs whitespace-pre-line text-justify p-3 bg-slate-50/50 rounded-lg border border-slate-100 print:p-0 print:border-none print:bg-transparent print:text-black">
                {resume.projects}
              </div>
            </div>
          )}

          {/* Section 5: Education Background */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-extrabold text-[#0047AB] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1 print:text-black print:border-black">
              <GraduationCap
                size={14}
                className="text-[#0047AB] print:text-black"
              />
              <span>Education Background</span>
            </h2>

            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/40 space-y-1.5 print:p-0 print:border-none print:bg-transparent">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 print:text-black">
                  {eduInfo.school || resume.education}
                </h3>
                {eduInfo.year && (
                  <span className="text-xs font-semibold text-slate-500 print:text-black">
                    {eduInfo.year}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                {eduInfo.degree && (
                  <span className="text-slate-700 font-medium print:text-black">
                    {eduInfo.degree}
                  </span>
                )}

                {eduInfo.gpa && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-primary-subtle text-primary font-bold text-[11px] border border-primary/20 print:border-black print:bg-transparent print:text-black">
                    {eduInfo.gpa}
                  </span>
                )}
              </div>

              {isTechMajor && (
                <p className="text-[11px] text-slate-500 pt-0.5 print:text-slate-600">
                  <strong className="font-semibold text-slate-700 print:text-black">
                    Core Coursework:
                  </strong>{" "}
                  Data Structures & Algorithms, Software Engineering, Database
                  Systems, Computer Networks, Web Development
                </p>
              )}
            </div>
          </div>

          {/* Section 6: Languages & Work Strengths */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-extrabold text-[#0047AB] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1 print:text-black print:border-black">
              <Languages
                size={14}
                className="text-[#0047AB] print:text-black"
              />
              <span>Languages & Professional Attributes</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-800 shrink-0 print:text-black">
                  Languages:
                </span>
                <span className="text-slate-600 print:text-black">
                  Thai (Native), English (Technical Documentation & Professional
                  Working Proficiency)
                </span>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-800 shrink-0 print:text-black">
                  Work Style:
                </span>
                <span className="text-slate-600 print:text-black">
                  Analytical Problem Solving, Fast-paced Adaptability,
                  Collaborative Teamwork
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ส่วนท้ายสุดรับรองคุณสมบัติการพิมพ์ */}
        <div className="border-t border-slate-200 pt-3 text-center text-[10px] text-slate-400 mt-6 print:border-slate-300 print:text-slate-500 print:mt-6">
          <p>
            I hereby certify that all information provided above is true,
            complete, and correct to the best of my knowledge.
          </p>
        </div>
      </div>

      {/* ควบคุมขอบเขตกระดาษ A4 ในระบบเครื่องพิมพ์ของบราวเซอร์ */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page {
            size: A4 portrait;
            margin: 0 !important;
          }
          :root, html, body, .light-theme-page {
            background-color: white !important;
            color: black !important;
            color-scheme: light !important;
          }
          .print-resume-container {
            border: none !important;
            box-shadow: none !important;
            background-color: white !important;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `,
        }}
      />
    </div>
  );
}

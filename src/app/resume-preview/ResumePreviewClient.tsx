"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button, Chip } from "@heroui/react";
import { Mail, Phone, Globe } from "lucide-react";

interface ResumeData {
  full_name: string;
  email: string;
  avatar_url?: string;
  education: string;
  skills: string[];
  summary: string;
  phone?: string;
  github_url?: string;
  linkedin_url?: string;
  portfolio_url?: string;
  projects?: string;
}

export default function ResumePreviewClient({ resume }: { resume: ResumeData }) {
  const router = useRouter();
  const resumeRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };
  const formatUrl = (url?: string) => {
    if (!url) return "";
    return url.replace(/^https?:\/\/(www\.)?/, "");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-10 px-4 print:bg-white print:p-0 print:text-black">
      
      {/* 🛠️ Floating Controls Bar (ซ่อนอัตโนมัติตอนคลิกดาวน์โหลด/พริ้นท์) */}
      <div className="w-full max-w-[210mm] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 print:hidden">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">ตรวจทานเรซูเม่ของคุณ</h1>
          <p className="text-xs sm:text-sm text-slate-400">นี่คือหน้าพรีวิวเรซูเม่จริงที่จะนำไปเซฟเป็นไฟล์ PDF</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Button 
            onPress={handlePrint}
            className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:opacity-90 transition-all duration-300 cursor-pointer"
          >
            🖨️ พิมพ์เรซูเม่ / เซฟเป็น PDF
          </Button>
          <Button 
            onPress={() => {router.replace("/jobs");}} 
            className="w-full sm:w-auto bg-transparent border border-slate-700 text-slate-200 cursor-pointer transition-all duration-300 hover:opacity-80"
          >
            ไปดูตำแหน่งงานที่เหมาะกับคุณ 🚀
          </Button>
        </div>
      </div>

      {/* 📄 ตัวกระดาษเรซูเม่ (A4 Proportion: 210mm x 297mm) */}
      <div 
        ref={resumeRef}
        className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-800 p-6 sm:p-10 md:p-[20mm] shadow-2xl rounded-xl border border-slate-200 flex flex-col justify-between 
                   print:shadow-none print:border-none print:rounded-none print:p-0 print:w-full print:min-h-0"
      >
        <div className="space-y-6">
          
          {/* Header Section: ข้อมูลชื่อและช่องทางติดต่อ */}
          <div className="border-b-3 border-[#0047AB] pb-6 flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-4">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase print:text-black">
                {resume.full_name}
              </h1>
              <p className="text-sm sm:text-md text-[#0047AB] font-bold tracking-wide print:text-black">
                CANDIDATE FOR IT OPPORTUNITIES
              </p>
            </div>
            
            {/* ข้อมูลช่องทางติดต่อฝั่งขวา (รองรับการแสดงผลแบบ Dynamic มีหรือไม่มีก็ได้) */}
            <div className="text-left sm:text-right text-xs text-slate-600 space-y-1 print:text-black min-w-50 w-full sm:w-auto">
              <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                 <Mail size={10}/> <span className="text-slate-800 print:text-black">{resume.email}</span>
              </p>
              
              {resume.phone && (
                <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                  <Phone size={10}/> <span className="text-slate-800 print:text-black">{resume.phone}</span>
                </p>
              )}
              
              {resume.github_url && (
                <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                  <i className="fa-brands fa-github"></i> <a href={resume.github_url} target="_blank" rel="noreferrer" className="text-[#0047AB] hover:underline font-semibold print:text-black">
                    {formatUrl(resume.github_url)}
                  </a>
                </p>
              )}

              {resume.linkedin_url && (
                <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                  <i className="fa-brands fa-linkedin"></i> <a href={resume.linkedin_url} target="_blank" rel="noreferrer" className="text-[#0047AB] hover:underline font-semibold print:text-black">
                    {formatUrl(resume.linkedin_url)}
                  </a>
                </p>
              )}

              {resume.portfolio_url && (
                <p className="flex items-center justify-start sm:justify-end gap-1.5 font-medium">
                  <i className="fa-brands fa-globe"></i> <a href={resume.portfolio_url} target="_blank" rel="noreferrer" className="text-[#0047AB] hover:underline font-semibold print:text-black">
                    {formatUrl(resume.portfolio_url)}
                  </a>
                </p>
              )}
              
              <p className="text-[10px] text-slate-400 pt-1 text-left sm:text-right">Generated by CareerForge</p>
            </div>
          </div>

          {/* Section 1: Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-[#0047AB] border-b border-slate-200 pb-1 uppercase tracking-wider print:text-black print:border-black">
              Professional Summary
            </h2>
            <p className="text-slate-700 leading-relaxed text-justify text-sm print:text-black">
              {resume.summary || "A highly motivated and skilled individual seeking an opportunity to leverage expertise in computer technology to drive success."}
            </p>
          </div>

          {/* Section 2: Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-[#0047AB] border-b border-slate-200 pb-1 uppercase tracking-wider print:text-black print:border-black">
              Key Technical Skills
            </h2>
            
            {/* โชว์เป็น Chip ป้ายแท็กในหน้าจอเว็บแอป */}
            <div className="flex flex-wrap gap-1.5 print:hidden">
              {resume.skills.map((skill, idx) => (
                <Chip 
                  key={idx} 
                  size="sm"
                  className="bg-slate-100 text-slate-800 border border-slate-200 font-semibold"
                >
                  {skill}
                </Chip>
              ))}
            </div>
            
            {/* รายการข้อความเรียบง่ายที่จะโชว์เฉพาะตอนคลิกพิมพ์ใส่เอกสารกระดาษ (ซ่อนบนหน้าเว็บหลัก) */}
            <p className="hidden print:block text-sm text-slate-800 leading-relaxed">
              <strong>Technologies & Frameworks:</strong> {resume.skills.join(", ")}
            </p>
          </div>

          {/* Section 3: Key Projects & Experience (➕ เพิ่มใหม่ระดับคุณภาพพรีเมียม!) */}
          {resume.projects && (
            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#0047AB] border-b border-slate-200 pb-1 uppercase tracking-wider print:text-black print:border-black">
                Projects & Professional Experience
              </h2>
              <div className="text-slate-700 leading-relaxed text-sm whitespace-pre-line text-justify print:text-black">
                {resume.projects}
              </div>
            </div>
          )}

          {/* Section 4: Education */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-[#0047AB] border-b border-slate-200 pb-1 uppercase tracking-wider print:text-black print:border-black">
              Education Background
            </h2>
            <div>
              <p className="text-sm font-bold text-slate-900 print:text-black">
                {resume.education}
              </p>
            </div>
          </div>

        </div>

        {/* ส่วนท้ายสุดรับรองคุณสมบัติการพิมพ์ */}
        <div className="border-t border-slate-200 pt-4 text-center text-xs text-slate-400 mt-8 print:border-black print:text-black print:mt-12">
          <p>I hereby certify that the above information is true and correct to the best of my knowledge.</p>
        </div>

      </div>

      {/* ควบคุมขอบเขตกระดาษ A4 ในระบบเครื่องพิมพ์ของบราวเซอร์ */}
      <style jsx global>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          @page {
            size: A4;
            margin: 15mm 15mm 15mm 15mm;
          }
        }
      `}</style>
    </div>
  );
}

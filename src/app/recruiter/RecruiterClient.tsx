"use client";

import { useState, useMemo } from "react";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { Card, Button, Avatar, Chip, AvatarImage } from "@heroui/react";
import {
  Search,
  Briefcase,
  FileText,
  ExternalLink,
  Trophy,
  Users,
} from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

interface Candidate {
  userId: string;
  fullName: string;
  avatarUrl: string | null;
  skills: string[];
  summary: string;
  highestScore: number | null;
  reportId: string | null;
  jobTitle: string | null;
  difficulty?: string | null;
}

interface RecruiterClientProps {
  user: User;
  candidates: Candidate[];
}

export default function RecruiterClient({
  user,
  candidates,
}: RecruiterClientProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const getScoreColor = (score: number) => {
    if (score >= 80)
      return "bg-success-100 dark:bg-success-900/40 text-success-700 dark:text-success-400 border-success-200 dark:border-success-700/50";
    if (score >= 60)
      return "bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-400 border-primary-200 dark:border-primary-700/50";
    if (score >= 40)
      return "bg-warning-100 dark:bg-warning-900/30 text-warning-700 dark:text-warning-500 border-warning-200 dark:border-warning-700/50";
    return "bg-danger-100 dark:bg-danger-900/40 text-danger-700 dark:text-danger-400 border-danger-200 dark:border-danger-700/50";
  };

  const filteredCandidates = useMemo(() => {
    if (!searchTerm.trim()) return candidates;
    const term = searchTerm.toLowerCase();
    return candidates.filter(
      (c) =>
        c.fullName.toLowerCase().includes(term) ||
        c.skills.some((s) => s.toLowerCase().includes(term)) ||
        (c.jobTitle && c.jobTitle.toLowerCase().includes(term)),
    );
  }, [candidates, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-50 border border-secondary-200 text-secondary-700 dark:text-secondary-50 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
              <Users className="w-4 h-4 text-secondary-600 dark:text-secondary-50" />
              Talent Pool Directory
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              ค้นหาแคนดิเดต (Employer Portal)
            </h1>
            <p className="text-slate-500 mt-2 text-base sm:text-lg max-w-2xl">
              ค้นพบผู้สมัครที่มีศักยภาพ ตรวจสอบเรซูเม่
              และอ่านประวัติการสัมภาษณ์จาก AI เพื่อช่วยลดเวลาคัดกรองบุคลากร
            </p>
          </div>

          <div className="flex items-center bg-white border border-slate-300 rounded-full px-4 py-2 shadow-sm w-full md:w-auto">
            <Search className="w-5 h-5 text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="ค้นหาทักษะ, ชื่อแคนดิเดต, ตำแหน่งงาน"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full md:w-64 text-slate-700"
            />
          </div>
        </div>

        {/* Candidates Grid */}
        {filteredCandidates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCandidates.map((candidate) => (
              <Card
                key={candidate.userId}
                className="bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow overflow-visible"
              >
                <div className="p-6">
                  {/* Card Header: Avatar & Name */}
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar>
                      <AvatarImage
                        src={candidate.avatarUrl || undefined}
                        // name={candidate.fullName}
                        className="w-12 h-12 text-lg border-2 border-slate-100 rounded-full"
                        color="default"
                      />
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-bold text-slate-900 truncate">
                        {candidate.fullName}
                      </h2>
                      <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5 truncate">
                        <Briefcase className="w-3.5 h-3.5" />
                        {candidate.jobTitle || "Candidate"}
                      </p>
                    </div>
                  </div>

                  {/* Skills Preview */}
                  <div className="mb-4 flex flex-wrap gap-1.5 h-13 overflow-hidden">
                    {candidate.skills.slice(0, 5).map((skill, idx) => (
                      <Chip
                        key={idx}
                        size="sm"
                        variant="primary"
                        className="bg-slate-100 text-slate-700 text-[10px]"
                      >
                        {skill}
                      </Chip>
                    ))}
                    {candidate.skills.length > 5 && (
                      <Chip
                        size="sm"
                        variant="primary"
                        className="bg-slate-100 text-slate-500 text-[10px]"
                      >
                        +{candidate.skills.length - 5}
                      </Chip>
                    )}
                  </div>

                  {/* Summary */}
                  <div className="mb-6">
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {candidate.summary || "ไม่มีข้อมูลสรุปประวัติเพิ่มเติม"}
                    </p>
                  </div>

                  {/* Interview AI Score Badge */}
                  {candidate.highestScore !== null && (
                    <div
                      className={`flex items-center justify-between px-3 py-2 rounded-lg border ${getScoreColor(candidate.highestScore)} mb-6`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5">
                          <Trophy className="w-4 h-4 shrink-0" />
                          <span className="text-xs font-semibold">
                            คะแนนสัมภาษณ์ AI
                          </span>
                        </div>
                        <span className="text-[10px] uppercase font-bold opacity-70 pl-5">
                          Level: {candidate.difficulty || "INTERMEDIATE"}
                        </span>
                      </div>
                      <span className="font-bold text-base">
                        {candidate.highestScore}/100
                      </span>
                    </div>
                  )}

                  {candidate.highestScore === null && (
                    <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-slate-500 mb-6">
                      <div className="flex items-center gap-1.5">
                        <Trophy className="w-4 h-4" />
                        <span className="text-xs">ยังไม่เปิดเผยผลสัมภาษณ์</span>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 mt-auto">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-200 font-medium transition duration-300 ease-in-out"
                      onPress={() =>
                        router.push(
                          `/resume-preview?userId=${candidate.userId}`,
                        )
                      }
                    >
                      <FileText className="w-4 h-4 mr-1" />
                      ส่องเรซูเม่
                    </Button>
                    <Button
                      size="sm"
                      isDisabled={!candidate.reportId}
                      className={`flex-1 font-medium ${candidate.reportId ? "bg-secondary-600 text-white hover:bg-secondary-700 transition duration-300 ease-in-out" : "bg-slate-100 text-slate-400"}`}
                      onPress={() => {
                        if (candidate.reportId) {
                          router.push(`/report/${candidate.reportId}`);
                        }
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      ดูบันทึกแชท
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">
              {searchTerm ? "ไม่พบแคนดิเดตที่ค้นหา" : "ยังไม่มีแคนดิเดตในระบบ"}
            </h3>
            <p className="text-slate-500 max-w-md mx-auto">
              {searchTerm
                ? "ลองเปลี่ยนคำค้นหาใหม่ เช่น เปลี่ยนชื่อทักษะ หรือชื่อตำแหน่งงาน"
                : "ในขณะนี้ยังไม่มีผู้ใช้งานเปิดโปรไฟล์เป็นสาธารณะ โปรดกลับมาตรวจสอบใหม่ในภายหลัง"}
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

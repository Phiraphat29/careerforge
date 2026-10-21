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
      return "bg-success/10 text-success border-success/30";
    if (score >= 60)
      return "bg-primary/10 text-primary border-primary/30";
    if (score >= 40)
      return "bg-warning/10 text-warning border-warning/30";
    return "bg-danger/10 text-danger border-danger/30";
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
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
              <Users className="w-4 h-4 text-primary" />
              Talent Pool Directory
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              ค้นหาแคนดิเดต
            </h1>
            <p className="text-muted mt-2 text-base sm:text-lg max-w-2xl">
              ค้นพบผู้สมัครที่มีศักยภาพ ตรวจสอบเรซูเม่
              และอ่านประวัติการสัมภาษณ์จาก AI เพื่อช่วยลดเวลาคัดกรองบุคลากร
            </p>
          </div>

          <div className="flex items-center bg-surface border border-border rounded-xl px-4 py-2.5 shadow-xs w-full md:w-auto">
            <Search className="w-5 h-5 text-muted mr-2" />
            <input
              type="text"
              placeholder="ค้นหาทักษะ, ชื่อแคนดิเดต, ตำแหน่งงาน..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full md:w-64 text-foreground placeholder:text-muted"
            />
          </div>
        </div>

        {/* Candidates Grid */}
        {filteredCandidates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCandidates.map((candidate) => (
              <Card
                key={candidate.userId}
                className="bg-surface border border-border shadow-xs hover:shadow-md transition-shadow overflow-hidden rounded-2xl flex flex-col"
              >
                <div className="p-6 flex-1 flex flex-col">
                  {/* Card Header: Avatar & Name */}
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar>
                      <AvatarImage
                        src={candidate.avatarUrl || undefined}
                        className="w-12 h-12 text-lg border-2 border-border rounded-full"
                        color="default"
                      />
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-bold text-foreground truncate">
                        {candidate.fullName}
                      </h2>
                      <p className="text-sm text-muted flex items-center gap-1.5 mt-0.5 truncate">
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
                        className="bg-surface-raised text-foreground border border-border/50 text-[10px] rounded-lg"
                      >
                        {skill}
                      </Chip>
                    ))}
                    {candidate.skills.length > 5 && (
                      <Chip
                        size="sm"
                        variant="primary"
                        className="bg-surface-raised text-muted border border-border/50 text-[10px] rounded-lg"
                      >
                        +{candidate.skills.length - 5}
                      </Chip>
                    )}
                  </div>

                  {/* Summary */}
                  <div className="mb-6">
                    <p className="text-xs text-muted line-clamp-3 leading-relaxed">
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
                    <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-border bg-surface-raised text-muted mb-6">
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
                      className="flex-1 border border-border text-foreground hover:bg-surface-hover font-medium transition duration-300 ease-in-out rounded-xl"
                      onPress={() =>
                        router.push(
                          `/resume-preview?userId=${candidate.userId}`,
                        )
                      }
                    >
                      <FileText className="w-4 h-4 mr-1" />
                      ดูเรซูเม่
                    </Button>
                    <Button
                      size="sm"
                      isDisabled={!candidate.reportId}
                      className={`flex-1 font-medium rounded-xl ${candidate.reportId ? "bg-primary text-primary-foreground hover:bg-primary-hover shadow-xs transition duration-300 ease-in-out" : "bg-muted text-muted-foreground/60"}`}
                      onPress={() => {
                        if (candidate.reportId) {
                          router.push(`/report/${candidate.reportId}`);
                        }
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      ดูผลสัมภาษณ์
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="bg-surface border border-border rounded-2xl p-12 text-center shadow-xs">
            <div className="w-16 h-16 bg-surface-raised text-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              {searchTerm ? "ไม่พบแคนดิเดตที่ค้นหา" : "ยังไม่มีแคนดิเดตในระบบ"}
            </h3>
            <p className="text-muted max-w-md mx-auto">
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

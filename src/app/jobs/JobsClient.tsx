"use client";

import { useEffect, useState } from "react";
import { Button, Card, CardHeader, Skeleton, Chip } from "@heroui/react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Compass,
  FileText,
  Info,
  AlertCircle,
  FolderOpen,
  ChevronDown,
  Search,
  Layers,
} from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import DifficultyModal from "@/app/jobs/components/DifficultyModal";

interface RecommendedJob {
  id: string;
  title: string;
  description: string;
  required_skills: string[];
  match_reason: string;
  match_percentage: number;
}

interface OtherJob {
  id: string;
  title: string;
  description: string;
  required_skills: string[];
}

export default function JobsClient({ user }: { user: User }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<RecommendedJob[]>([]);
  const [otherJobs, setOtherJobs] = useState<OtherJob[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [isOtherJobsOpen, setIsOtherJobsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [isDifficultyModalOpen, setIsDifficultyModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      const cacheKey = `careerforge_jobs_v2_${user.id}`;
      const cachedData = sessionStorage.getItem(cacheKey);

      if (cachedData) {
        try {
          const parsed = JSON.parse(cachedData);
          if (parsed && Array.isArray(parsed.recommendations)) {
            setRecommendations(parsed.recommendations);
            setOtherJobs(parsed.otherJobs || []);
            setLoading(false);
            return;
          }
        } catch {
          sessionStorage.removeItem(cacheKey);
        }
      }

      try {
        setLoading(true);
        const res = await fetch("/api/jobs/recommend");
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to fetch job matches");
        }

        const payload = {
          recommendations: data.recommendations || [],
          otherJobs: data.otherJobs || [],
        };

        sessionStorage.setItem(cacheKey, JSON.stringify(payload));
        setRecommendations(payload.recommendations);
        setOtherJobs(payload.otherJobs);
      } catch (err: any) {
        console.error("Matchmaking load failed:", err);
        setError(err.message || "เกิดข้อผิดพลาดในการโหลดงานแนะนำ");
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [user.id]);

  const handleOpenDifficultyModal = (jobId: string) => {
    setSelectedJobId(jobId);
    setIsDifficultyModalOpen(true);
  };

  const parseSkills = (skills: string[] | string): string[] => {
    if (Array.isArray(skills)) return skills;
    try {
      return JSON.parse(skills || "[]");
    } catch {
      return [];
    }
  };

  const filteredOtherJobs = otherJobs.filter((job) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const skills = parseSkills(job.required_skills);
    return (
      job.title.toLowerCase().includes(q) ||
      (job.description && job.description.toLowerCase().includes(q)) ||
      skills.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* 🧭 Top Navigation Bar */}
      <DashboardNavbar user={user} />

      {/* Main Dashboard Content (Two-Panel Layout) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in-up">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold text-foreground tracking-tight flex items-center gap-2.5">
              <Briefcase className="w-6 h-6 text-primary shrink-0" />
              <span>ตำแหน่งงานที่แนะนำสำหรับคุณ</span>
            </h1>
            <p className="text-muted text-sm mt-1">
              วิเคราะห์จากทักษะและประสบการณ์ในเรซูเม่
              เพื่อจับคู่กับสายงานที่เหมาะสมที่สุด
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card
                  key={i}
                  className="bg-surface border border-border p-5 space-y-3 shadow-xs w-full overflow-hidden rounded-2xl"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <Skeleton className="w-1/3 h-6 rounded-lg skeleton-bg" />
                    <Skeleton className="w-16 h-6 rounded-lg skeleton-bg" />
                  </div>
                  <Skeleton className="w-full h-12 rounded-lg skeleton-bg" />
                  <hr className="border-t border-border-subtle my-2" />
                  <Skeleton className="w-full h-8 rounded-lg skeleton-bg" />
                </Card>
              ))}
            </div>
          ) : error ? (
            <Card className="bg-danger/10 border border-danger/20 text-center py-10 shadow-xs rounded-2xl">
              <div className="flex flex-col items-center gap-3 text-muted p-4">
                <AlertCircle className="w-10 h-10 text-danger" />
                <h3 className="text-lg font-bold text-danger">
                  การจับคู่ล้มเหลว
                </h3>
                <p className="max-w-md text-sm">{error}</p>
                <Button
                  onPress={() => window.location.reload()}
                  size="sm"
                  className="rounded-xl"
                >
                  ลองใหม่อีกครั้ง
                </Button>
              </div>
            </Card>
          ) : recommendations.length === 0 ? (
            <Card className="bg-surface border border-border text-center py-10 shadow-xs rounded-2xl">
              <div className="flex flex-col items-center gap-3 text-muted p-4">
                <FolderOpen className="w-10 h-10 text-muted" />
                <h3 className="text-lg font-bold text-foreground">
                  ไม่พบข้อมูลงานแนะนำ
                </h3>
                <p className="text-sm">
                  กรุณาตรวจสอบข้อมูลทักษะในโปรไฟล์ของคุณอีกครั้ง
                </p>
                <Button
                  size="sm"
                  onPress={() => router.push("/onboarding")}
                  className="rounded-xl"
                >
                  กรอกข้อมูลทักษะใหม่
                </Button>
              </div>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Top 3 Recommended Job Cards List */}
              <div className="space-y-4">
                {recommendations.map((job) => (
                  <Card
                    key={job.id}
                    className="bg-surface border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200 shadow-xs w-full overflow-hidden rounded-2xl"
                  >
                    <CardHeader className="flex flex-col sm:flex-row justify-between items-start gap-3 pb-2">
                      <div className="space-y-1 w-full min-w-0">
                        <h3 className="text-lg font-bold text-foreground tracking-wide truncate">
                          {job.title}
                        </h3>
                        <p className="text-muted text-xs">อาชีพมาตรฐานในระบบ</p>
                      </div>
                      {/* Match Score Gauge */}
                      <div className="flex flex-col items-start sm:items-end shrink-0">
                        <Chip
                          size="sm"
                          className="bg-primary/10 text-primary border border-primary/20 font-bold rounded-lg"
                        >
                          ความเหมาะสม {job.match_percentage}%
                        </Chip>
                      </div>
                    </CardHeader>
                    <div className="py-2 px-4 space-y-4 mb-4">
                      {/* Progress indicator */}
                      <div className="w-full max-w-md bg-surface-raised rounded-full h-1.5 overflow-hidden mt-2">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-out ${job.match_percentage >= 80 ? "bg-success" : "bg-primary"}`}
                          style={{ width: `${job.match_percentage}%` }}
                        />
                      </div>

                      <div>
                        <h4 className="text-foreground text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-primary" />
                          <span>เหตุผลที่แนะนำ:</span>
                        </h4>
                        <p className="text-muted text-sm leading-relaxed text-justify">
                          {job.match_reason}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-foreground text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                          <span>ทักษะที่ควรมี:</span>
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {parseSkills(job.required_skills).map(
                            (skill: string, idx: number) => (
                              <Chip
                                key={idx}
                                size="sm"
                                className="bg-surface-raised text-foreground border border-border text-xs rounded-lg"
                              >
                                {skill}
                              </Chip>
                            ),
                          )}
                        </div>
                      </div>

                      <hr className="border-t border-border-subtle my-3" />

                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-4">
                        <p className="text-xs text-muted">
                          พร้อมเข้าซ้อมจำลองการตอบคำถามกับ AI แล้วหรือยัง?
                        </p>
                        <Button
                          onPress={() => handleOpenDifficultyModal(job.id)}
                          className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white font-medium shadow-xs hover:shadow-sm transition-all duration-200 rounded-xl"
                          size="sm"
                        >
                          <span>ซ้อมสัมภาษณ์ตำแหน่งนี้</span>
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Accordion Section for Remaining 27 Occupations */}
              {otherJobs.length > 0 && (
                <div className="rounded-2xl border border-border bg-surface shadow-xs overflow-hidden transition-all">
                  {/* Accordion Header / Trigger Button */}
                  <button
                    type="button"
                    onClick={() => setIsOtherJobsOpen((prev) => !prev)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-surface-hover/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                        <Layers className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-base font-bold text-foreground">
                            สำรวจตำแหน่งงานมาตรฐานอื่น ๆ ในระบบ
                          </h2>
                          <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-surface-raised text-muted border border-border">
                            อีก {otherJobs.length} อาชีพ
                          </span>
                        </div>
                        <p className="text-xs text-muted mt-0.5">
                          อยากลองซ้อมข้ามสายงานหรือตำแหน่งอื่น ๆ ที่ไม่ได้อยู่ใน
                          3 อันดับแรก กดเพื่อเลือกซ้อมได้ทันที
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden sm:inline text-xs font-semibold text-primary">
                        {isOtherJobsOpen ? "ซ่อนรายการ" : "ดูทั้งหมด"}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full bg-surface-raised flex items-center justify-center transition-transform duration-300 ${
                          isOtherJobsOpen
                            ? "rotate-180 bg-primary/10 text-primary"
                            : "text-muted"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </button>

                  {/* Accordion Sliding Content */}
                  <AnimatePresence initial={false}>
                    {isOtherJobsOpen && (
                      <motion.div
                        key="other-jobs-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-4 border-t border-border-subtle space-y-4 bg-background/40">
                          {/* Quick Search Bar inside Accordion */}
                          <div className="relative">
                            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="ค้นหาชื่อตำแหน่งงาน หรือทักษะ เช่น Data, UX, Cloud, Python..."
                              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-surface border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
                            />
                          </div>

                          {filteredOtherJobs.length === 0 ? (
                            <div className="text-center py-8 text-muted text-sm">
                              ไม่พบตำแหน่งงานที่ตรงกับ &ldquo;{searchQuery}
                              &rdquo;
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {filteredOtherJobs.map((job) => {
                                const skills = parseSkills(job.required_skills);
                                return (
                                  <div
                                    key={job.id}
                                    className="bg-surface rounded-xl p-4 border border-border hover:border-primary/40 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between gap-4"
                                  >
                                    <div className="space-y-2">
                                      <h3 className="text-base font-bold text-foreground">
                                        {job.title}
                                      </h3>
                                      {job.description && (
                                        <p className="text-xs text-muted leading-relaxed line-clamp-2">
                                          {job.description}
                                        </p>
                                      )}
                                      <div className="flex flex-wrap gap-1 pt-1">
                                        {skills.map((skill, idx) => (
                                          <span
                                            key={idx}
                                            className="px-2 py-0.5 rounded-md bg-surface-raised text-foreground border border-border-subtle text-[11px]"
                                          >
                                            {skill}
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="pt-3 border-t border-border-subtle flex justify-end">
                                      <Button
                                        size="sm"
                                        onPress={() =>
                                          handleOpenDifficultyModal(job.id)
                                        }
                                        className="w-full sm:w-auto bg-primary/10 hover:bg-primary text-primary hover:text-white font-semibold rounded-xl transition-all duration-200"
                                      >
                                        <span>ซ้อมสัมภาษณ์</span>
                                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                                      </Button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Dashboard Quick Actions Panel (1/3 width) */}
        <div className="space-y-6 sticky top-24 self-start">
          <Card className="bg-surface border border-border shadow-xs p-4 rounded-2xl">
            <CardHeader className="pb-2">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-primary" />
                <span>เมนูด่วน</span>
              </h3>
            </CardHeader>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted">ประวัติการสัมภาษณ์</span>
                <Button
                  size="sm"
                  className="bg-primary/10 text-primary font-bold hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer rounded-xl"
                  onPress={() => router.push("/history")}
                >
                  ดูประวัติ
                </Button>
              </div>
              <hr className="border-t border-border-subtle" />
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted">
                  ข้อมูลโปรไฟล์และทักษะ
                </span>
                <Button
                  size="sm"
                  className="bg-surface-raised text-foreground font-bold hover:bg-surface-hover transition-all duration-200 cursor-pointer rounded-xl"
                  onPress={() => router.push("/settings/profile")}
                >
                  อัปเดตข้อมูล
                </Button>
              </div>
              <hr className="border-t border-border-subtle" />
              <Button
                onPress={() => router.push("/resume-preview")}
                className="w-full text-sm font-semibold py-5 shadow-xs bg-primary hover:bg-primary-hover text-white rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>ตรวจดู / ดาวน์โหลดเรซูเม่ A4</span>
              </Button>
            </div>
          </Card>

          <Card className="bg-primary-subtle border border-primary/20 p-4 shadow-xs rounded-2xl">
            <div className="space-y-3 p-4">
              <h4 className="text-md font-bold text-primary flex items-center gap-1.5">
                <Info className="w-4 h-4 text-primary shrink-0" />
                <span>แนวทางการตอบแบบ STAR Method</span>
              </h4>
              <p className="text-muted text-xs leading-relaxed">
                การซ้อมสัมภาษณ์จะจำลองสถานการณ์จริง <b>5 คำถาม</b> ต่อหนึ่งรอบ
                ระบบจะประเมินตามโครงสร้าง <b>STAR Method</b>{" "}
                เพื่อให้คำแนะนำที่นำไปปรับใช้ได้จริง
                <br />
                <br />
                <b>S (Situation)</b>: เล่าบริบทหรือสถานการณ์ที่เคยเจอ
                <br />
                <b>T (Task)</b>: สิ่งที่คุณต้องรับผิดชอบหรือโจทย์ที่ต้องแก้
                <br />
                <b>A (Action)</b>: วิธีการที่คุณลงมือทำเพื่อแก้ปัญหานั้น
                <br />
                <b>R (Result)</b>: ผลลัพธ์ที่เกิดขึ้น มีตัวเลขหรือผลงานที่ชัดเจน
              </p>
            </div>
          </Card>
        </div>
      </main>

      <DifficultyModal
        isOpen={isDifficultyModalOpen}
        onOpenChange={setIsDifficultyModalOpen}
        jobId={selectedJobId}
      />

      <Footer />
    </div>
  );
}

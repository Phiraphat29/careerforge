"use client";

import { useEffect, useState } from "react";
import { Button, Card, CardHeader, Skeleton, Chip } from "@heroui/react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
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

export default function JobsClient({ user }: { user: User }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<RecommendedJob[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [isDifficultyModalOpen, setIsDifficultyModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      const cacheKey = `careerforge_jobs_${user.id}`;
      const cachedData = sessionStorage.getItem(cacheKey);

      if (cachedData) {
        setRecommendations(JSON.parse(cachedData));
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch("/api/jobs/recommend");
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to fetch job matches");
        }

        sessionStorage.setItem(
          cacheKey,
          JSON.stringify(data.recommendations || []),
        );
        setRecommendations(data.recommendations || []);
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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* 🧭 Top Navigation Bar */}
      <DashboardNavbar user={user} />

      {/* 🚀 Main Dashboard Content (Two-Panel Layout) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in-up">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              🛰️ AI Job Radar (งานที่แนะนำเพื่อคุณ)
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              เราสแกนคลังทักษะจากเรซูเม่และเปรียบเทียบกับอาชีพชั้นนำในระบบ
              เพื่อจัดสรรงานที่เหมาะที่สุดให้คุณ
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card
                  key={i}
                  className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 p-5 space-y-3 shadow-sm w-full overflow-hidden rounded-3xl"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <Skeleton className="w-1/3 h-6 rounded-lg bg-slate-200 dark:bg-slate-700" />
                    <Skeleton className="w-16 h-6 rounded-full bg-slate-200 dark:bg-slate-700" />
                  </div>
                  <Skeleton className="w-full h-12 rounded-lg bg-slate-200 dark:bg-slate-700" />
                  <hr className="border-t border-slate-100 dark:border-slate-800 my-2" />
                  <Skeleton className="w-full h-8 rounded-lg bg-slate-200 dark:bg-slate-700" />
                </Card>
              ))}
            </div>
          ) : error ? (
            <Card className="bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800/50 text-center py-10 shadow-sm rounded-3xl">
              <div className="flex flex-col items-center gap-4 text-slate-600 dark:text-slate-400 p-4">
                <span className="text-4xl">⚠️</span>
                <h3 className="text-lg font-bold text-danger-600 dark:text-danger-400">
                  การจับคู่ล้มเหลว
                </h3>
                <p className="max-w-md text-sm">{error}</p>
                <Button onPress={() => window.location.reload()} size="sm">
                  ลองใหม่อีกครั้ง
                </Button>
              </div>
            </Card>
          ) : recommendations.length === 0 ? (
            <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center py-10 shadow-sm rounded-3xl">
              <div className="flex flex-col items-center gap-3 text-slate-500 dark:text-slate-400 p-4">
                <span className="text-4xl">📂</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  ไม่พบข้อมูลงานแนะนำ
                </h3>
                <p className="text-sm">
                  กรุณากลับไปเช็กทักษะ Onboard ของคุณในระบบ
                </p>
                <Button size="sm" onPress={() => router.push("/onboarding")}>
                  กรอกข้อมูลทักษะใหม่
                </Button>
              </div>
            </Card>
          ) : (
            // 🃏 Recommended Job Cards List
            <div className="space-y-4">
              {recommendations.map((job) => (
                <Card
                  key={job.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 hover:border-primary-400/50 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 shadow-sm w-full overflow-hidden rounded-3xl"
                >
                  <CardHeader className="flex flex-col sm:flex-row justify-between items-start gap-3 pb-2">
                    <div className="space-y-1 w-full min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-wide truncate">
                        {job.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-xs">
                        Standard Career Match
                      </p>
                    </div>
                    {/* Match Score Gauge */}
                    <div className="flex flex-col items-start sm:items-end shrink-0">
                      <Chip
                        size="sm"
                        className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800/50 font-bold"
                      >
                        {job.match_percentage}% Match
                      </Chip>
                    </div>
                  </CardHeader>
                  <div className="py-2 px-4 space-y-4 mb-4">
                    {/* Progress indicator */}
                    <div className="w-full max-w-md bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden mt-2">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ease-out ${job.match_percentage >= 80 ? "bg-success-500" : "bg-primary-600"}`}
                        style={{ width: `${job.match_percentage}%` }}
                      />
                    </div>

                    <div>
                      <h4 className="text-slate-700 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                        💡 เหตุผลที่ AI แนะนำ:
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed text-justify">
                        {job.match_reason}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-slate-700 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                        🛠️ ทักษะที่จำเป็น (Required Skills):
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {/* Safe check for parsed JSON array of skills */}
                        {(Array.isArray(job.required_skills)
                          ? job.required_skills
                          : JSON.parse((job.required_skills as any) || "[]")
                        ).map((skill: string, idx: number) => (
                          <Chip
                            key={idx}
                            size="sm"
                            className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 text-xs"
                          >
                            {skill}
                          </Chip>
                        ))}
                      </div>
                    </div>

                    <hr className="border-t border-slate-200/80 dark:border-slate-800/60 my-3" />

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-4">
                      <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                        พร้อมเข้าซ้อมจำลองการตอบคำถามกับ AI แล้วหรือยัง?
                      </p>
                      <Button
                        onPress={() => handleOpenDifficultyModal(job.id)}
                        className="w-full sm:w-auto bg-linear-to-r from-primary-700 to-secondary-600 hover:opacity-80 text-white font-semibold shadow-md transition-all duration-300"
                        size="sm"
                      >
                        ซ้อมสัมภาษณ์ตำแหน่งนี้ 🚀
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* 🧭 Right Column: Dashboard Quick Actions Panel (1/3 width) */}
        <div className="space-y-6 sticky top-24 self-start">
          <Card className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 shadow-sm p-4 rounded-3xl">
            <CardHeader className="pb-2">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                📌 เมนูด่วน
              </h3>
            </CardHeader>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  ประวัติการสัมภาษณ์
                </span>
                <Button
                  size="sm"
                  className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-bold hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-all duration-300 cursor-pointer"
                  onPress={() => router.push("/history")}
                >
                  ดูประวัติ
                </Button>
              </div>
              <hr className="border-t border-slate-100 dark:border-slate-800" />
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  ข้อมูลโปรไฟล์และทักษะ
                </span>
                <Button
                  size="sm"
                  className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300 cursor-pointer"
                  onPress={() => router.push("/settings/profile")}
                >
                  อัปเดตข้อมูล
                </Button>
              </div>
              <hr className="border-t border-slate-100 dark:border-slate-800" />
              <Button
                onPress={() => router.push("/resume-preview")}
                className="w-full text-sm font-semibold py-5 shadow-md shadow-primary-500 bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-700/30 transition-all duration-300"
              >
                🔍 ตรวจดู / ดาวน์โหลดเรซูเม่ A4
              </Button>
            </div>
          </Card>

          <Card className="bg-primary-50/50 dark:bg-slate-800/50 border border-primary-100 dark:border-slate-700 p-4 shadow-sm rounded-3xl">
            <div className="space-y-3 p-4">
              <h4 className="text-md font-bold text-primary-700 dark:text-primary-400 flex items-center gap-1.5">
                💡 คำแนะนำจากผู้พัฒนา
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                การซ้อมสัมภาษณ์จะทำการจำลองบทเรียนจริงจำนวน <b>5 คำถาม</b>{" "}
                ต่อหนึ่งรอบ
                <br />
                <br />
                AI จะสวมบทบาทเสมือนเป็น HR ของจริง
                กรุณาตอบข้อมูลด้วยภาษาระดับทางการตามหลัก <b>STAR Method</b>{" "}
                เพื่อสกัดคะแนนสูงสุดมาโชว์ที่กระดานประเมินผล Report Card ครับ!
                <br />
                <br />
                <b>S (Situation)</b>: เล่าบริบทของเหตุการณ์ที่เกิดขึ้นในอดีต
                ว่าเจอเรื่องอะไร
                <br />
                <b>T (Task)</b>: อธิบายเป้าหมายหรือโจทย์ที่เราต้องรับผิดชอบ
                หรือปัญหาที่ต้องแก้ไขในสถานการณ์นั้น
                <br />
                <b>A (Action)</b>: เล่าขั้นตอน วิธีการ หรือสิ่งที่เราลงมือทำจริง
                ๆ เพื่อแก้ปัญหาหรือบรรลุเป้าหมาย
                <br />
                <b>R (Result)</b>: ผลลัพธ์ที่เกิดขึ้นจากการกระทำของเรา
                มีตัวเลขหรือความสำเร็จที่วัดผลได้ชัดเจน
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

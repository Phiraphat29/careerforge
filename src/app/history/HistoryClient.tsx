"use client";

import { useState, useMemo, useEffect } from "react";

import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { Card, Button, Chip } from "@heroui/react";
import {
  Clock,
  CheckCircle2,
  ArrowRight,
  Play,
  FileText,
  ArrowLeft,
  Trash2,
  Globe,
  Filter,
} from "lucide-react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import DeleteSessionAlertDialog from "@/components/DeleteSessionAlertDialog";
import HistoryFilter from "./components/HistoryFilter";
import HistoryPagination from "./components/HistoryPagination";

interface HistoryClientProps {
  user: User;
  sessions: any[];
}

export default function HistoryClient({ user, sessions }: HistoryClientProps) {
  const router = useRouter();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [scoreFilter, setScoreFilter] = useState("all");
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) => {
      const jobTitle = (
        session.jobs?.title ||
        session.job_id ||
        ""
      ).toLowerCase();
      const searchMatch = jobTitle.includes(searchQuery.toLowerCase());

      const diffMatch =
        difficultyFilter === "all" || session.difficulty === difficultyFilter;

      let scoreMatch = true;
      const report = Array.isArray(session.report_cards)
        ? session.report_cards[0]
        : session.report_cards;
      const score = report?.overall_score ?? 0;

      if (scoreFilter === "high") scoreMatch = score >= 80;
      else if (scoreFilter === "medium") scoreMatch = score >= 50 && score < 80;
      else if (scoreFilter === "low") scoreMatch = score < 50;

      if (scoreFilter !== "all" && session.status !== "completed") {
        scoreMatch = false;
      }

      return searchMatch && diffMatch && scoreMatch;
    });
  }, [sessions, searchQuery, difficultyFilter, scoreFilter]);

  const totalPages = Math.ceil(filteredSessions.length / ITEMS_PER_PAGE) || 1;
  const paginatedSessions = filteredSessions.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setPage(1);
  }, [searchQuery, difficultyFilter, scoreFilter]);

  const confirmDelete = (sessionId: string) => {
    setSessionToDelete(sessionId);
    setIsDeleteDialogOpen(true);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-300 border-success-200 dark:border-success-800/50";
    if (score >= 60) return "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800/50";
    if (score >= 40) return "bg-warning-50 dark:bg-warning-900/20 text-warning-700 dark:text-warning-300 border-warning-200 dark:border-warning-800/50";
    return "bg-danger-50 dark:bg-danger-900/20 text-danger-700 dark:text-danger-300 border-danger-200 dark:border-danger-800/50";
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return new Intl.DateTimeFormat("th-TH", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Clock className="w-8 h-8 text-primary-600" />
              ประวัติการสัมภาษณ์
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
              ดูประวัติการซ้อมสัมภาษณ์ย้อนหลัง และทบทวนผลประเมินของคุณ
            </p>
          </div>
          <Button
            size="md"
            onPress={() => router.push("/jobs")}
            className="text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-900/30 font-semibold flex items-center gap-2 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            กลับไปหน้าหางาน
          </Button>
        </div>

        {/* Filter Controls */}
        {sessions.length > 0 && (
          <HistoryFilter
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            difficultyFilter={difficultyFilter}
            setDifficultyFilter={setDifficultyFilter}
            scoreFilter={scoreFilter}
            setScoreFilter={setScoreFilter}
          />
        )}

        {sessions.length === 0 ? (
          <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center py-16 shadow-sm rounded-3xl">
            <div className="flex flex-col items-center gap-4 text-slate-500 dark:text-slate-400 p-4">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-2">
                <FileText className="w-8 h-8 text-slate-400 dark:text-slate-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                ยังไม่มีประวัติการสัมภาษณ์
              </h3>
              <p className="text-sm max-w-md">
                คุณยังไม่เคยเข้าซ้อมสัมภาษณ์เลยสักครั้ง
                ไปเริ่มซ้อมสัมภาษณ์กับงานที่คุณสนใจได้เลย!
              </p>
              <Button
                size="lg"
                onPress={() => router.push("/jobs")}
                className="mt-4 bg-primary-600 text-white shadow-md font-bold"
              >
                ดูงานที่แนะนำ 🚀
              </Button>
            </div>
          </Card>
        ) : filteredSessions.length === 0 ? (
          <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center py-16 shadow-sm rounded-3xl">
            <div className="flex flex-col items-center gap-4 text-slate-500 dark:text-slate-400 p-4">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-2">
                <Filter className="w-8 h-8 text-slate-400 dark:text-slate-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                ไม่พบประวัติการสัมภาษณ์ที่ตรงกับเงื่อนไข
              </h3>
              <p className="text-sm max-w-md">
                ลองปรับเปลี่ยนเงื่อนไขการค้นหาหรือตัวกรองอีกครั้ง
              </p>
              <Button
                size="md"
                variant="ghost"
                onPress={() => {
                  setSearchQuery("");
                  setDifficultyFilter("all");
                  setScoreFilter("all");
                }}
                className="mt-2 font-semibold"
              >
                ล้างตัวกรองทั้งหมด
              </Button>
            </div>
          </Card>
        ) : (
          <div key={`page-${page}`} className="space-y-4 animate-fade-in-up">
            {paginatedSessions.map((session) => {
              const jobTitle = session.jobs?.title || session.job_id;
              const report = Array.isArray(session.report_cards)
                ? session.report_cards[0]
                : session.report_cards;
              const isCompleted = session.status === "completed" && report;

              return (
                <Card
                  key={session.session_id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 hover:border-primary-400/50 dark:hover:border-primary-400/50 hover:shadow-md transition-all duration-300 shadow-sm w-full overflow-hidden rounded-3xl"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center p-4 sm:p-5 gap-4">
                    {/* Info */}
                    <div className="flex-1 space-y-1 w-full min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                          {jobTitle}
                        </h3>
                        {session.difficulty && (
                          <Chip
                            size="sm"
                            className="bg-secondary-50 dark:bg-secondary-900/20 text-secondary-700 dark:text-secondary-300 border border-secondary-200 dark:border-secondary-800/50 text-[10px] font-bold h-5 px-1.5 uppercase"
                          >
                            {session.difficulty}
                          </Chip>
                        )}
                        {isCompleted ? (
                          <Chip
                            size="sm"
                            className="bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-300 border border-success-200 dark:border-success-800/50 text-[10px] font-bold h-5 px-1.5 uppercase"
                          >
                            <CheckCircle2 className="w-3 h-3 inline-block mr-1" />
                            Completed
                          </Chip>
                        ) : (
                          <Chip
                            size="sm"
                            className="bg-warning-50 dark:bg-warning-900/20 text-warning-700 dark:text-warning-300 border border-warning-200 dark:border-warning-800/50 text-[10px] font-bold h-5 px-1.5 uppercase"
                          >
                            In Progress
                          </Chip>
                        )}
                        {session.is_shared_to_recruiters && (
                          <Chip
                            size="sm"
                            className="bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/50 text-[10px] font-bold h-5 px-1.5 uppercase ml-1"
                          >
                            <Globe className="w-3 h-3 inline-block mr-1" />
                            Shared
                          </Chip>
                        )}
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-sm flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {formatDate(session.created_at)}
                      </p>
                    </div>

                    {/* Score / Action */}
                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 shrink-0 mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100 dark:border-slate-800">
                      <Button
                        isIconOnly
                        variant="ghost"
                        size="sm"
                        className="text-danger-400 hover:text-danger-600 dark:hover:text-danger-300 hover:bg-danger-50 dark:hover:bg-danger-900/30"
                        onPress={() => confirmDelete(session.session_id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>

                      {isCompleted ? (
                        <>
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
                              Score
                            </span>
                            <Chip
                              size="md"
                              className={`font-black border shadow-xs ${getScoreColor(report.overall_score)}`}
                            >
                              {report.overall_score} / 100
                            </Chip>
                          </div>
                          <Button
                            onPress={() =>
                              router.push(`/report/${report.report_id}`)
                            }
                            className="bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 text-white font-semibold shadow-md ml-2 flex items-center gap-1.5"
                          >
                            ดูผลประเมิน
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </>
                      ) : (
                        <Button
                          onPress={() =>
                            router.push(`/interview/${session.session_id}`)
                          }
                          className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-md flex items-center gap-1.5"
                        >
                          <Play className="w-4 h-4" />
                          สัมภาษณ์ต่อ
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        <HistoryPagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
          totalItems={filteredSessions.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </main>

      <DeleteSessionAlertDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        sessionId={sessionToDelete}
      />

      <Footer />
    </div>
  );
}

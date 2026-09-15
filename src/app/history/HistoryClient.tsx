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
    if (score >= 80) return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (score >= 60) return "bg-blue-50 text-blue-700 border-blue-200";
    if (score >= 40) return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-red-50 text-red-700 border-red-200";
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
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <DashboardNavbar user={user} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Clock className="w-8 h-8 text-blue-600" />
              ประวัติการสัมภาษณ์
            </h1>
            <p className="text-slate-500 mt-2 text-sm">
              ดูประวัติการซ้อมสัมภาษณ์ย้อนหลัง และทบทวนผลประเมินของคุณ
            </p>
          </div>
          <Button
            size="md"
            onPress={() => router.push("/jobs")}
            className="text-blue-700 bg-blue-50 font-semibold flex items-center gap-2 shrink-0"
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
          <Card className="bg-white border border-slate-200 text-center py-16 shadow-sm">
            <div className="flex flex-col items-center gap-4 text-slate-500 p-4">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                <FileText className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                ยังไม่มีประวัติการสัมภาษณ์
              </h3>
              <p className="text-sm max-w-md">
                คุณยังไม่เคยเข้าซ้อมสัมภาษณ์เลยสักครั้ง
                ไปเริ่มซ้อมสัมภาษณ์กับงานที่คุณสนใจได้เลย!
              </p>
              <Button
                size="lg"
                onPress={() => router.push("/jobs")}
                className="mt-4 bg-blue-600 text-white shadow-md font-bold"
              >
                ดูงานที่แนะนำ 🚀
              </Button>
            </div>
          </Card>
        ) : filteredSessions.length === 0 ? (
          <Card className="bg-white border border-slate-200 text-center py-16 shadow-sm">
            <div className="flex flex-col items-center gap-4 text-slate-500 p-4">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                <Filter className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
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
                  className="bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all duration-300 shadow-sm w-full overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center p-4 sm:p-5 gap-4">
                    {/* Info */}
                    <div className="flex-1 space-y-1 w-full min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-slate-900 truncate">
                          {jobTitle}
                        </h3>
                        {session.difficulty && (
                          <Chip
                            size="sm"
                            className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold h-5 px-1.5 uppercase"
                          >
                            {session.difficulty}
                          </Chip>
                        )}
                        {isCompleted ? (
                          <Chip
                            size="sm"
                            className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold h-5 px-1.5 uppercase"
                          >
                            <CheckCircle2 className="w-3 h-3 inline-block mr-1" />
                            Completed
                          </Chip>
                        ) : (
                          <Chip
                            size="sm"
                            className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold h-5 px-1.5 uppercase"
                          >
                            In Progress
                          </Chip>
                        )}
                        {session.is_shared_to_recruiters && (
                          <Chip
                            size="sm"
                            className="bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-bold h-5 px-1.5 uppercase ml-1"
                          >
                            <Globe className="w-3 h-3 inline-block mr-1" />
                            Shared
                          </Chip>
                        )}
                      </div>
                      <p className="text-slate-500 text-sm flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {formatDate(session.created_at)}
                      </p>
                    </div>

                    {/* Score / Action */}
                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 shrink-0 mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                      <Button
                        isIconOnly
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-600 hover:bg-red-50"
                        onPress={() => confirmDelete(session.session_id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>

                      {isCompleted ? (
                        <>
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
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
                            className="bg-linear-to-r from-blue-600 via-indigo-600 to-emerald-400 text-white font-semibold shadow-md ml-2 flex items-center gap-1.5"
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
                          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md flex items-center gap-1.5"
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

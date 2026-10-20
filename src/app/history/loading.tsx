import { Skeleton, Card } from "@heroui/react";
import { Clock } from "lucide-react";

export default function HistoryLoading() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Fake Navbar */}
      <div className="h-16 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center px-6 justify-between">
        <Skeleton className="w-32 h-6 rounded-lg skeleton-bg" />
        <Skeleton className="w-10 h-10 rounded-full skeleton-bg" />
      </div>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="w-full sm:w-auto space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-8 h-8 text-slate-300" />
              <Skeleton className="w-48 h-8 rounded-lg skeleton-bg" />
            </div>
            <Skeleton className="w-72 h-4 rounded-lg skeleton-bg" />
          </div>
          <Skeleton className="w-full sm:w-36 h-10 rounded-lg shrink-0 skeleton-bg" />
        </div>

        {/* Filter Section Skeleton */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6 p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800/60">
          <div className="flex-1">
            <Skeleton className="w-full h-10 rounded-xl skeleton-bg" />
          </div>
          <div className="w-full sm:w-48">
            <Skeleton className="w-full h-10 rounded-xl skeleton-bg" />
          </div>
          <div className="w-full sm:w-48">
            <Skeleton className="w-full h-10 rounded-xl skeleton-bg" />
          </div>
        </div>

        {/* List of 6 Cards Skeleton */}
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card
              key={i}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 p-4 sm:p-5 shadow-sm w-full overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Info */}
                <div className="flex-1 space-y-2 w-full min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Skeleton className="w-48 sm:w-64 h-6 rounded-lg skeleton-bg" />
                    <Skeleton className="w-16 h-5 rounded-full skeleton-bg" />
                    <Skeleton className="w-20 h-5 rounded-full skeleton-bg" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Skeleton className="w-3.5 h-3.5 rounded-full skeleton-bg" />
                    <Skeleton className="w-32 h-4 rounded-md skeleton-bg" />
                  </div>
                </div>

                {/* Score / Action */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 shrink-0 mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100 dark:border-slate-800">
                  <Skeleton className="w-8 h-8 rounded-lg skeleton-bg" />
                  <div className="flex flex-col items-center gap-1">
                    <Skeleton className="w-10 h-3 rounded-md skeleton-bg" />
                    <Skeleton className="w-16 h-8 rounded-full skeleton-bg" />
                  </div>
                  <Skeleton className="w-32 h-10 rounded-lg ml-2 skeleton-bg" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      {/* Fake Footer */}
      <div className="h-16 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center">
        <Skeleton className="w-48 h-4 rounded-md skeleton-bg" />
      </div>
    </div>
  );
}

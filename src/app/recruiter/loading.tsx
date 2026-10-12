import { Skeleton, Card } from "@heroui/react";

export default function RecruiterLoading() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <div className="h-16 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center px-6 justify-between">
        <Skeleton className="w-32 h-6 rounded-lg skeleton-bg" />
        <Skeleton className="w-10 h-10 rounded-full skeleton-bg" />
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="w-full max-w-md">
            <Skeleton className="w-32 h-6 rounded-full mb-4 skeleton-bg" />
            <Skeleton className="w-64 h-8 rounded-lg mb-2 skeleton-bg" />
            <Skeleton className="w-full h-12 rounded-lg skeleton-bg" />
          </div>

          <Skeleton className="w-full md:w-64 h-10 rounded-full skeleton-bg" />
        </div>

        {/* Candidates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card
              key={i}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 shadow-sm overflow-hidden p-6"
            >
              {/* Card Header: Avatar & Name */}
              <div className="flex items-start gap-4 mb-4">
                <Skeleton className="w-12 h-12 rounded-full skeleton-bg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="w-3/4 h-5 rounded-md skeleton-bg" />
                  <Skeleton className="w-1/2 h-4 rounded-md skeleton-bg" />
                </div>
              </div>

              {/* Skills Preview */}
              <div className="mb-4 flex gap-1.5">
                <Skeleton className="w-12 h-6 rounded-full skeleton-bg" />
                <Skeleton className="w-16 h-6 rounded-full skeleton-bg" />
                <Skeleton className="w-10 h-6 rounded-full skeleton-bg" />
              </div>

              {/* Summary */}
              <div className="mb-6 space-y-2">
                <Skeleton className="w-full h-3 rounded-md skeleton-bg" />
                <Skeleton className="w-full h-3 rounded-md skeleton-bg" />
                <Skeleton className="w-2/3 h-3 rounded-md skeleton-bg" />
              </div>

              {/* Interview AI Score Badge */}
              <Skeleton className="w-full h-12 rounded-lg mb-6 skeleton-bg" />

              {/* Action Buttons */}
              <div className="flex items-center gap-2 mt-auto">
                <Skeleton className="w-1/2 h-8 rounded-lg skeleton-bg" />
                <Skeleton className="w-1/2 h-8 rounded-lg skeleton-bg" />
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

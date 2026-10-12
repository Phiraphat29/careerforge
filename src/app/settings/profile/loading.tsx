import { Skeleton, Card } from "@heroui/react";

export default function ProfileLoading() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Skeleton className="w-64 h-8 rounded-lg mb-2 skeleton-bg" />
          <Skeleton className="w-48 h-4 rounded-md skeleton-bg" />
        </div>
        <Skeleton className="w-20 h-10 rounded-xl skeleton-bg" />
      </div>

      {/* 📄 Form Card Skeleton */}
      <Card className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl border border-slate-200/90 dark:border-slate-800/90 shadow-xl shadow-slate-200/50 dark:shadow-none p-6 sm:p-9 relative overflow-hidden">
        {/* Top Accent Gradient Line (Static) */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-200 dark:bg-slate-800" />

        <div className="space-y-12 divide-y divide-slate-100 dark:divide-slate-800">
          {/* Step One Skeleton */}
          <div className="pt-2 space-y-6">
            <Skeleton className="w-1/3 h-6 rounded-lg mb-4 skeleton-bg" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Skeleton className="w-full h-12 rounded-xl skeleton-bg" />
              <Skeleton className="w-full h-12 rounded-xl skeleton-bg" />
              <Skeleton className="w-full h-12 rounded-xl skeleton-bg" />
            </div>
          </div>

          {/* Step Two Skeleton */}
          <div className="pt-10 space-y-6">
            <Skeleton className="w-1/3 h-6 rounded-lg mb-4 skeleton-bg" />
            <Skeleton className="w-full h-32 rounded-xl skeleton-bg" />
            <Skeleton className="w-full h-32 rounded-xl skeleton-bg" />
          </div>

          {/* Step Three Skeleton */}
          <div className="pt-10 space-y-6">
             <Skeleton className="w-1/3 h-6 rounded-lg mb-4 skeleton-bg" />
             <Skeleton className="w-full h-40 rounded-xl skeleton-bg" />
          </div>
        </div>

        {/* Bottom Submit Button Skeleton */}
        <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end">
           <Skeleton className="w-40 h-12 rounded-xl skeleton-bg" />
        </div>
      </Card>
    </div>
  );
}

import { Skeleton } from "@heroui/react";

export default function ResumePreviewLoading() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-10 px-4">
      {/* 🛠️ Floating Controls Bar Skeleton */}
      <div className="w-full max-w-[210mm] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="w-full sm:w-1/2 space-y-2">
          <Skeleton className="w-64 h-8 rounded-lg bg-slate-800/80 animate-pulse" />
          <Skeleton className="w-full max-w-sm h-4 rounded-md bg-slate-800/80 animate-pulse" />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Skeleton className="w-full sm:w-48 h-10 rounded-lg bg-slate-800/80 animate-pulse" />
          <Skeleton className="w-full sm:w-48 h-10 rounded-lg bg-slate-800/80 animate-pulse" />
        </div>
      </div>

      {/* 📄 ตัวกระดาษเรซูเม่ A4 Skeleton */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-800 p-8 sm:p-12 md:p-[18mm] shadow-2xl rounded-2xl border border-slate-200 flex flex-col gap-6">
        {/* Header Section */}
        <div className="border-b-2 border-slate-200 pb-4 flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-3 w-1/2">
            <Skeleton className="w-3/4 h-10 rounded-lg skeleton-paper" />
            <Skeleton className="w-1/2 h-4 rounded-md skeleton-paper" />
          </div>
          <div className="space-y-2 w-1/3 flex flex-col items-end">
            <Skeleton className="w-full h-4 rounded-md skeleton-paper" />
            <Skeleton className="w-5/6 h-4 rounded-md skeleton-paper" />
            <Skeleton className="w-4/5 h-4 rounded-md skeleton-paper" />
            <Skeleton className="w-full h-4 rounded-md skeleton-paper" />
          </div>
        </div>

        {/* Section 1: Professional Summary */}
        <div className="space-y-3">
          <Skeleton className="w-1/3 h-5 rounded-md skeleton-paper" />
          <div className="space-y-2">
            <Skeleton className="w-full h-4 rounded-md skeleton-paper" />
            <Skeleton className="w-full h-4 rounded-md skeleton-paper" />
            <Skeleton className="w-4/5 h-4 rounded-md skeleton-paper" />
          </div>
        </div>

        {/* Section 2: Core Competencies */}
        <div className="space-y-3 mt-4">
          <Skeleton className="w-1/3 h-5 rounded-md skeleton-paper" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="w-full h-16 rounded-lg skeleton-paper" />
            <Skeleton className="w-full h-16 rounded-lg skeleton-paper" />
            <Skeleton className="w-full h-16 rounded-lg skeleton-paper" />
            <Skeleton className="w-full h-16 rounded-lg skeleton-paper" />
          </div>
        </div>

        {/* Section 3: Technical Skills */}
        <div className="space-y-3 mt-4">
          <Skeleton className="w-1/3 h-5 rounded-md skeleton-paper" />
          <div className="space-y-3">
            <Skeleton className="w-full h-6 rounded-md skeleton-paper" />
            <Skeleton className="w-5/6 h-6 rounded-md skeleton-paper" />
            <Skeleton className="w-4/5 h-6 rounded-md skeleton-paper" />
          </div>
        </div>

        {/* Section 4: Projects */}
        <div className="space-y-3 mt-4 flex-1">
          <Skeleton className="w-1/3 h-5 rounded-md skeleton-paper" />
          <Skeleton className="w-full h-32 rounded-lg skeleton-paper" />
        </div>
      </div>
    </div>
  );
}

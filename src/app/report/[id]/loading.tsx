import { Skeleton, Card } from "@heroui/react";

export default function ReportLoading() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Fake Navbar Skeleton */}
      <div className="h-16 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center px-6 justify-between shrink-0">
        <Skeleton className="w-32 h-6 rounded-lg skeleton-bg" />
        <Skeleton className="w-10 h-10 rounded-full skeleton-bg" />
      </div>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <Skeleton className="w-40 h-7 rounded-full mb-4 skeleton-bg" />
          <Skeleton className="w-64 sm:w-96 h-10 sm:h-12 rounded-xl mb-4 skeleton-bg" />
          <Skeleton className="w-48 h-6 rounded-md skeleton-bg" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column: Overall Score */}
          <div className="lg:col-span-1">
            <Card className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 shadow-sm p-8 flex flex-col items-center justify-center h-full text-center rounded-3xl">
              <Skeleton className="w-48 h-6 rounded-lg mb-6 skeleton-bg" />
              <Skeleton className="w-48 h-48 rounded-full mb-6 skeleton-bg" />
              <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
              <Skeleton className="w-3/4 h-4 rounded-md mt-2 skeleton-bg" />
            </Card>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Strengths */}
            <Card className="bg-white dark:bg-slate-900 border border-success-200/60 dark:border-success-900/50 shadow-sm overflow-hidden rounded-3xl">
              <div className="bg-success-50/80 dark:bg-success-900/20 border-b border-success-100 dark:border-success-900/50 px-5 py-4 flex items-center gap-2">
                <Skeleton className="w-5 h-5 rounded-full skeleton-bg" />
                <Skeleton className="w-40 h-6 rounded-md skeleton-bg" />
              </div>
              <div className="p-5 space-y-3">
                <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-3/4 h-4 rounded-md skeleton-bg" />
              </div>
            </Card>

            {/* Weaknesses */}
            <Card className="bg-white dark:bg-slate-900 border border-warning-200/60 dark:border-warning-900/50 shadow-sm overflow-hidden rounded-3xl">
              <div className="bg-warning-50/80 dark:bg-warning-900/20 border-b border-warning-100 dark:border-warning-900/50 px-5 py-4 flex items-center gap-2">
                <Skeleton className="w-5 h-5 rounded-full skeleton-bg" />
                <Skeleton className="w-48 h-6 rounded-md skeleton-bg" />
              </div>
              <div className="p-5 space-y-3">
                <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-3/4 h-4 rounded-md skeleton-bg" />
              </div>
            </Card>

            {/* Advice */}
            <Card className="bg-white dark:bg-slate-900 border border-primary-200/60 dark:border-primary-900/50 shadow-sm overflow-hidden rounded-3xl">
              <div className="bg-primary-50/80 dark:bg-primary-900/20 border-b border-primary-100 dark:border-primary-900/50 px-5 py-4 flex items-center gap-2">
                <Skeleton className="w-5 h-5 rounded-full skeleton-bg" />
                <Skeleton className="w-40 h-6 rounded-md skeleton-bg" />
              </div>
              <div className="p-5 space-y-3">
                <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-full h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-3/4 h-4 rounded-md skeleton-bg" />
              </div>
            </Card>
          </div>
        </div>

        {/* Transcript Section */}
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-6">
             <Skeleton className="w-6 h-6 rounded-full skeleton-bg" />
             <Skeleton className="w-64 h-8 rounded-lg skeleton-bg" />
          </div>
          <Card className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 shadow-sm overflow-hidden flex flex-col p-4 sm:p-6 space-y-8 rounded-3xl">
             {/* Fake Chat bubbles */}
             <div className="flex gap-3 sm:gap-4 max-w-[90%] mr-auto">
               <Skeleton className="w-8 h-8 rounded-full shrink-0 skeleton-bg" />
               <Skeleton className="w-64 sm:w-96 h-20 rounded-2xl rounded-tl-sm skeleton-bg" />
             </div>
             
             <div className="flex gap-3 sm:gap-4 max-w-[90%] ml-auto flex-row-reverse">
               <Skeleton className="w-8 h-8 rounded-full shrink-0 skeleton-bg" />
               <Skeleton className="w-72 sm:w-[400px] h-32 rounded-2xl rounded-tr-sm skeleton-bg" />
             </div>

             <div className="flex gap-3 sm:gap-4 max-w-[90%] mr-auto">
               <Skeleton className="w-8 h-8 rounded-full shrink-0 skeleton-bg" />
               <Skeleton className="w-56 sm:w-80 h-16 rounded-2xl rounded-tl-sm skeleton-bg" />
             </div>
          </Card>
        </div>
      </main>
      
      {/* Fake Footer */}
      <div className="h-16 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
         <Skeleton className="w-48 h-4 rounded-md skeleton-bg" />
      </div>
    </div>
  );
}

import { Skeleton, Card } from "@heroui/react";

export default function InterviewLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <div className="h-16 w-full bg-surface border-b border-border flex items-center px-6 justify-between shrink-0">
        <Skeleton className="w-32 h-6 rounded-lg skeleton-bg" />
        <Skeleton className="w-10 h-10 rounded-full skeleton-bg" />
      </div>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col h-[calc(100vh-64px)]">
        <div className="flex flex-col sm:flex-row justify-between items-center bg-surface p-4 sm:px-6 rounded-2xl shadow-xs border border-border mb-6 shrink-0">
          <div className="w-full sm:w-1/2">
            <Skeleton className="w-2/3 h-6 rounded-lg mb-2 skeleton-bg" />
            <Skeleton className="w-full h-4 rounded-lg skeleton-bg" />
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-2 w-full sm:w-1/4">
            <Skeleton className="w-full h-4 rounded-full skeleton-bg" />
          </div>
        </div>

        <Card className="flex-1 bg-surface border border-border shadow-xs overflow-hidden flex flex-col mb-4 min-h-100 rounded-2xl">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="flex gap-3 sm:gap-4 max-w-[90%] mr-auto">
              <Skeleton className="w-8 h-8 rounded-full shrink-0 skeleton-bg" />
              <Skeleton className="w-64 h-24 rounded-2xl rounded-tl-xs skeleton-bg" />
            </div>

            <div className="flex gap-3 sm:gap-4 max-w-[90%] ml-auto flex-row-reverse">
              <Skeleton className="w-8 h-8 rounded-full shrink-0 skeleton-bg" />
              <Skeleton className="w-64 h-16 rounded-2xl rounded-tr-xs skeleton-bg" />
            </div>

            <div className="flex gap-3 sm:gap-4 max-w-[90%] mr-auto mt-4">
              <Skeleton className="w-8 h-8 rounded-full shrink-0 skeleton-bg" />
              <Skeleton className="w-72 h-32 rounded-2xl rounded-tl-xs skeleton-bg" />
            </div>
          </div>

          <div className="p-3 sm:p-4 bg-surface-raised border-t border-border shrink-0">
            <div className="flex gap-2 sm:gap-3 items-end">
              <Skeleton className="flex-1 h-24 rounded-xl skeleton-bg" />
              <Skeleton className="w-14 h-14 rounded-xl shrink-0 skeleton-bg" />
            </div>
          </div>
        </Card>
      </main>

      <div className="h-16 w-full bg-surface border-t border-border flex items-center justify-center shrink-0">
        <Skeleton className="w-48 h-4 rounded-md skeleton-bg" />
      </div>
    </div>
  );
}

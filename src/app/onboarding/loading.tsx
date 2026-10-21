import { Skeleton, Card } from "@heroui/react";

export default function OnboardingLoading() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-fade-in-up mt-8">
      <Card className="bg-surface backdrop-blur-xl border border-border shadow-xs overflow-hidden rounded-3xl min-h-150 flex flex-col p-8">
        <div className="w-full mb-8">
          <Skeleton className="w-full h-2 rounded-full mb-4 skeleton-bg" />
          <div className="flex justify-between w-full">
            <Skeleton className="w-16 h-4 rounded-md skeleton-bg" />
            <Skeleton className="w-16 h-4 rounded-md skeleton-bg" />
            <Skeleton className="w-16 h-4 rounded-md skeleton-bg" />
            <Skeleton className="w-16 h-4 rounded-md skeleton-bg" />
            <Skeleton className="w-16 h-4 rounded-md skeleton-bg" />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center space-y-8 w-full max-w-2xl mx-auto">
          <div className="text-center w-full flex flex-col items-center gap-4">
            <Skeleton className="w-16 h-16 rounded-2xl skeleton-bg" />
            <Skeleton className="w-64 h-8 rounded-lg skeleton-bg" />
            <Skeleton className="w-full h-4 rounded-lg skeleton-bg" />
            <Skeleton className="w-3/4 h-4 rounded-lg skeleton-bg" />
          </div>

          <div className="w-full space-y-4">
            <Skeleton className="w-full h-14 rounded-xl skeleton-bg" />
            <Skeleton className="w-full h-14 rounded-xl skeleton-bg" />
            <Skeleton className="w-full h-32 rounded-xl skeleton-bg" />
          </div>
        </div>

        <div className="w-full flex justify-between mt-8 pt-6 border-t border-border">
          <Skeleton className="w-24 h-10 rounded-lg skeleton-bg" />
          <Skeleton className="w-32 h-10 rounded-lg skeleton-bg" />
        </div>
      </Card>
    </div>
  );
}

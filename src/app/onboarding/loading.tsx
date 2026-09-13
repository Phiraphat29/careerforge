import { Skeleton, Card } from "@heroui/react";

export default function OnboardingLoading() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-fade-in-up mt-8">
      <Card className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl overflow-hidden rounded-3xl min-h-150 flex flex-col p-8">
        <div className="w-full mb-8">
          <Skeleton className="w-full h-2 rounded-full mb-4" />
          <div className="flex justify-between w-full">
            <Skeleton className="w-16 h-4 rounded-md" />
            <Skeleton className="w-16 h-4 rounded-md" />
            <Skeleton className="w-16 h-4 rounded-md" />
            <Skeleton className="w-16 h-4 rounded-md" />
            <Skeleton className="w-16 h-4 rounded-md" />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center space-y-8 w-full max-w-2xl mx-auto">
          <div className="text-center w-full flex flex-col items-center gap-4">
            <Skeleton className="w-16 h-16 rounded-2xl" />
            <Skeleton className="w-64 h-8 rounded-lg" />
            <Skeleton className="w-full h-4 rounded-lg" />
            <Skeleton className="w-3/4 h-4 rounded-lg" />
          </div>

          <div className="w-full space-y-4">
            <Skeleton className="w-full h-14 rounded-xl" />
            <Skeleton className="w-full h-14 rounded-xl" />
            <Skeleton className="w-full h-32 rounded-xl" />
          </div>
        </div>

        <div className="w-full flex justify-between mt-8 pt-6 border-t border-slate-100">
          <Skeleton className="w-24 h-10 rounded-lg" />
          <Skeleton className="w-32 h-10 rounded-lg" />
        </div>
      </Card>
    </div>
  );
}

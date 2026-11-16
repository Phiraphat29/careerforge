import { Skeleton, Card } from "@heroui/react";

export default function ProfileLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Fake Navbar */}
      <div className="h-16 w-full bg-surface border-b border-border flex items-center px-6 justify-between">
        <Skeleton className="w-32 h-6 rounded-lg skeleton-bg" />
        <div className="flex items-center gap-4">
          <Skeleton className="hidden sm:block w-32 h-8 rounded-xl skeleton-bg" />
          <Skeleton className="hidden sm:block w-28 h-8 rounded-xl skeleton-bg" />
          <Skeleton className="w-32 h-10 rounded-full skeleton-bg" />
        </div>
      </div>

      <main className="flex-1 w-full">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div className="w-full sm:w-auto">
              <Skeleton className="w-36 h-7 rounded-full mb-4 skeleton-bg" />
              <Skeleton className="w-72 sm:w-96 h-9 sm:h-10 rounded-lg skeleton-bg" />
              <Skeleton className="w-full sm:w-120 max-w-full h-4 rounded-md mt-3 skeleton-bg" />
            </div>
            <Skeleton className="w-36 h-10 rounded-xl shrink-0 mt-2 sm:mt-0 skeleton-bg" />
          </div>

          {/* Form Card Skeleton (matches ProfileClient max-w-4xl & StepOne/Two/Three) */}
          <Card className="bg-surface border border-border shadow-xs p-6 sm:p-9 relative overflow-hidden">
            {/* Top Accent Gradient Line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary via-primary-hover to-secondary opacity-40" />

            <div className="space-y-12 divide-y divide-border">
              {/* StepOne Section Skeleton */}
              <div className="pt-2 space-y-6">
                <div className="space-y-2">
                  <Skeleton className="w-52 h-6 rounded-lg skeleton-bg" />
                  <Skeleton className="w-80 max-w-full h-4 rounded-md skeleton-bg" />
                </div>

                <div className="space-y-4.5">
                  <div className="space-y-1.5">
                    <Skeleton className="w-24 h-4 rounded-md skeleton-bg" />
                    <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Skeleton className="w-14 h-4 rounded-md skeleton-bg" />
                      <Skeleton className="w-28 h-4 rounded-full skeleton-bg" />
                    </div>
                    <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
                  </div>
                  <div className="space-y-1.5">
                    <Skeleton className="w-24 h-4 rounded-md skeleton-bg" />
                    <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
                  </div>

                  <div className="pt-3 border-t border-border space-y-3">
                    <div className="flex items-center justify-between mb-3">
                      <Skeleton className="w-44 h-4 rounded-md skeleton-bg" />
                      <Skeleton className="w-24 h-3.5 rounded-md skeleton-bg" />
                    </div>
                    <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
                    <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
                    <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
                  </div>
                </div>
              </div>

              {/* StepTwo Section Skeleton */}
              <div className="pt-10 space-y-6">
                <div className="space-y-2">
                  <Skeleton className="w-40 h-6 rounded-lg skeleton-bg" />
                  <Skeleton className="w-80 max-w-full h-4 rounded-md skeleton-bg" />
                </div>
                <Skeleton className="w-full h-24 rounded-2xl skeleton-bg" />
                <div className="space-y-2">
                  <Skeleton className="w-44 h-4 rounded-md skeleton-bg" />
                  <Skeleton className="w-full h-28 rounded-2xl skeleton-bg" />
                </div>
              </div>

              {/* StepThree Section Skeleton */}
              <div className="pt-10 space-y-6">
                <div className="space-y-2">
                  <Skeleton className="w-56 h-6 rounded-lg skeleton-bg" />
                  <Skeleton className="w-80 max-w-full h-4 rounded-md skeleton-bg" />
                </div>
                <Skeleton className="w-full h-24 rounded-2xl skeleton-bg" />
                <Skeleton className="w-full h-20 rounded-2xl skeleton-bg" />
                <Skeleton className="w-full h-28 rounded-2xl skeleton-bg" />
                <Skeleton className="w-full h-28 rounded-2xl skeleton-bg" />
              </div>
            </div>

            {/* Bottom Submit Button Skeleton */}
            <div className="pt-8 mt-12 border-t border-border flex items-center justify-end">
              <Skeleton className="w-44 h-11 rounded-xl skeleton-bg" />
            </div>
          </Card>
        </div>
      </main>

      {/* Fake Footer */}
      <div className="h-16 w-full bg-surface border-t border-border flex items-center justify-center">
        <Skeleton className="w-48 h-4 rounded-md skeleton-bg" />
      </div>
    </div>
  );
}

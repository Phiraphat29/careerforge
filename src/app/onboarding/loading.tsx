import { Skeleton } from "@heroui/react";

export default function OnboardingLoading() {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 my-auto">
      {/* Top Visual Stepper Header Skeleton */}
      <div className="mb-8 max-w-xl mx-auto">
        <div className="flex items-center justify-between relative">
          {[1, 2, 3].map((id) => (
            <div
              key={id}
              className="flex flex-col items-center relative z-10"
            >
              <Skeleton className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl skeleton-bg" />
              <div className="flex flex-col items-center gap-1 mt-2">
                <Skeleton className="w-16 h-3.5 rounded-md skeleton-bg" />
                <Skeleton className="hidden sm:block w-10 h-3 rounded-md skeleton-bg" />
              </div>
            </div>
          ))}

          {/* Stepper Connecting Background Line */}
          <div className="absolute top-5 sm:top-6 left-6 right-6 h-0.5 bg-border z-0" />
        </div>

        {/* Dynamic Progress Indicator Pill Skeleton */}
        <div className="mt-4 flex items-center justify-between">
          <Skeleton className="w-40 h-4 rounded-md skeleton-bg" />
          <Skeleton className="w-20 h-3.5 rounded-md skeleton-bg" />
        </div>

        {/* Mini progress bar */}
        <Skeleton className="w-full h-1.5 rounded-full mt-1.5 skeleton-bg" />
      </div>

      {/* Centered Form Card Skeleton (matches StepOne layout) */}
      <div className="bg-surface rounded-3xl border border-border shadow-xs p-6 sm:p-9 relative overflow-hidden space-y-8">
        {/* Top Accent Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary via-primary-hover to-secondary opacity-40" />

        <div className="space-y-6">
          {/* Step Header */}
          <div className="space-y-2">
            <Skeleton className="w-52 h-6 rounded-lg skeleton-bg" />
            <Skeleton className="w-80 max-w-full h-4 rounded-md skeleton-bg" />
          </div>

          <div className="space-y-4.5">
            {/* Full Name Field */}
            <div className="space-y-1.5">
              <Skeleton className="w-24 h-4 rounded-md skeleton-bg" />
              <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Skeleton className="w-14 h-4 rounded-md skeleton-bg" />
                <Skeleton className="w-28 h-4 rounded-full skeleton-bg" />
              </div>
              <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
            </div>

            {/* Phone Field */}
            <div className="space-y-1.5">
              <Skeleton className="w-24 h-4 rounded-md skeleton-bg" />
              <Skeleton className="w-full h-10.5 rounded-xl skeleton-bg" />
            </div>

            {/* Social & Portfolio Links Group */}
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

        {/* Bottom Navigation Buttons */}
        <div className="pt-6 border-t border-border flex items-center justify-between gap-4">
          <Skeleton className="w-28 h-10 rounded-xl skeleton-bg" />
          <Skeleton className="w-24 h-10 rounded-xl skeleton-bg" />
        </div>
      </div>
    </div>
  );
}

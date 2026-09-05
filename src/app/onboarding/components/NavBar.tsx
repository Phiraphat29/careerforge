import { Sparkles } from 'lucide-react';

export default function OnboardingNavBar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_15px_-3px_rgba(37,99,235,0.06)]">
      {/* Top Gradient Hairline Accent */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-transparent via-blue-600 to-transparent opacity-85" />

      {/* Centered Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="w-96 h-12 bg-linear-to-r from-blue-500/10 via-indigo-500/15 to-blue-500/10 blur-2xl rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-center relative">
        {/* Centered Brand Display (Static & Non-clickable) */}
        <div className="relative flex items-center gap-2.5 select-none cursor-default">
          {/* Logo Mark Icon */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-linear-to-tr from-blue-700 via-blue-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-blue-500/25">
            <Sparkles className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </div>

          {/* Brand Name with Exact Component Gradient */}
          <div className="flex items-center gap-2.5">
            <span className="text-2xl font-bold bg-linear-to-r from-blue-700 via-blue-600 to-blue-500 bg-clip-text text-transparent tracking-tight">
              CareerForge
            </span>

            {/* Subtle Onboarding Flow Tag */}
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-blue-50/90 text-blue-700 border border-blue-200/70 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              Onboarding
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Subtle Sheen */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-blue-500/20 to-transparent" />
    </header>
  );
}

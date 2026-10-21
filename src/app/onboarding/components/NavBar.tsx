import { Sparkles } from 'lucide-react';

export default function OnboardingNavBar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-surface/80 backdrop-blur-md border-b border-border shadow-xs transition-colors duration-300">
      {/* Top Gradient Hairline Accent */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-transparent via-primary to-transparent opacity-85" />

      {/* Centered Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="w-96 h-12 bg-linear-to-r from-primary/10 via-secondary/15 to-primary/10 blur-2xl rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-center relative">
        {/* Centered Brand Display (Static & Non-clickable) */}
        <div className="relative flex items-center gap-2.5 select-none cursor-default">
          {/* Logo Mark Icon */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-linear-to-tr from-primary to-primary-hover flex items-center justify-center text-primary-foreground shadow-xs">
            <Sparkles className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </div>

          {/* Brand Name with Exact Component Gradient */}
          <div className="flex items-center gap-2.5">
            <span className="text-2xl font-bold bg-linear-to-r from-primary to-primary-hover bg-clip-text text-transparent tracking-tight">
              CareerForge
            </span>

            {/* Subtle Onboarding Flow Tag */}
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-primary/10 text-primary border border-primary/30 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Onboarding
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Subtle Sheen */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
    </header>
  );
}

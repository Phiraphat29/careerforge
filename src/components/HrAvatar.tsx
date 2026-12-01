import type { HRGender } from "@/services/ai/prompts/interview";

interface HrAvatarProps {
  gender: HRGender;
}

export default function HrAvatar({ gender }: HrAvatarProps) {
  return (
    <div
      className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-surface-raised text-foreground border border-border flex items-center justify-center shadow-xs"
      aria-label={gender === "female" ? "HR Avatar (Female)" : "HR Avatar (Male)"}
    >
      {gender === "female" ? (
        <svg
          className="w-7 h-7"
          viewBox="2 2 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8.75" r="3.15" />
          <path d="M7.6 13.1c-.7-1.1-.9-2.7-.5-4.4A5 5 0 0 1 12 4.5a5 5 0 0 1 4.9 4.2c.4 1.7.2 3.3-.5 4.4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
          <path d="M9.75 14 12 16.75 14.25 14" />
        </svg>
      ) : (
        <svg
          className="w-7 h-7"
          viewBox="2 2 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20a7 7 0 0 1 14 0" />
          <path d="M10.25 13.5 12 15.25 13.75 13.5" />
          <path d="M12 15.25V19.5" />
        </svg>
      )}
    </div>
  );
}

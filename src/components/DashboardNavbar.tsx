"use client";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";

interface DashboardNavbarProps {
  user: User;
}

export default function DashboardNavbar({ user }: DashboardNavbarProps) {
  const router = useRouter();

  return (
    <nav className="w-full border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <span className="text-xl font-extrabold bg-linear-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent tracking-wider uppercase">
          CareerForge
        </span>
      </div>
      
      <div className="flex items-center gap-4">
        <Button 
          onPress={() => router.push("/resume-preview")}
          className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold border border-blue-200"
          size="sm"
        >
          📄 My Resume
        </Button>
        <div className="flex items-center gap-3 bg-slate-100/50 border border-slate-200 rounded-full py-1.5 px-3">
          <img 
            src={user.user_metadata.avatar_url}
            alt="User avatar"
            className="w-8 h-8 rounded-full object-cover border border-slate-300"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="text-slate-800 text-sm font-bold leading-tight">
              {user.user_metadata?.full_name || "User"}
            </span>
            <span className="text-slate-500 text-xs leading-tight">
              Candidate
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}

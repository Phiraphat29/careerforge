"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function NavBar() {
  const router = useRouter();
  return (
    <nav className="flex justify-between items-center py-3 sm:py-4 px-4 sm:px-8 md:px-16 border-b border-border bg-surface">
      <div className="flex items-center gap-4 sm:gap-8 md:gap-12">
        <Link
          href="/"
          className="text-xl sm:text-2xl font-extrabold tracking-tight bg-linear-to-r from-primary to-indigo-600 bg-clip-text text-transparent transition-all duration-200 cursor-pointer"
        >
          CareerForge
        </Link>
      </div>
      <Button
        size="sm"
        onClick={() => router.push("/sign-in")}
        className="sm:hidden bg-primary hover:bg-primary-hover transition-all duration-200 cursor-pointer text-white font-medium rounded-xl shadow-xs"
      >
        เข้าสู่ระบบ
      </Button>
      <Button
        onClick={() => router.push("/sign-in")}
        className="hidden sm:flex bg-primary hover:bg-primary-hover transition-all duration-200 cursor-pointer text-white font-medium rounded-xl shadow-xs gap-1.5"
      >
        <span>เข้าสู่ระบบ</span>
        <ArrowRight className="w-4 h-4" />
      </Button>
    </nav>
  );
}

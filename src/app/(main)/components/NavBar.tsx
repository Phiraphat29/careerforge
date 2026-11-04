"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "ฟีเจอร์เด่น", href: "#features" },
  { label: "ขั้นตอนการใช้งาน", href: "#how-it-works" },
  { label: "สายงานที่รองรับ", href: "#roles" },
  { label: "คำถามที่พบบ่อย", href: "#faq" },
];

export default function NavBar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <nav className="w-full flex justify-between items-center py-3.5 px-4 sm:px-8 md:px-12 lg:px-16">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="text-xl sm:text-2xl font-extrabold tracking-tight bg-linear-to-r from-primary to-indigo-600 bg-clip-text text-transparent transition-all duration-200 cursor-pointer shrink-0"
        >
          CareerForge
        </Link>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-primary hover:bg-slate-100/70 transition-all duration-150"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            size="sm"
            onClick={() => router.push("/sign-in")}
            className="md:hidden bg-primary hover:bg-primary-hover transition-all duration-200 cursor-pointer text-white font-medium rounded-xl shadow-xs px-3.5"
          >
            เข้าสู่ระบบ
          </Button>

          <Button
            onClick={() => router.push("/sign-in")}
            className="hidden md:flex bg-primary hover:bg-primary-hover transition-all duration-200 cursor-pointer text-white font-medium rounded-xl shadow-xs gap-1.5 px-4"
          >
            <span>เข้าสู่ระบบ</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="เปิดเมนูนำทาง"
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-md px-6 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-primary hover:bg-primary-subtle/60 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}


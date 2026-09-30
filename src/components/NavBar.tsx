"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function NavBar() {
  const router = useRouter();
  return (
    <nav className="flex justify-between items-center py-3 sm:py-4 px-4 sm:px-8 md:px-16 border-b border-gray-200">
      <div className="flex items-center gap-4 sm:gap-8 md:gap-12">
        <Link
          href="/"
          className="text-xl sm:text-2xl font-bold bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 bg-clip-text text-transparent transition-all duration-300 cursor-pointer"
        >
          CareerForge
        </Link>
      </div>
      <Button
        size="sm"
        onClick={() => router.push("/sign-in")}
        className="sm:hidden bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 hover:opacity-80 transition-all duration-300 cursor-pointer text-white rounded-lg"
      >
        เริ่มต้นใช้งาน
      </Button>
      <Button
        onClick={() => router.push("/sign-in")}
        className="hidden sm:flex bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 hover:opacity-80 transition-all duration-300 cursor-pointer text-white rounded-lg"
      >
        เริ่มต้นใช้งาน <ArrowRight className="w-4 h-4" />{" "}
      </Button>
    </nav>
  );
}

"use client";

import { Button, Header } from "@heroui/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { Dropdown } from "@heroui/react";
import { FileUser, Users } from "lucide-react";
import LogoutAlertDialog from "./LogoutAlertDialog";

interface DashboardNavbarProps {
  user: User;
}

export default function DashboardNavbar({ user }: DashboardNavbarProps) {
  const router = useRouter();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <>
      <nav className="w-full border-b border-slate-200 bg-white/95 sm:bg-white/80 sm:backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center transition-colors">
        <Button
          className="flex items-center gap-2 cursor-pointer bg-transparent"
          onClick={() => router.push("/jobs")}
        >
          <span className="text-xl font-extrabold bg-linear-to-r from-blue-600 via-indigo-600 to-emerald-400 bg-clip-text text-transparent tracking-wider uppercase">
            CareerForge
          </span>
        </Button>

        <div className="flex items-center gap-4">
          <Button
            onPress={() => router.push("/recruiter")}
            className="hidden sm:flex bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold border border-indigo-200 transition-all duration-300 cursor-pointer"
            size="sm"
          >
            <Users className="w-4 h-4" /> สำหรับผู้ว่าจ้าง
          </Button>
          <Button
            onPress={() => router.push("/resume-preview")}
            className="hidden sm:flex bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold border border-blue-200 transition-all duration-300 cursor-pointer"
            size="sm"
          >
            <FileUser className="w-4 h-4" /> เรซูเม่ของฉัน
          </Button>
          <Dropdown>
            <Dropdown.Trigger>
              <div className="flex items-center gap-3 bg-slate-100/50 border-2 border-slate-200 rounded-full py-1.5 px-3 hover:bg-blue-100 cursor-pointer transition-colors duration-300">
                <img
                  src={user.user_metadata.avatar_url}
                  alt="User avatar"
                  className="w-8 h-8 rounded-full object-cover border border-slate-300"
                  referrerPolicy="no-referrer"
                />
                <div className="hidden sm:flex flex-col">
                  <span className="text-slate-800 text-sm font-bold leading-tight truncate max-w-37.5">
                    {user.user_metadata?.full_name || "User"}
                  </span>
                  <span className="text-slate-500 text-xs leading-tight">
                    Candidate
                  </span>
                </div>
              </div>
            </Dropdown.Trigger>
            <Dropdown.Popover>
              <Dropdown.Menu>
                <Dropdown.Section className="sm:hidden border-b border-slate-200 pb-2 mb-2">
                  <Header>ทางลัด</Header>
                  <Dropdown.Item
                    key="employer_portal"
                    className="cursor-pointer hover:bg-indigo-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/recruiter")}
                  >
                    สำหรับผู้ว่าจ้าง
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="my_resume"
                    className="cursor-pointer hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/resume-preview")}
                  >
                    เรซูเม่ของฉัน
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>การตั้งค่าบัญชี</Header>
                  <Dropdown.Item
                    key="history"
                    className="cursor-pointer hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/history")}
                  >
                    ประวัติการสัมภาษณ์
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="profile"
                    className="cursor-pointer hover:bg-blue-600 hover:text-white transition-all duration-300"
                    onPress={() => router.push("/settings/profile")}
                  >
                    แก้ไขข้อมูลส่วนตัว
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>ออกจากระบบ</Header>
                  <Dropdown.Item
                    key="logout"
                    className="text-rose-500 hover:text-white hover:bg-rose-500 transition-all duration-300 ease-in-out cursor-pointer"
                    onPress={() => setIsLogoutOpen(true)}
                  >
                    ออกจากระบบ
                  </Dropdown.Item>
                </Dropdown.Section>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </nav>
      <LogoutAlertDialog isOpen={isLogoutOpen} onOpenChange={setIsLogoutOpen} />
    </>
  );
}

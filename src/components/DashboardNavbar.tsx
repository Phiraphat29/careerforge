"use client";

import { Button, Header } from "@heroui/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { Dropdown } from "@heroui/react";
import { FileUser, Users, Moon, Sun, Monitor, Check } from "lucide-react";
import LogoutAlertDialog from "./LogoutAlertDialog";
import { useTheme } from "next-themes";
import { useEffect } from "react";

interface DashboardNavbarProps {
  user: User;
}

export default function DashboardNavbar({ user }: DashboardNavbarProps) {
  const router = useRouter();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <nav className="w-full border-b border-slate-200 bg-white/95 dark:bg-slate-800/95 sm:bg-white/80 sm:backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center transition-colors">
        <Button
          className="flex items-center gap-2 cursor-pointer bg-transparent"
          onClick={() => router.push("/jobs")}
        >
          <span className="text-xl font-extrabold bg-linear-to-r from-primary-600 via-secondary-600 to-success-400 bg-clip-text text-transparent tracking-wider uppercase">
            CareerForge
          </span>
        </Button>

        <div className="flex items-center gap-4">
          <Button
            onPress={() => router.push("/recruiter")}
            className="hidden sm:flex bg-secondary-50 hover:bg-secondary-100 dark:bg-secondary-800 dark:hover:bg-secondary-700 dark:text-secondary-50 text-secondary-700 font-semibold border border-secondary-200 dark:border-secondary-800 transition-all duration-300 cursor-pointer"
            size="sm"
          >
            <Users className="w-4 h-4" /> สำหรับผู้ว่าจ้าง
          </Button>
          <Button
            onPress={() => router.push("/resume-preview")}
            className="hidden sm:flex bg-primary-50 hover:bg-primary-100 text-primary-700 font-semibold border border-primary-200 transition-all duration-300 cursor-pointer"
            size="sm"
          >
            <FileUser className="w-4 h-4" /> เรซูเม่ของฉัน
          </Button>
          <Dropdown>
            <Dropdown.Trigger>
              <div className="flex items-center gap-3 bg-slate-100/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-full py-1.5 px-3 hover:bg-primary-100 dark:hover:bg-primary-900 cursor-pointer transition-colors duration-300">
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
                    className="cursor-pointer hover:bg-secondary-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/recruiter")}
                  >
                    สำหรับผู้ว่าจ้าง
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="my_resume"
                    className="cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/resume-preview")}
                  >
                    เรซูเม่ของฉัน
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>การตั้งค่าบัญชี</Header>
                  <Dropdown.Item
                    key="history"
                    className="cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/history")}
                  >
                    ประวัติการสัมภาษณ์
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="profile"
                    className="cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300"
                    onPress={() => router.push("/settings/profile")}
                  >
                    แก้ไขข้อมูลส่วนตัว
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>ลักษณะที่ปรากฏ (Theme)</Header>
                  <Dropdown.Item
                    key="light"
                    className="cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300"
                    onPress={() => setTheme("light")}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Sun className="w-4 h-4 text-warning-500" /> โหมดสว่าง
                      </div>
                      {mounted && theme === "light" && (
                        <Check className="w-4 h-4 text-primary-600" />
                      )}
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="dark"
                    className="cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300"
                    onPress={() => setTheme("dark")}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Moon className="w-4 h-4 text-secondary-400" /> โหมดมืด
                      </div>
                      {mounted && theme === "dark" && (
                        <Check className="w-4 h-4 text-primary-600" />
                      )}
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="system"
                    className="cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300"
                    onPress={() => setTheme("system")}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-slate-500" /> ตามระบบ
                      </div>
                      {mounted && theme === "system" && (
                        <Check className="w-4 h-4 text-primary-600" />
                      )}
                    </div>
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>ออกจากระบบ</Header>
                  <Dropdown.Item
                    key="logout"
                    className="text-danger-500 hover:text-white hover:bg-danger-500 transition-all duration-300 ease-in-out cursor-pointer"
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

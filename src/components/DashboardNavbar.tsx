"use client";

import { Button, Header, Dropdown } from "@heroui/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { FileUser, Users, Moon, Sun, Monitor, Check } from "lucide-react";
import { useTheme } from "next-themes";
import LogoutAlertDialog from "./LogoutAlertDialog";
import ResetAccountAlertDialog from "./ResetAccountAlertDialog";

interface DashboardNavbarProps {
  user: User;
}

export default function DashboardNavbar({ user }: DashboardNavbarProps) {
  const router = useRouter();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <nav className="w-full border-b border-border bg-surface/95 sm:bg-surface/80 sm:backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center transition-colors">
        <Button
          className="flex items-center gap-2 cursor-pointer bg-transparent"
          onClick={() => router.push("/jobs")}
        >
          <span className="text-xl font-extrabold bg-linear-to-r from-primary to-indigo-600 bg-clip-text text-transparent tracking-wider uppercase">
            CareerForge
          </span>
        </Button>

        <div className="flex items-center gap-4">
          <Button
            onPress={() => router.push("/recruiter")}
            className="hidden sm:flex bg-secondary-subtle hover:opacity-90 text-secondary dark:text-indigo-400 font-semibold border border-secondary/20 transition-all duration-300 cursor-pointer rounded-xl"
            size="sm"
          >
            <Users className="w-4 h-4" /> สำหรับผู้ว่าจ้าง
          </Button>
          <Button
            onPress={() => router.push("/resume-preview")}
            className="hidden sm:flex bg-primary-subtle hover:opacity-90 text-primary dark:text-primary font-semibold border border-primary/20 transition-all duration-300 cursor-pointer rounded-xl"
            size="sm"
          >
            <FileUser className="w-4 h-4" /> เรซูเม่ของฉัน
          </Button>
          <Dropdown>
            <Dropdown.Trigger>
              <div className="flex items-center gap-3 bg-surface-raised border border-border rounded-full py-1.5 px-3 hover:bg-primary-subtle cursor-pointer transition-colors duration-300">
                <img
                  src={user.user_metadata.avatar_url}
                  alt="User avatar"
                  className="w-8 h-8 rounded-full object-cover border border-border"
                  referrerPolicy="no-referrer"
                />
                <div className="hidden sm:flex flex-col">
                  <span className="text-foreground text-sm font-bold leading-tight truncate max-w-37.5">
                    {user.user_metadata?.full_name || "User"}
                  </span>
                  <span className="text-muted text-xs leading-tight">
                    Candidate
                  </span>
                </div>
              </div>
            </Dropdown.Trigger>
            <Dropdown.Popover>
              <Dropdown.Menu className="bg-surface border border-border text-foreground">
                <Dropdown.Section className="sm:hidden border-b border-border pb-2 mb-2">
                  <Header>ทางลัด</Header>
                  <Dropdown.Item
                    key="employer_portal"
                    className="cursor-pointer hover:bg-secondary hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/recruiter")}
                  >
                    สำหรับผู้ว่าจ้าง
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="my_resume"
                    className="cursor-pointer hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/resume-preview")}
                  >
                    เรซูเม่ของฉัน
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>การตั้งค่าบัญชี</Header>
                  <Dropdown.Item
                    key="history"
                    className="cursor-pointer hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2"
                    onPress={() => router.push("/history")}
                  >
                    ประวัติการสัมภาษณ์
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="profile"
                    className="cursor-pointer hover:bg-primary hover:text-white transition-all duration-300"
                    onPress={() => router.push("/settings/profile")}
                  >
                    แก้ไขข้อมูลส่วนตัว
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>ลักษณะที่ปรากฏ (Theme)</Header>
                  <Dropdown.Item
                    key="light"
                    className="cursor-pointer hover:bg-primary hover:text-white transition-all duration-300"
                    onPress={() => setTheme("light")}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Sun className="w-4 h-4 text-warning" /> โหมดสว่าง
                      </div>
                      {mounted && theme === "light" && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="dark"
                    className="cursor-pointer hover:bg-primary hover:text-white transition-all duration-300"
                    onPress={() => setTheme("dark")}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Moon className="w-4 h-4 text-secondary" /> โหมดมืด
                      </div>
                      {mounted && theme === "dark" && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="system"
                    className="cursor-pointer hover:bg-primary hover:text-white transition-all duration-300"
                    onPress={() => setTheme("system")}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-muted" /> ตามระบบ
                      </div>
                      {mounted && theme === "system" && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </div>
                  </Dropdown.Item>
                </Dropdown.Section>

                <Dropdown.Section>
                  <Header>การจัดการบัญชี</Header>
                  <Dropdown.Item
                    key="reset_account"
                    className="text-danger hover:text-white hover:bg-danger transition-all duration-300 ease-in-out cursor-pointer"
                    onPress={() => setIsResetOpen(true)}
                  >
                    รีเซ็ตข้อมูลบัญชี
                  </Dropdown.Item>
                  <Dropdown.Item
                    key="logout"
                    className="text-danger hover:text-white hover:bg-danger transition-all duration-300 ease-in-out cursor-pointer"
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
      <ResetAccountAlertDialog
        isOpen={isResetOpen}
        onOpenChange={setIsResetOpen}
        userId={user.id}
      />
      <LogoutAlertDialog isOpen={isLogoutOpen} onOpenChange={setIsLogoutOpen} />
    </>
  );
}

"use client";

import { useFormContext } from "react-hook-form";
import {
  User,
  Mail,
  Phone,
  Globe,
  Lock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function StepOne() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Step Header */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <span>ข้อมูลส่วนตัวและการติดต่อ</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          กรอกข้อมูลส่วนบุคคลและช่องทางติดต่อเพื่อระบุในส่วนหัวของเรซูเม่
        </p>
      </div>

      <div className="space-y-4.5">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            ชื่อ - นามสกุล <span className="text-danger-500">*</span>
          </label>
          <div className="relative rounded-xl shadow-2xs">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="e.g. Somchai Prasert"
              {...register("full_name")}
              className={`w-full pl-10 pr-3.5 py-2.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-xl border transition-all duration-200 outline-none ${
                errors.full_name
                  ? "border-danger-400 focus:border-danger-500 focus:ring-3 focus:ring-danger-500/15"
                  : "border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15"
              }`}
            />
          </div>
          {errors.full_name && (
            <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1.5 font-medium animate-fade-in">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.full_name.message as string}</span>
            </p>
          )}
        </div>

        {/* Email (Readonly Google Account) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-0 mb-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              อีเมล <span className="text-danger-500">*</span>
            </label>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-success-600 bg-success-50 px-2 py-0.5 rounded-full border border-success-200/60 w-fit">
              <CheckCircle2 className="w-2.5 h-2.5" />
              Verified with Google
            </span>
          </div>
          <div className="relative rounded-xl">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              {...register("email")}
              readOnly
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50/90 text-sm text-slate-600 rounded-xl border border-slate-200 cursor-not-allowed select-none outline-none"
            />
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>
          {errors.email && (
            <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1.5 font-medium animate-fade-in">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email.message as string}</span>
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            เบอร์โทรติดต่อ <span className="text-danger-500">*</span>
          </label>
          <div className="relative rounded-xl shadow-2xs">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="e.g. 081-234-5678"
              {...register("phone")}
              className={`w-full pl-10 pr-3.5 py-2.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-xl border transition-all duration-200 outline-none ${
                errors.phone
                  ? "border-danger-400 focus:border-danger-500 focus:ring-3 focus:ring-danger-500/15"
                  : "border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15"
              }`}
            />
          </div>
          {errors.phone && (
            <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1.5 font-medium animate-fade-in">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone.message as string}</span>
            </p>
          )}
        </div>

        {/* Social & Portfolio Links Group */}
        <div className="pt-3 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
            <span className="text-xs font-bold text-slate-800">
              ลิงก์ผลงานและโปรไฟล์ออนไลน์
            </span>
            <span className="text-[11px] text-slate-400">
              ไม่บังคับ (Optional)
            </span>
          </div>

          <div className="space-y-3">
            {/* GitHub URL */}
            <div>
              <div className="relative rounded-xl shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <input
                  type="url"
                  placeholder="https://github.com/your_username"
                  {...register("github_url")}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15 transition-all duration-200 outline-none"
                />
              </div>
              {errors.github_url && (
                <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1 font-medium animate-fade-in">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.github_url.message as string}</span>
                </p>
              )}
            </div>

            {/* LinkedIn URL */}
            <div>
              <div className="relative rounded-xl shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <input
                  type="url"
                  placeholder="https://www.linkedin.com/in/your_username"
                  {...register("linkedin_url")}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15 transition-all duration-200 outline-none"
                />
              </div>
              {errors.linkedin_url && (
                <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1 font-medium animate-fade-in">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.linkedin_url.message as string}</span>
                </p>
              )}
            </div>

            {/* Portfolio URL */}
            <div>
              <div className="relative rounded-xl shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Globe className="w-4 h-4" />
                </div>
                <input
                  type="url"
                  placeholder="https://your_portfolio.com"
                  {...register("portfolio_url")}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white text-sm text-slate-900 placeholder:text-slate-400 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-primary-500 focus:ring-3 focus:ring-primary-500/15 transition-all duration-200 outline-none"
                />
              </div>
              {errors.portfolio_url && (
                <p className="flex items-center gap-1.5 text-danger-500 text-xs mt-1 font-medium animate-fade-in">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.portfolio_url.message as string}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

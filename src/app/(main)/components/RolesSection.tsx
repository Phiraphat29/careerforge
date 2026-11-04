"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ROLE_CATEGORIES, MASTER_JOBS } from "../data/masterJobs";

export default function RolesSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAllRoles, setShowAllRoles] = useState(false);

  const filteredJobs =
    selectedCategory === "all"
      ? MASTER_JOBS
      : MASTER_JOBS.filter((job) => job.category === selectedCategory);

  const displayedJobs =
    selectedCategory === "all" && !showAllRoles
      ? filteredJobs.slice(0, 9)
      : filteredJobs;

  return (
    <section
      id="roles"
      className="w-full py-16 lg:py-24 bg-white scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary bg-primary-subtle px-3 py-1 rounded-full border border-primary/20 mb-3">
            30 Standard Occupations
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-slate-900 tracking-tight mb-3">
            ครอบคลุม 30 สายงานไอที ดิจิทัล และธุรกิจ
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            แต่ละตำแหน่งมาพร้อมคลังทักษะ (Required Skills) และบริบทสายงานเฉพาะตัว
            เพื่อให้คำถามสัมภาษณ์ตรงกับสิ่งที่บริษัทชั้นนำมองหาจริง
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {ROLE_CATEGORIES.map((category) => {
            const CategoryIcon = category.icon;
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setShowAllRoles(false);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer border ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-xs"
                    : "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <CategoryIcon className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedJobs.map((job) => (
            <div
              key={job.title}
              className="group bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-primary/40 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                  {job.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Show All / Collapse Toggle when 'all' is selected */}
        {selectedCategory === "all" && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllRoles((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>
                {showAllRoles
                  ? "ย่อรายการสายงาน"
                  : `ดูครบทั้งหมด ${MASTER_JOBS.length} สายงาน`}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showAllRoles ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}


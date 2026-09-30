"use client";

import { Select, ListBox } from "@heroui/react";
import { Search } from "lucide-react";

interface HistoryFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  difficultyFilter: string;
  setDifficultyFilter: (filter: string) => void;
  scoreFilter: string;
  setScoreFilter: (filter: string) => void;
}

export default function HistoryFilter({
  searchQuery,
  setSearchQuery,
  difficultyFilter,
  setDifficultyFilter,
  scoreFilter,
  setScoreFilter,
}: HistoryFilterProps) {
  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200/80 mb-6 flex flex-col md:flex-row gap-4 items-center">
      <div className="w-full md:flex-1 relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="ค้นหาตำแหน่งงาน..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
        />
      </div>
      <div className="w-full md:w-56 relative">
        <Select
          aria-label="ระดับความยาก"
          selectedKey={difficultyFilter}
          onSelectionChange={(k) => setDifficultyFilter(k as string)}
        >
          <Select.Trigger className="w-full h-11 bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-4 flex justify-between items-center text-sm shadow-sm transition-all outline-none focus:ring-2 focus:ring-primary-500">
            <Select.Value />
            <Select.Indicator>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-slate-400"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Select.Indicator>
          </Select.Trigger>
          <Select.Popover className="bg-white border border-slate-200 rounded-xl shadow-lg p-1 min-w-(--trigger-width)">
            <ListBox className="outline-none flex flex-col gap-1">
              <ListBox.Item
                id="all"
                textValue="ความยาก: ทั้งหมด"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                ความยาก: ทั้งหมด
              </ListBox.Item>
              <ListBox.Item
                id="basic"
                textValue="Basic"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                Basic
              </ListBox.Item>
              <ListBox.Item
                id="intermediate"
                textValue="Intermediate"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                Intermediate
              </ListBox.Item>
              <ListBox.Item
                id="advanced"
                textValue="Advanced"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                Advanced
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
      <div className="w-full md:w-56 relative">
        <Select
          aria-label="ระดับคะแนน"
          selectedKey={scoreFilter}
          onSelectionChange={(k) => setScoreFilter(k as string)}
        >
          <Select.Trigger className="w-full h-11 bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-4 flex justify-between items-center text-sm shadow-sm transition-all outline-none focus:ring-2 focus:ring-primary-500">
            <Select.Value />
            <Select.Indicator>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-slate-400"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Select.Indicator>
          </Select.Trigger>
          <Select.Popover className="bg-white border border-slate-200 rounded-xl shadow-lg p-1 min-w-(--trigger-width)">
            <ListBox className="outline-none flex flex-col gap-1">
              <ListBox.Item
                id="all"
                textValue="คะแนน: ทั้งหมด"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                คะแนน: ทั้งหมด
              </ListBox.Item>
              <ListBox.Item
                id="high"
                textValue="High (>=80)"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                High (&gt;=80)
              </ListBox.Item>
              <ListBox.Item
                id="medium"
                textValue="Medium (50-79)"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                Medium (50-79)
              </ListBox.Item>
              <ListBox.Item
                id="low"
                textValue="Low (<50)"
                className="px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 outline-none data-[selected=true]:bg-primary-50 dark:data-[selected=true]:bg-primary-900/40 data-[selected=true]:text-primary-600 dark:data-[selected=true]:text-primary-400 data-[selected=true]:font-medium"
              >
                Low (&lt;50)
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
    </div>
  );
}

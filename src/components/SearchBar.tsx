"use client";

import React from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CATEGORIES = [
  { id: "all", label: "전체" },
  { id: "academic", label: "학사" },
  { id: "scholarship", label: "장학" },
  { id: "employment", label: "취업/채용" },
  { id: "general", label: "일반/기타" },
];

export default function SearchBar({
  searchQuery,
  onSearchQueryChange,
  selectedCategory,
  onSelectCategory,
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-4 p-4 bg-[#181b28] border border-[#1e293b] rounded-[6px] mb-6">
      {/* 검색 입력 */}
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-4 h-4 text-slate-400 stroke-[1.5]" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          placeholder="공지사항 제목 또는 작성부서로 검색해보세요..."
          className="w-full pl-9 pr-4 py-2 text-[14px] bg-[#0f172a] border border-[#334155] text-[#f1f5f9] rounded-[4px] focus:outline-none focus:border-[#2563eb] transition-all placeholder:text-slate-500"
        />
      </div>

      {/* 카테고리 필터 탭 */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-[4px] border transition-all ${
                isSelected
                  ? "bg-[#2563eb] border-[#2563eb] text-white"
                  : "bg-transparent border-[#334155] text-slate-400 hover:border-slate-400 hover:text-slate-300"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

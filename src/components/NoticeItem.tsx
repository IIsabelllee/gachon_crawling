"use client";

import React from "react";
import { Notice } from "@/types";
import { ExternalLink, Check, Eye, FileSpreadsheet } from "lucide-react";

interface NoticeItemProps {
  notice: Notice;
  isRead: boolean;
  onToggleRead: (id: string) => void;
}

export default function NoticeItem({ notice, isRead, onToggleRead }: NoticeItemProps) {
  // 제목에서 [카테고리] 추출
  const parseTitle = (fullTitle: string) => {
    const match = fullTitle.match(/^(\[[^\]]+\])\s*(.*)$/);
    if (match) {
      return { category: match[1], cleanTitle: match[2] };
    }
    return { category: null, cleanTitle: fullTitle };
  };

  const { category, cleanTitle } = parseTitle(notice.title);

  // 카테고리 태그 색상 결정
  const getCategoryStyle = (cat: string) => {
    const lower = cat.toLowerCase();
    if (lower.includes("장학")) {
      return "bg-emerald-950/60 text-emerald-400 border-emerald-800/60";
    }
    if (lower.includes("학사") || lower.includes("공지_학사")) {
      return "bg-amber-950/60 text-amber-400 border-amber-800/60";
    }
    if (lower.includes("취업") || lower.includes("일자리")) {
      return "bg-blue-950/60 text-blue-400 border-blue-800/60";
    }
    if (lower.includes("학생") || lower.includes("소식")) {
      return "bg-cyan-950/60 text-cyan-400 border-cyan-800/60";
    }
    return "bg-slate-800/60 text-slate-400 border-slate-700/60";
  };

  const isPinned = notice.num === "공지";

  return (
    <div
      className={`group relative flex flex-col md:flex-row md:items-center justify-between p-4 gap-3 border transition-all duration-200 rounded-[6px] ${
        isPinned
          ? isRead
            ? "bg-[#161822]/40 border-slate-800/60"
            : "bg-[#181d2e] border-blue-900/40 hover:border-blue-800/60"
          : isRead
          ? "bg-[#12141c]/50 border-slate-800/40 opacity-70"
          : "bg-[#12141c] border-[#1e293b] hover:border-slate-700"
      }`}
    >
      <div className="flex items-start gap-3 flex-1 min-w-0">
        {/* 읽음 완료 토글 버튼 */}
        <button
          onClick={() => onToggleRead(notice.id)}
          className={`mt-1 flex items-center justify-center w-5 h-5 rounded border transition-all shrink-0 ${
            isRead
              ? "bg-[#2563eb] border-[#2563eb] text-white"
              : "border-slate-600 hover:border-slate-400 text-transparent hover:text-slate-500"
          }`}
          title={isRead ? "안읽음으로 표시" : "읽음으로 표시"}
          aria-label={isRead ? "안읽음으로 표시" : "읽음으로 표시"}
        >
          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            {/* 고정공지 뱃지 */}
            {isPinned && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded bg-amber-500 text-slate-950 shrink-0">
                중요
              </span>
            )}
            
            {/* 카테고리 태그 */}
            {category && (
              <span className={`px-2 py-0.5 text-xs font-semibold rounded border shrink-0 ${getCategoryStyle(category)}`}>
                {category}
              </span>
            )}
          </div>

          {/* 제목 링크 */}
          <a
            href={notice.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (!isRead) onToggleRead(notice.id);
            }}
            className={`block text-[15px] leading-snug tracking-tight transition-colors break-words ${
              isRead
                ? "text-slate-500 line-through decoration-slate-600 font-normal"
                : "text-slate-100 hover:text-blue-400 font-semibold"
            }`}
          >
            {cleanTitle}
          </a>

          {/* 부가 정보 영역 */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-slate-400 font-medium">
            <span>{notice.author}</span>
            <span className="text-slate-600">•</span>
            <span>{notice.date}</span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
              {notice.views}
            </span>
            {notice.files > 0 && (
              <>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-slate-300" title={`첨부파일: ${notice.files}개`}>
                  <FileSpreadsheet className="w-3.5 h-3.5 stroke-[1.5] text-blue-400" />
                  {notice.files}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 새창 이동 단축 버튼 */}
      <div className="flex items-center justify-end shrink-0 pl-8 md:pl-0">
        <a
          href={notice.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            if (!isRead) onToggleRead(notice.id);
          }}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-[#334155] rounded hover:border-[#2563eb] hover:text-[#2563eb] text-slate-300 transition-colors"
        >
          원문 보기
          <ExternalLink className="w-3 h-3 stroke-[1.5]" />
        </a>
      </div>
    </div>
  );
}

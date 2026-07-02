"use client";

import React, { useState, useEffect } from "react";
import { Notice } from "@/types";
import NoticeItem from "./NoticeItem";
import SearchBar from "./SearchBar";
import { RefreshCw, CheckSquare, BellOff, Loader2 } from "lucide-react";

const STORAGE_KEY = "gachon_read_notices";

export default function NoticeList() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // 읽은 공지사항 ID 상태
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  // 새 공지만 보기 필터 상태
  const [unreadOnly, setUnreadOnly] = useState<boolean>(false);
  
  // 검색 및 카테고리 상태
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // 데이터 로드 함수
  const loadNotices = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/notices");
      if (!res.ok) {
        throw new Error("서버로부터 공지사항을 불러오는 데 실패했습니다.");
      }
      const data = await res.json();
      if (Array.isArray(data)) {
        setNotices(data);
      } else {
        throw new Error("올바르지 않은 데이터 형식입니다.");
      }
    } catch (err: any) {
      setError(err.message || "공지사항 목록을 가져오는 중에 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // 컴포넌트 마운트 시 데이터 및 로컬스토리지 복원
  useEffect(() => {
    loadNotices();
    
    // 로컬스토리지에서 읽음 기록 불러오기
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const ids = JSON.parse(stored);
        if (Array.isArray(ids)) {
          setReadIds(new Set(ids));
        }
      }
    } catch (e) {
      console.error("localStorage 복원 실패:", e);
    }

    // 로컬스토리지에서 새 공지만 보기 복원
    try {
      const storedUnreadOnly = localStorage.getItem("gachon_unread_only");
      if (storedUnreadOnly) {
        setUnreadOnly(JSON.parse(storedUnreadOnly));
      }
    } catch (e) {
      console.error("localStorage unreadOnly 복원 실패:", e);
    }
  }, []);

  // 로컬스토리지 저장 동기화 (readIds 변경 시)
  const saveReadIds = (newIds: Set<string>) => {
    setReadIds(newIds);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(newIds)));
    } catch (e) {
      console.error("localStorage 저장 실패:", e);
    }
  };

  // 개별 읽음 상태 토글
  const handleToggleRead = (id: string) => {
    const nextIds = new Set(readIds);
    if (nextIds.has(id)) {
      nextIds.delete(id);
    } else {
      nextIds.add(id);
    }
    saveReadIds(nextIds);
  };

  // 모두 읽음 처리
  const handleMarkAllAsRead = () => {
    const nextIds = new Set(readIds);
    notices.forEach((notice) => {
      nextIds.add(notice.id);
    });
    saveReadIds(nextIds);
  };

  // 모두 안읽음 처리
  const handleResetReadState = () => {
    saveReadIds(new Set());
  };

  // 새로운 공지 수 계산 (고유 ID 기준)
  const unreadCount = notices.filter((n) => !readIds.has(n.id)).length;

  // 브라우저 탭 타이틀 동기화
  useEffect(() => {
    if (unreadCount > 0) {
      document.title = `(${unreadCount}) 가천대 공지 알리미`;
    } else {
      document.title = "가천대 공지 알리미";
    }
  }, [unreadCount]);

  // 카테고리 필터링 헬퍼
  const filterCategory = (notice: Notice, category: string): boolean => {
    if (category === "all") return true;
    const title = notice.title.toLowerCase();
    
    if (category === "academic") {
      return title.includes("학사") || title.includes("등록금") || title.includes("수강") || title.includes("휴학") || title.includes("성적");
    }
    if (category === "scholarship") {
      return title.includes("장학");
    }
    if (category === "employment") {
      return title.includes("취업") || title.includes("채용") || title.includes("일자리") || title.includes("실습") || title.includes("드림링크");
    }
    if (category === "general") {
      const isAcademic = title.includes("학사") || title.includes("등록금") || title.includes("수강") || title.includes("휴학") || title.includes("성적");
      const isScholarship = title.includes("장학");
      const isEmployment = title.includes("취업") || title.includes("채용") || title.includes("일자리") || title.includes("실습") || title.includes("드림링크");
      return !isAcademic && !isScholarship && !isEmployment;
    }
    return true;
  };

  // 필터링 및 검색 가공 데이터
  const filteredNotices = notices.filter((notice) => {
    // 1. 읽음 여부 필터
    if (unreadOnly && readIds.has(notice.id)) {
      return false;
    }
    // 2. 카테고리 필터
    if (!filterCategory(notice, selectedCategory)) {
      return false;
    }
    // 3. 검색 쿼리 필터 (제목 또는 작성자 검색)
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const matchTitle = notice.title.toLowerCase().includes(query);
      const matchAuthor = notice.author.toLowerCase().includes(query);
      return matchTitle || matchAuthor;
    }
    return true;
  });

  return (
    <div className="w-full">
      {/* 검색 및 카테고리 필터 바 */}
      <SearchBar
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* 조작 및 상태 표시줄 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-[#1e293b]">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-300">
            총 {filteredNotices.length}개 공지
          </span>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-bold bg-[#2563eb] text-white rounded-full">
              새로운 소식 {unreadCount}개
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* 새 공지만 보기 토글 */}
          <button
            onClick={() => {
              const val = !unreadOnly;
              setUnreadOnly(val);
              try {
                localStorage.setItem("gachon_unread_only", JSON.stringify(val));
              } catch (e) {}
            }}
            className={`px-3 py-1.5 text-xs font-medium border rounded transition-all ${
              unreadOnly
                ? "bg-[#2563eb]/20 border-[#2563eb] text-[#2563eb] font-semibold"
                : "border-[#334155] text-slate-400 hover:border-slate-400 hover:text-slate-300"
            }`}
          >
            새 공지만 보기
          </button>

          {/* 모두 읽음 처리 */}
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#334155] text-slate-300 hover:border-slate-400 hover:text-slate-200 rounded transition-colors"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              모두 읽음 처리
            </button>
          )}

          {/* 초기화 (다시 안읽음으로) */}
          {readIds.size > 0 && (
            <button
              onClick={handleResetReadState}
              className="px-3 py-1.5 text-xs font-medium border border-red-950/40 text-red-400 hover:bg-red-950/30 rounded transition-colors"
            >
              읽음 기록 초기화
            </button>
          )}

          {/* 새로고침 */}
          <button
            onClick={loadNotices}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#2563eb] hover:bg-[#1e40af] text-white rounded transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            새로고침
          </button>
        </div>
      </div>

      {/* 로딩/에러/리스트 렌더링 영역 */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <Loader2 className="w-8 h-8 text-[#2563eb] animate-spin" />
          <p className="text-sm text-slate-400 font-medium">가천대학교 공지사항을 불러오는 중...</p>
        </div>
      ) : error ? (
        <div className="p-5 border border-red-900/30 bg-red-950/20 rounded-[6px] text-center my-6">
          <p className="text-red-400 text-sm font-semibold">{error}</p>
          <button
            onClick={loadNotices}
            className="mt-3 px-4 py-1.5 text-xs bg-red-900/40 hover:bg-red-900/60 text-red-200 border border-red-800 rounded transition-all"
          >
            다시 시도하기
          </button>
        </div>
      ) : filteredNotices.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-slate-800 rounded-[6px] text-center my-4">
          <BellOff className="w-10 h-10 text-slate-600 mb-3" />
          <p className="text-slate-400 text-[14px] font-semibold">표시할 공지사항이 없습니다.</p>
          <p className="text-slate-500 text-xs mt-1">
            {unreadOnly ? "읽지 않은 새 공지가 없거나," : ""} 검색/필터 조건을 변경해보세요.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2 animate-[fadeIn_0.2s_ease-out]">
          {filteredNotices.map((notice) => (
            <NoticeItem
              key={notice.id}
              notice={notice}
              isRead={readIds.has(notice.id)}
              onToggleRead={handleToggleRead}
            />
          ))}
        </div>
      )}
    </div>
  );
}

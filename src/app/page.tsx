import React from "react";
import NoticeList from "@/components/NoticeList";
import { GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0b0d] text-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* 헤더 영역 (좌측 정렬 기본) */}
        <header className="flex items-center gap-3 border-b border-[#1e293b] pb-6">
          <div className="p-2.5 bg-blue-950/40 border border-blue-800/50 rounded-lg text-blue-400 shrink-0">
            <GraduationCap className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-50">
              가천대 공지 알리미
            </h1>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              가천대학교 전체공지에서 확인하지 않은 소식만 간편하게 필터링하여 모아봅니다.
            </p>
          </div>
        </header>

        {/* 공지 대시보드 리스트 */}
        <section>
          <NoticeList />
        </section>

        {/* 푸터 영역 */}
        <footer className="pt-8 border-t border-[#1e293b]/60 flex flex-col md:flex-row md:items-center justify-between text-xs text-slate-500 font-medium gap-3">
          <p>© {new Date().getFullYear()} Gachon Notice Alarm. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.gachon.ac.kr/kor/7986/subview.do"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              가천대 전체공지 원본 사이트
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}

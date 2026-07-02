import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import NoticeItem from "@/components/NoticeItem";
import NoticeList from "@/components/NoticeList";
import { Notice } from "@/types";

const mockNotice: Notice = {
  id: "121812",
  num: "16588",
  title: "[취업소식] (주)씨앤씨인터내셔널 채용",
  author: "대학일자리플러스센터",
  date: "2026.07.02",
  views: 9,
  files: 2,
  link: "https://www.gachon.ac.kr/kor/7986/subview.do?enc=...",
};

describe("NoticeItem Component", () => {
  it("공지사항의 카테고리, 제목, 부서 등을 올바르게 렌더링한다", () => {
    const onToggleRead = vi.fn();
    render(<NoticeItem notice={mockNotice} isRead={false} onToggleRead={onToggleRead} />);

    // 카테고리 렌더링 체크
    expect(screen.getByText("[취업소식]")).toBeInTheDocument();
    // 제목 렌더링 체크
    expect(screen.getByText("(주)씨앤씨인터내셔널 채용")).toBeInTheDocument();
    // 작성부서 렌더링 체크
    expect(screen.getByText("대학일자리플러스센터")).toBeInTheDocument();
  });

  it("체크박스/아이콘 버튼 클릭 시 onToggleRead 콜백을 호출한다", () => {
    const onToggleRead = vi.fn();
    render(<NoticeItem notice={mockNotice} isRead={false} onToggleRead={onToggleRead} />);

    const button = screen.getByRole("button", { name: /읽음으로 표시/i });
    fireEvent.click(button);

    expect(onToggleRead).toHaveBeenCalledWith("121812");
  });
});

describe("NoticeList Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    // API mock 설정
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([mockNotice]),
    });
  });

  it("API로부터 데이터를 성공적으로 Fetch하여 공지 목록을 화면에 렌더링한다", async () => {
    render(<NoticeList />);

    // 로딩 메시지 표출 확인
    expect(screen.getByText(/공지사항을 불러오는 중/i)).toBeInTheDocument();

    // 비동기 fetch 후 공지 제목이 나타날 때까지 대기 및 확인
    const titleNode = await screen.findByText("(주)씨앤씨인터내셔널 채용");
    expect(titleNode).toBeInTheDocument();
  });
});

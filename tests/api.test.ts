import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET } from "@/app/api/notices/route";
import { fetchGachonNotices } from "@/lib/crawler";

vi.mock("@/lib/crawler");

describe("API Notices Route Handler", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("성공적으로 공지사항 데이터를 JSON 형태로 반환한다", async () => {
    const mockNotices = [
      {
        id: "121812",
        num: "16588",
        title: "[취업소식] 채용공고",
        author: "취업지원팀",
        date: "2026.07.02",
        views: 15,
        files: 1,
        link: "https://www.gachon.ac.kr/kor/7986/subview.do?enc=...",
      },
    ];

    vi.mocked(fetchGachonNotices).mockResolvedValueOnce(mockNotices);

    const response = await GET();
    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data).toEqual(mockNotices);
  });

  it("크롤링 내부 로직에서 예외 발생 시 500 에러 응답을 올바르게 반환한다", async () => {
    vi.mocked(fetchGachonNotices).mockRejectedValueOnce(new Error("Database/Crawling error"));

    const response = await GET();
    expect(response.status).toBe(500);

    const data = await response.json();
    expect(data).toHaveProperty("error");
    expect(data.error).toBe("공지사항 데이터를 가져오는 데 실패했습니다.");
  });
});

import axios from "axios";
import * as cheerio from "cheerio";
import { Notice } from "@/types";

/**
 * 가천대학교 공지사항 게시판을 크롤링하여 공지사항 목록을 반환합니다.
 */
export async function fetchGachonNotices(): Promise<Notice[]> {
  const url = process.env.GACHON_NOTICE_URL || "https://www.gachon.ac.kr/kor/7986/subview.do";

  try {
    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
      },
      timeout: 10000, // 10초 타임아웃
    });

    const $ = cheerio.load(response.data);
    const notices: Notice[] = [];

    // 테이블 행 파싱 (tbody 내의 tr.thumb 또는 tr)
    $(".board-table.horizon tbody tr").each((_, element) => {
      const cells = $(element).find("td");
      if (cells.length < 6) return; // 유효한 공지 행이 아닌 경우 스킵

      const num = $(cells[0]).text().trim();
      const subjectCell = $(cells[1]);
      const titleLink = subjectCell.find("a");
      const title = titleLink.text().trim();
      const href = titleLink.attr("href") || "";

      // jf_viewArtcl('kor', '121812') 에서 ID 추출
      const idMatch = href.match(/jf_viewArtcl\s*\(\s*'[^']*'\s*,\s*'([^']*)'\s*\)/);
      const id = idMatch ? idMatch[1] : "";

      if (!id) return; // ID가 없는 행은 스킵

      const author = $(cells[2]).text().trim();
      const date = $(cells[3]).text().trim();
      const views = parseInt($(cells[4]).text().trim(), 10) || 0;
      const files = parseInt($(cells[5]).text().trim(), 10) || 0;

      // 상세조회 페이지 암호화 파라미터 enc 빌드
      const encSource = `fnct1|@30&artclSeq=${id}&artclListPage=1&layout=&isViewMine=false&srchWord=&srchColumn=&`;
      const enc = Buffer.from(encSource).toString("base64");
      const link = `https://www.gachon.ac.kr/kor/7986/subview.do?enc=${encodeURIComponent(enc)}`;

      notices.push({
        id,
        num,
        title,
        author,
        date,
        views,
        files,
        link,
      });
    });

    return notices;
  } catch (error) {
    console.error("Gachon Notice Crawling Error:", error);
    // 에러 발생 시 빈 배열 반환하여 전체 시스템 다운 방지 (Critical 규칙 준수)
    return [];
  }
}

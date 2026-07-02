import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import { fetchGachonNotices } from "@/lib/crawler";

// Axios 모킹
vi.mock("axios");

const mockHtml = `
<table class="board-table horizon">
  <tbody>
    <tr class="thumb">
        <td class="td-num">16588</td>
        <td class="td-subject ">
			<a href="javascript:jf_viewArtcl('kor', '121812');">
				<strong>[취업소식] [취업지원팀] (주)씨앤씨인터내셔널 채용</strong>
            </a>
        </td>
        <td class="td-write">대학일자리플러스센터</td>
        <td class="td-date">2026.07.02</td>
        <td class="td-access">9</td>
		<td class="td-file">2</td>
    </tr>
    <tr class="thumb">
        <td class="td-num">공지</td>
        <td class="td-subject ">
			<a href="javascript:jf_viewArtcl('kor', '121802');">
				<strong>[일반공지] 수강신청 안내</strong>
            </a>
        </td>
        <td class="td-write">학사지원팀</td>
        <td class="td-date">2026.07.02</td>
        <td class="td-access">105</td>
		<td class="td-file">0</td>
    </tr>
  </tbody>
</table>
`;

describe("fetchGachonNotices", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("HTML을 성공적으로 파싱하여 Notice 객체 배열을 반환한다", async () => {
    vi.mocked(axios.get).mockResolvedValueOnce({
      data: mockHtml,
    });

    const notices = await fetchGachonNotices();

    expect(notices).toHaveLength(2);
    expect(notices[0]).toEqual({
      id: "121812",
      num: "16588",
      title: "[취업소식] [취업지원팀] (주)씨앤씨인터내셔널 채용",
      author: "대학일자리플러스센터",
      date: "2026.07.02",
      views: 9,
      files: 2,
      link: expect.stringContaining("https://www.gachon.ac.kr/kor/7986/subview.do?enc="),
    });

    // Pinned notice check
    expect(notices[1].num).toBe("공지");
    expect(notices[1].id).toBe("121802");
  });

  it("네트워크 에러 발생 시 프로그램이 다운되지 않고 빈 배열을 반환한다 (Critical 규칙 준수)", async () => {
    vi.mocked(axios.get).mockRejectedValueOnce(new Error("Network Error"));

    const notices = await fetchGachonNotices();

    expect(notices).toEqual([]);
  });
});

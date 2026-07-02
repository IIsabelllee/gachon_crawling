import { NextResponse } from "next/server";
import { fetchGachonNotices } from "@/lib/crawler";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const notices = await fetchGachonNotices();
    return NextResponse.json(notices);
  } catch (error) {
    console.error("API notices route error:", error);
    // 에러 발생 시 시스템 다운 방지 및 에러 코딩 준수
    return NextResponse.json(
      { error: "공지사항 데이터를 가져오는 데 실패했습니다." },
      { status: 500 }
    );
  }
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "가천대 공지 알리미",
  description: "가천대학교 신규 공지사항 알리미 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

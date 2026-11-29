import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "호스피 데일리",
  description:
    "관광·호스피탈리티의 최신 뉴스와 논문을 매일 모아 주고, 기사별 토론 주제와 질문까지 건네는 관광 뉴스레터.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

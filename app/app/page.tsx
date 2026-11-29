import type { Metadata } from "next";
import Link from "next/link";
import BriefingList from "./BriefingList";

export const metadata: Metadata = { title: "오늘의 브리핑 · 호스피 데일리" };

// 오늘 날짜가 빌드 시점에 굳지 않도록 요청마다 렌더링
export const dynamic = "force-dynamic";

export default function AppPage() {
  const today = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date());

  return (
    <div className="flex flex-1 flex-col bg-bg text-ink">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5 md:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight">
          호스피 데일리
        </Link>
        <span className="text-sm text-muted">{today}</span>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 md:px-8 md:py-16">
        <h1 className="break-keep text-4xl font-bold tracking-tight md:text-5xl">오늘의 브리핑</h1>
        <p className="mt-3 text-sm text-muted">
          지금은 화면 확인용 <strong className="text-ink">샘플 기사</strong>예요. 실제 뉴스 연동은 이후에 붙여요.
        </p>
        <div className="mt-8">
          <BriefingList />
        </div>
      </main>
    </div>
  );
}

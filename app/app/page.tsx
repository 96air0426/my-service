import type { Metadata } from "next";
import Link from "next/link";
import BriefingList from "./BriefingList";
import { getArticles } from "./news";
import { getPapers } from "./papers";

export const metadata: Metadata = { title: "오늘의 브리핑 · 호스피 데일리" };

// 오늘 날짜가 빌드 시점에 굳지 않도록 요청마다 렌더링
export const dynamic = "force-dynamic";

export default async function AppPage() {
  const [{ articles, failed }, papers] = await Promise.all([getArticles(), getPapers()]);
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
          국내외 관광 뉴스를 모아 보여 줘요. 카드를 누르면 원문 기사가 새 탭에서 열려요.
        </p>
        <div className="mt-8">
          {failed ? (
            <div className="rounded-[var(--radius)] border border-line bg-surface p-6">
              <p className="font-bold">지금은 기사를 불러오지 못했어요.</p>
              <p className="mt-2 text-muted">잠시 후 페이지를 새로고침해 주세요. 계속 안 되면 알려 주세요.</p>
            </div>
          ) : (
            <BriefingList articles={articles} papers={papers} />
          )}
        </div>
      </main>
    </div>
  );
}

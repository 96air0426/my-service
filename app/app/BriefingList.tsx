"use client";

import { useState } from "react";
import { CATEGORIES, CHANGES, type Article, type Category, type Change, type Paper } from "./constants";

type CatFilter = "전체" | Category;
type ChangeFilter = "전체" | Change;

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        active
          ? "rounded-[var(--radius)] bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
          : "rounded-[var(--radius)] border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-ink"
      }
    >
      {children}
    </button>
  );
}

function CardLink({ a, large }: { a: Article; large?: boolean }) {
  return (
    <a
      href={a.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-[var(--radius)] border border-line bg-surface p-6 transition-colors hover:border-accent"
    >
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-muted">{a.category}</span>
        <span className="rounded-full border border-line px-3 py-0.5 text-accent">{a.change}</span>
      </div>
      <h2
        className={`mt-3 break-keep font-bold leading-snug group-hover:text-accent ${
          large ? "text-2xl md:text-3xl" : "text-lg"
        }`}
      >
        {a.title}
      </h2>
      {a.summary && (
        <p className="mt-2 line-clamp-3 break-keep text-base leading-relaxed text-muted">{a.summary}</p>
      )}
      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm text-muted">
        <span>
          {a.source} · {a.timeLabel}
        </span>
        <span className="font-semibold text-accent">원문 보기 →</span>
      </div>
    </a>
  );
}

export default function BriefingList({ articles, papers }: { articles: Article[]; papers: Paper[] }) {
  const [cat, setCat] = useState<CatFilter>("전체");
  const [change, setChange] = useState<ChangeFilter>("전체");

  const list = articles.filter(
    (a) => (cat === "전체" || a.category === cat) && (change === "전체" || a.change === change),
  );
  const [top, ...rest] = list;
  const paperList = papers.filter((p) => cat === "전체" || p.category === cat).slice(0, cat === "전체" ? 6 : 4);

  return (
    <>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2" aria-label="분야">
          <span className="mr-1 w-12 text-sm text-muted">분야</span>
          {(["전체", ...CATEGORIES] as CatFilter[]).map((f) => (
            <Pill key={f} active={f === cat} onClick={() => setCat(f)}>
              {f}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" aria-label="업계 변화">
          <span className="mr-1 w-12 text-sm text-muted">변화</span>
          {(["전체", ...CHANGES] as ChangeFilter[]).map((f) => (
            <Pill key={f} active={f === change} onClick={() => setChange(f)}>
              {f}
            </Pill>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">기사 {list.length}건</p>

      {list.length === 0 ? (
        <p className="mt-4 rounded-[var(--radius)] border border-line bg-surface p-6 text-muted">
          이 조건에 맞는 기사가 아직 없어요. 다른 분야나 변화 태그를 눌러 보세요.
        </p>
      ) : (
        <>
          <div className="mt-4">
            <p className="mb-2 text-sm font-medium text-accent">오늘의 헤드라인</p>
            <CardLink a={top} large />
          </div>
          {rest.length > 0 && (
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {rest.map((a) => (
                <li key={a.id}>
                  <CardLink a={a} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-2xl font-bold">최신 논문</h2>
        <p className="mt-2 text-sm text-muted">
          관광·호스피탈리티 분야에서 최근 6개월 안에 발표된 논문이에요. 제목은 한국어로 번역해 보여 주고(자동 번역이라 어색할 수 있어요), 아래에 영어 원제를 함께 적어요. 누르면 논문 페이지가 새 탭에서 열려요.
        </p>
        {paperList.length === 0 ? (
          <p className="mt-4 rounded-[var(--radius)] border border-line bg-surface p-6 text-muted">
            {papers.length === 0
              ? "지금은 논문을 불러오지 못했어요. 잠시 후 새로고침해 주세요."
              : "이 분야의 최신 논문이 아직 없어요."}
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line rounded-[var(--radius)] border border-line bg-surface">
            {paperList.map((p) => (
              <li key={p.id}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-5 transition-colors hover:bg-bg"
                >
                  <div className="flex items-center justify-between gap-3 text-sm text-muted">
                    <span>{p.category}</span>
                    <span className="tabular-nums">{p.date}</span>
                  </div>
                  <h3 className="mt-2 break-keep text-base font-bold leading-snug group-hover:text-accent">
                    {p.titleKo ?? p.title}
                  </h3>
                  {p.titleKo && <p className="mt-1 text-sm text-muted">{p.title}</p>}
                  <p className="mt-1 text-sm text-muted">
                    {p.authors} · {p.journal}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

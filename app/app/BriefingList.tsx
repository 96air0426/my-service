"use client";

import { useState } from "react";
import { ARTICLES, CATEGORIES, type Category } from "./data";

type Filter = "전체" | Category;

export default function BriefingList() {
  const [filter, setFilter] = useState<Filter>("전체");
  const filters: Filter[] = ["전체", ...CATEGORIES];
  const list = filter === "전체" ? ARTICLES : ARTICLES.filter((a) => a.category === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="분야 선택">
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={
                active
                  ? "rounded-[var(--radius)] bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
                  : "rounded-[var(--radius)] border border-line px-4 py-2 text-sm text-muted hover:text-ink"
              }
            >
              {f}
            </button>
          );
        })}
      </div>

      {list.length === 0 ? (
        <p className="mt-8 rounded-[var(--radius)] border border-line bg-surface p-6 text-muted">
          이 분야의 기사는 아직 없어요.
        </p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {list.map((a) => (
            <li key={a.id} className="rounded-[var(--radius)] border border-line bg-surface p-6">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted">{a.category}</span>
                <span className="rounded-full border border-line px-3 py-0.5 text-accent">{a.change}</span>
              </div>
              <h2 className="mt-3 break-keep text-lg font-bold leading-snug">{a.title}</h2>
              <p className="mt-2 break-keep text-base leading-relaxed text-muted">{a.summary}</p>
              <p className="mt-4 text-sm text-muted">
                {a.source} · {a.publishedAt}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

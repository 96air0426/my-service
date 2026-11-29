import { CATEGORIES, type Article, type Category, type Change } from "./constants";

// 분야별 검색어. 구글 뉴스 검색 RSS(공개 피드, API 키 불필요)에서 최근 3일 기사를 가져온다.
const QUERIES: Record<Category, string[]> = {
  "호텔·리조트": ["호텔 5성급", "리조트 개관", "호텔 인수"],
  "F&B": ["호텔 레스토랑", "외식 프랜차이즈 폐업"],
  여행: ["여행업 현황", "방한 외국인 관광객", "관광객 추이"],
  항공: ["항공사 노선", "공항 여객"],
  MICE: ["MICE 컨벤션", "국제회의 유치"],
  관광정책: ["관광 정책", "관광진흥"],
};

const CHANGE_RULES: [Change, RegExp][] = [
  ["인수합병", /인수|합병|M&A|매각|지분/],
  ["폐업·휴업", /폐업|휴업|문 닫|영업 종료|철수|파산/],
  ["신규 개관", /개관|오픈|신규 개장|개장|착공|준공|론칭/],
  ["투자", /투자|유치|펀딩|증설|확충|도입/],
];

function classify(text: string): Change {
  for (const [change, re] of CHANGE_RULES) if (re.test(text)) return change;
  return "시장 변화";
}

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

function stripTags(s: string) {
  return decode(decode(s)).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function tag(block: string, name: string) {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? m[1] : "";
}

export function timeAgo(ms: number, now = Date.now()) {
  const min = Math.max(0, Math.round((now - ms) / 60000));
  if (min < 60) return `${Math.max(1, min)}분 전`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h}시간 전`;
  return `${Math.round(h / 24)}일 전`;
}

async function fetchQuery(q: string, category: Category): Promise<Article[]> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(`${q} when:3d`)}&hl=ko&gl=KR&ceid=KR:ko`;
  const res = await fetch(url, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`RSS ${res.status}`);
  const xml = await res.text();
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const out: Article[] = [];
  for (const it of items.slice(0, 8)) {
    const rawTitle = stripTags(tag(it, "title"));
    const source = stripTags(tag(it, "source"));
    const title = source && rawTitle.endsWith(` - ${source}`) ? rawTitle.slice(0, -(source.length + 3)) : rawTitle;
    const link = decode(tag(it, "link")).trim();
    const publishedAt = Date.parse(tag(it, "pubDate"));
    if (!title || !link.startsWith("http") || Number.isNaN(publishedAt)) continue;
    let summary = stripTags(tag(it, "description"));
    // 구글 뉴스 설명은 보통 '제목 + 출처'라서 제목과 같으면 요약으로 쓰지 않는다.
    if (summary.startsWith(title)) summary = summary.slice(title.length).replace(source, "").trim();
    out.push({
      id: link,
      category,
      change: classify(title),
      title,
      summary,
      source: source || "출처 미상",
      timeLabel: "",
      publishedAt,
      url: link,
    });
  }
  return out;
}

export async function getArticles(): Promise<{ articles: Article[]; failed: boolean }> {
  const jobs = CATEGORIES.flatMap((c) => QUERIES[c].map((q) => fetchQuery(q, c)));
  const results = await Promise.allSettled(jobs);
  const all = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  const seen = new Set<string>();
  const now = Date.now();
  const articles = all
    .sort((a, b) => b.publishedAt - a.publishedAt)
    .filter((a) => {
      const key = a.title.replace(/\s/g, "").slice(0, 24);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((a) => ({ ...a, timeLabel: timeAgo(a.publishedAt, now) }));
  return { articles, failed: articles.length === 0 };
}

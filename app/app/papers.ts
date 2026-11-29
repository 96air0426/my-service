import { CATEGORIES, type Category, type Paper } from "./constants";

// 분야별 영문 검색어. OpenAlex(공개 학술 DB, API 키 불필요)에서 관광·호스피탈리티 분야 최신 논문을 가져온다.
const TERMS: Record<Category, string> = {
  "호텔·리조트": "hotel OR resort OR lodging",
  "F&B": "restaurant OR food service OR dining",
  여행: "travel OR tourist OR destination",
  항공: "airline OR airport OR aviation",
  MICE: "convention OR exhibition OR business events",
  관광정책: "tourism policy OR tourism governance",
};

type OAWork = {
  id: string;
  title?: string | null;
  doi?: string | null;
  publication_date?: string;
  authorships?: { author?: { display_name?: string } }[];
  primary_location?: { landing_page_url?: string | null; source?: { display_name?: string } | null } | null;
};

async function fetchCategory(category: Category): Promise<Paper[]> {
  const from = new Date(Date.now() - 180 * 86400e3).toISOString().slice(0, 10);
  const params = new URLSearchParams({
    search: TERMS[category],
    filter: `primary_topic.subfield.id:1409,type:article,from_publication_date:${from},to_publication_date:${new Date().toISOString().slice(0, 10)}`,
    sort: "publication_date:desc",
    "per-page": "4",
    select: "id,title,doi,publication_date,authorships,primary_location",
  });
  const res = await fetch(`https://api.openalex.org/works?${params}`, {
    next: { revalidate: 6 * 3600 },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`OpenAlex ${res.status}`);
  const json = (await res.json()) as { results?: OAWork[] };
  return (json.results ?? []).flatMap((w) => {
    const url = w.doi || w.primary_location?.landing_page_url || "";
    if (!w.title || !url.startsWith("http") || !w.publication_date) return [];
    const names = (w.authorships ?? []).map((a) => a.author?.display_name).filter(Boolean) as string[];
    const authors = names.length === 0 ? "저자 정보 없음" : names.length === 1 ? names[0] : `${names[0]} 외 ${names.length - 1}명`;
    return [
      {
        id: w.id,
        category,
        title: w.title.replace(/<[^>]*>/g, "").trim(),
        authors,
        journal: w.primary_location?.source?.display_name ?? "저널 정보 없음",
        date: w.publication_date,
        url,
      },
    ];
  });
}

// 제목 한국어 번역: 구글 번역 공개 엔드포인트(API 키 불필요, 비공식). 실패하면 번역 없이 원문만 보여 준다.
// 나중에 더 자연스러운 번역이 필요하면 이 함수만 Gemini 호출로 바꾸면 된다.
async function translateToKo(text: string): Promise<string | undefined> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ko&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { next: { revalidate: 7 * 86400 }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) return undefined;
    const json = (await res.json()) as [[string, string][]];
    const ko = json[0].map((seg) => seg[0]).join("").trim();
    return ko && ko !== text ? ko : undefined;
  } catch {
    return undefined;
  }
}

export async function getPapers(): Promise<Paper[]> {
  const results = await Promise.allSettled(CATEGORIES.map(fetchCategory));
  const seen = new Set<string>();
  const papers = results
    .flatMap((r) => (r.status === "fulfilled" ? r.value : []))
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
  const ko = await Promise.all(papers.map((p) => translateToKo(p.title)));
  return papers.map((p, i) => ({ ...p, titleKo: ko[i] }));
}

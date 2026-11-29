export const CATEGORIES = ["호텔·리조트", "F&B", "여행", "항공", "MICE", "관광정책"] as const;
export const CHANGES = ["인수합병", "신규 개관", "폐업·휴업", "투자", "시장 변화"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Change = (typeof CHANGES)[number];

export type Article = {
  id: string;
  category: Category;
  change: Change;
  title: string;
  summary: string;
  source: string;
  timeLabel: string; // "3시간 전"
  publishedAt: number; // ms, 정렬용
  url: string;
};

export type Paper = {
  id: string;
  category: Category;
  title: string; // 원문(영문)
  titleKo?: string; // 한국어 번역 (실패하면 없음)
  authors: string; // "홍길동 외 2명"
  journal: string;
  date: string; // YYYY-MM-DD
  url: string;
};

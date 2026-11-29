// 샘플 데이터: 실제 기사가 아니라 화면 확인용으로 만든 예시입니다.
// Phase 1.5(뉴스 API 연동) 때 이 파일 대신 서버에서 가져온 기사로 교체합니다.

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
  publishedAt: string; // 표시용 문구
  url: string;
};

export const ARTICLES: Article[] = [
  {
    id: "s1",
    category: "호텔·리조트",
    change: "인수합병",
    title: "[샘플] 도심 5성급 호텔 운영사, 중견 호텔 체인 인수 추진",
    summary: "인수가 성사되면 객실 수가 크게 늘어나 도심·휴양지 포트폴리오가 넓어진다는 내용의 샘플 기사입니다.",
    source: "샘플 경제신문",
    publishedAt: "오늘 07:30",
    url: "#",
  },
  {
    id: "s2",
    category: "호텔·리조트",
    change: "신규 개관",
    title: "[샘플] 제주 해안 리조트 다음 달 개관, 웰니스 시설 강조",
    summary: "객실 대부분을 오션뷰로 구성하고 스파·요가 프로그램을 앞세운 신규 리조트 개관 소식을 다룬 샘플입니다.",
    source: "샘플 여행매거진",
    publishedAt: "오늘 07:10",
    url: "#",
  },
  {
    id: "s3",
    category: "F&B",
    change: "폐업·휴업",
    title: "[샘플] 호텔 내 대형 뷔페 레스토랑, 리뉴얼 위해 한시 휴업",
    summary: "인건비·식자재 비용 부담 속에 메뉴와 운영 방식을 바꾸기 위해 휴업에 들어간다는 샘플 기사입니다.",
    source: "샘플 외식신문",
    publishedAt: "오늘 06:50",
    url: "#",
  },
  {
    id: "s4",
    category: "여행",
    change: "시장 변화",
    title: "[샘플] 방한 외국인 관광객 증가세, 개별 여행 비중 확대",
    summary: "단체 관광에서 개별 자유여행으로 무게가 옮겨 가며 지방 소도시 방문이 늘고 있다는 샘플 기사입니다.",
    source: "샘플 관광일보",
    publishedAt: "오늘 06:30",
    url: "#",
  },
  {
    id: "s5",
    category: "항공",
    change: "투자",
    title: "[샘플] 저비용 항공사, 중장거리 노선 확대 위해 신규 기재 투자",
    summary: "신규 기재 도입으로 동남아·대양주 노선을 늘려 수익성을 높이려는 계획을 다룬 샘플입니다.",
    source: "샘플 항공뉴스",
    publishedAt: "어제 21:40",
    url: "#",
  },
  {
    id: "s6",
    category: "MICE",
    change: "신규 개관",
    title: "[샘플] 복합 컨벤션 센터 착공, 국제 행사 유치 기대",
    summary: "전시장과 호텔, 상업시설이 함께 들어서는 복합 시설로 국제회의 유치 경쟁력을 키운다는 샘플 기사입니다.",
    source: "샘플 전시신문",
    publishedAt: "어제 20:15",
    url: "#",
  },
  {
    id: "s7",
    category: "관광정책",
    change: "시장 변화",
    title: "[샘플] 지역 관광 활성화 지원책 발표, 체류형 상품 개발 지원",
    summary: "당일 방문 위주에서 숙박·체험을 묶은 체류형 관광으로 전환하도록 지원한다는 샘플 기사입니다.",
    source: "샘플 정책브리핑",
    publishedAt: "어제 18:00",
    url: "#",
  },
  {
    id: "s8",
    category: "여행",
    change: "투자",
    title: "[샘플] 온라인 여행 플랫폼, AI 일정 추천 기능에 대규모 투자",
    summary: "이용자 취향에 맞춘 일정 추천을 강화해 예약 전환율을 높이겠다는 내용의 샘플 기사입니다.",
    source: "샘플 IT뉴스",
    publishedAt: "어제 16:20",
    url: "#",
  },
];

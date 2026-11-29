const categories = ["호텔·리조트", "F&B", "여행", "항공", "MICE", "관광정책"];
const changes = ["인수합병", "신규 개관", "폐업·휴업", "투자", "시장 변화"];

const pains = [
  {
    title: "매일 검색하기",
    body: "포털에서 매일 같은 일을 반복해야 해요. 시간이 없는 날엔 놓치기 쉬워요.",
  },
  {
    title: "키워드가 너무 다양함",
    body: "5성급, AI 도입, 인수합병, 호텔 개발, 방한 외국인, 관광객 추이까지 하나씩 따로 찾아야 해요.",
  },
  {
    title: "논문은 더 어려움",
    body: "최신 연구는 어디서 찾아야 할지부터 막막하고, 기사와 연결해서 보기도 어려워요.",
  },
];

const steps = [
  { title: "아침에 열어요", body: "그날 새로 올라온 관광 뉴스와 논문이 정리되어 있어요." },
  { title: "골라 읽어요", body: "관심 있는 분야와 업계 변화 태그로 필요한 기사만 훑어요." },
  { title: "수업과 토론에 써요", body: "기사별 토론 주제와 질문을 수업 도입이나 모임에서 그대로 꺼내요." },
];

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
      {children}
    </span>
  );
}

function ExampleLabel() {
  return <p className="mb-3 text-xs font-medium text-muted">예시 화면</p>;
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-bg text-ink">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5 md:px-8">
        <span className="text-lg font-bold tracking-tight">호스피 데일리</span>
        <span className="text-sm text-muted">관광 뉴스 · 논문 · 토론 질문</span>
      </header>

      <main className="flex-1">
        {/* 헤드라인 */}
        <section className="mx-auto grid w-full max-w-5xl gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-8 md:py-24">
          <div>
            <p className="mb-4 text-sm font-medium text-accent">
              관광학 교수자 · 학생 · 관광사업자를 위한 데일리 브리핑
            </p>
            <h1 className="break-keep text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              관광산업의 변화,
              <br />
              가장 먼저 짚어드립니다
            </h1>
            <p className="mt-5 break-keep text-base leading-relaxed text-muted md:text-lg">
              관광·호스피탈리티의 아침은 호스피 데일리와 함께.
              <br className="hidden md:block" />
              매일 새로 쓰이는 뉴스와 논문, 그리고 생각해 볼 질문까지.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="rounded-[var(--radius)] bg-accent px-5 py-3 font-semibold text-on-accent"
              >
                오늘 아침 브리핑 열기
              </button>
              <span className="text-sm text-muted">본 서비스는 곧 열려요</span>
            </div>
          </div>

          <div className="rounded-[var(--radius)] border border-line bg-surface p-6">
            <ExampleLabel />
            <p className="text-sm text-muted">오늘의 브리핑</p>
            <ul className="mt-3 divide-y divide-line">
              {[
                ["인수합병", "호텔 브랜드 인수 소식이 들어가는 자리"],
                ["신규 개관", "신규 리조트 개관 기사가 들어가는 자리"],
                ["시장 변화", "방한 외국인 관광객 추이 기사가 들어가는 자리"],
              ].map(([tag, title]) => (
                <li key={title} className="py-3">
                  <span className="text-xs font-bold text-accent">{tag}</span>
                  <p className="mt-1 break-keep font-medium leading-snug">{title}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 문제 */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto w-full max-w-5xl px-5 py-16 md:px-8 md:py-24">
            <h2 className="break-keep text-2xl font-bold">매일 이런 점이 번거로웠어요</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {pains.map((p) => (
                <div key={p.title}>
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="mt-2 break-keep text-base leading-relaxed text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 핵심 기능 */}
        <section className="mx-auto w-full max-w-5xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="break-keep text-2xl font-bold">호스피 데일리가 대신 모아 드려요</h2>
          <p className="mt-2 text-sm text-muted">네 가지가 한 화면에 모여요.</p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-[var(--radius)] border border-line bg-surface p-6">
              <h3 className="text-lg font-bold">매일 새로 도착하는 실제 기사</h3>
              <p className="mt-2 break-keep leading-relaxed text-muted">
                국내외 관광산업 뉴스를 분야별로 모아요.
              </p>
              <div className="mt-5">
                <ExampleLabel />
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <Chip key={c}>{c}</Chip>
                  ))}
                </div>
              </div>
            </article>

            <article className="rounded-[var(--radius)] border border-line bg-surface p-6">
              <h3 className="text-lg font-bold">업계 변화 한눈에</h3>
              <p className="mt-2 break-keep leading-relaxed text-muted">
                판이 바뀌는 순간을 종류별로 나눠서 보여줘요.
              </p>
              <div className="mt-5">
                <ExampleLabel />
                <div className="flex flex-wrap gap-2">
                  {changes.map((c) => (
                    <Chip key={c}>{c}</Chip>
                  ))}
                </div>
              </div>
            </article>

            <article className="rounded-[var(--radius)] border border-line bg-surface p-6">
              <h3 className="text-lg font-bold">최신 논문 함께 보기</h3>
              <p className="mt-2 break-keep leading-relaxed text-muted">
                관광 분야의 새 논문을 뉴스 옆에서 바로 확인해요.
              </p>
              <div className="mt-5">
                <ExampleLabel />
                <div className="rounded-[var(--radius)] border border-line p-4">
                  <p className="break-keep font-medium">논문 제목이 들어가는 자리</p>
                  <p className="mt-1 text-sm text-muted">저자 · 학술지 · 발행일</p>
                </div>
              </div>
            </article>

            <article className="rounded-[var(--radius)] border border-line bg-surface p-6">
              <h3 className="text-lg font-bold">토론 주제와 생각해 볼 질문</h3>
              <p className="mt-2 break-keep leading-relaxed text-muted">
                기사마다 수업과 실무에 바로 쓸 질문을 붙여 드려요.
              </p>
              <div className="mt-5">
                <ExampleLabel />
                <div className="rounded-[var(--radius)] border border-line p-4">
                  <p className="text-xs font-bold text-accent">토론 주제</p>
                  <p className="mt-1 break-keep font-medium">이 변화는 업계 구조를 어떻게 바꿀까요?</p>
                  <p className="mt-3 break-keep text-sm text-muted">
                    생각해 볼 질문: 우리 지역과 사업에는 어떤 기회와 위험이 있을까요?
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 사용 방법 */}
        <section className="border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-5xl px-5 py-16 md:px-8 md:py-24">
            <h2 className="break-keep text-2xl font-bold">이렇게 쓰면 돼요</h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="text-sm font-bold text-accent">{i + 1}단계</span>
                  <h3 className="mt-1 font-bold">{s.title}</h3>
                  <p className="mt-2 break-keep text-base leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 마지막 버튼 */}
        <section className="mx-auto w-full max-w-5xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="break-keep text-3xl font-bold tracking-tight">
            오늘의 관광산업을 한 장으로 읽어 보세요
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="rounded-[var(--radius)] bg-accent px-5 py-3 font-semibold text-on-accent"
            >
              오늘 아침 브리핑 열기
            </button>
            <span className="text-sm text-muted">본 서비스는 곧 열려요</span>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto w-full max-w-5xl px-5 py-6 text-sm text-muted md:px-8">
          호스피 데일리 · 관광·호스피탈리티 뉴스와 논문 브리핑
        </div>
      </footer>
    </div>
  );
}

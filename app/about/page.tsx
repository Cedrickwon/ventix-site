export const metadata = {
  title: "브랜드 | Ventix"
};

export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-5xl px-5 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moss">
          About Ventix
        </p>
        <h1 className="mt-4 text-5xl font-semibold leading-tight text-ink sm:text-7xl">
          가족 캠핑을 더 단순하게.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink/65">
          Ventix는 한국의 가족 캠핑 환경을 기준으로 장비의 크기, 무게, 보관,
          설치 동선을 다시 생각하는 아웃도어 브랜드입니다.
        </p>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
          {[
            ["Quiet Design", "차분한 색과 절제된 형태로 어떤 사이트에도 자연스럽게 어울립니다."],
            ["Family Ready", "아이와 함께 쓰는 상황을 고려해 안정감과 쉬운 정리를 우선합니다."],
            ["Useful Detail", "작은 손잡이, 접힘 구조, 수납 방식까지 실제 캠핑 흐름에 맞춥니다."]
          ].map(([title, body]) => (
            <article key={title} className="rounded-lg bg-stone p-7">
              <h2 className="text-2xl font-semibold text-ink">{title}</h2>
              <p className="mt-4 leading-7 text-ink/65">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <h2 className="text-4xl font-semibold text-ink">오래 쓰는 물건의 기준.</h2>
        <p className="mt-5 leading-8 text-ink/65">
          우리는 장비가 캠핑의 중심이 되기보다, 가족의 시간을 자연스럽게 받쳐야
          한다고 믿습니다. 그래서 Ventix의 제품은 튀기보다 편하고, 복잡하기보다
          정확하며, 오래 보아도 담백한 인상을 지향합니다.
        </p>
      </section>
    </main>
  );
}

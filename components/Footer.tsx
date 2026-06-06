import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#efede6]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-sm text-ink/65 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-semibold tracking-[0.18em] text-ink">VENTIX</p>
          <p className="mt-3 max-w-sm leading-6">
            가족의 주말을 더 단정하고 편안하게 만드는 실용적인 캠핑 장비.
          </p>
        </div>
        <div className="grid gap-2">
          <Link href="/products">제품 보기</Link>
          <Link href="/about">브랜드 이야기</Link>
          <Link href="/contact">구매 문의</Link>
        </div>
        <div className="leading-6">
          <p>Seoul, Korea</p>
          <p>hello@ventix.example</p>
          <p>© 2026 Ventix</p>
        </div>
      </div>
    </footer>
  );
}

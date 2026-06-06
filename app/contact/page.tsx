import { ContactForm } from "@/components/ContactForm";
import { getProduct } from "@/lib/products";

export const metadata = {
  title: "문의 | Ventix"
};

type ContactPageProps = {
  searchParams: Promise<{
    product?: string;
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { product: productSlug } = await searchParams;
  const product = productSlug ? getProduct(productSlug) : undefined;

  return (
    <main className="mx-auto max-w-5xl px-5 py-16">
      <section className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moss">
          Contact
        </p>
        <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">
          구매와 제휴를 문의하세요.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-ink/65">
          제품 입고, 대량 구매, 브랜드 협업에 대해 남겨주시면 Ventix 팀이
          확인 후 연락드립니다.
        </p>
      </section>

      <section className="mt-12 grid gap-8 rounded-lg bg-white p-6 shadow-soft md:grid-cols-[0.9fr_1.1fr] md:p-10">
        <div className="space-y-6 text-sm leading-7 text-ink/65">
          <div>
            <h2 className="text-xl font-semibold text-ink">Ventix Seoul</h2>
            <p className="mt-2">서울특별시 성수동</p>
            <p>hello@ventix.example</p>
            <p>평일 10:00-17:00</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink">구매 안내</h2>
            <p className="mt-2">
              온라인 스토어 오픈 전까지 제품별 구매 가능 일정과 재고를
              이메일로 안내합니다.
            </p>
          </div>
        </div>

        <ContactForm productName={product?.name} productSlug={product?.slug} />
      </section>
    </main>
  );
}

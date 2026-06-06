import Link from "next/link";
import { getProduct } from "@/lib/products";

export const metadata = {
  title: "문의 완료 | Ventix"
};

type ThanksPageProps = {
  searchParams: Promise<{
    product?: string;
  }>;
};

export default async function ThanksPage({ searchParams }: ThanksPageProps) {
  const { product: productSlug } = await searchParams;
  const product = productSlug ? getProduct(productSlug) : undefined;

  return (
    <main className="mx-auto max-w-4xl px-5 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moss">
        Request Sent
      </p>
      <h1 className="mt-4 text-5xl font-semibold leading-tight text-ink sm:text-6xl">
        문의가 접수되었습니다.
      </h1>
      <p className="mx-auto mt-5 max-w-2xl leading-8 text-ink/65">
        {product
          ? `${product.name} 문의 내용을 확인했습니다. Ventix 팀이 구매 가능 일정과 재고를 안내드리겠습니다.`
          : "Ventix 팀이 내용을 확인 후 연락드리겠습니다."}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/products"
          className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink"
        >
          제품 더 보기
        </Link>
        <Link
          href="/"
          className="rounded-full border border-forest/30 px-6 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-white"
        >
          홈으로 이동
        </Link>
      </div>
    </main>
  );
}

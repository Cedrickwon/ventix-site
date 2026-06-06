import Link from "next/link";
import { AnimatedImageLink } from "@/components/AnimatedImageLink";
import { HeroCarousel } from "@/components/HeroCarousel";
import { products } from "@/lib/products";

const categories = [
  {
    title: "캠핑",
    description: "가족 캠핑을 위한 테이블, 체어, 타프와 수납 장비.",
    product: products[0]
  },
  {
    title: "등산",
    description: "가볍게 챙기고 오래 걷기 좋은 아웃도어 기본 장비.",
    product: products[1]
  },
  {
    title: "애완용품",
    description: "반려동물과 함께하는 야외 시간을 위한 실용 아이템.",
    product: products[2]
  },
  {
    title: "기타용품",
    description: "정리, 설치, 보관을 더 쉽게 만드는 보조 장비.",
    product: products[3]
  }
];

const newProducts = [products[0], products[2]];

type HomeProps = {
  searchParams: Promise<{
    slide?: string;
  }>;
};

function getInitialSlide(slide?: string) {
  const parsed = Number(slide);

  if (!Number.isInteger(parsed)) {
    return 0;
  }

  return Math.min(Math.max(parsed - 1, 0), 2);
}

export default async function Home({ searchParams }: HomeProps) {
  const { slide } = await searchParams;
  const initialIndex = getInitialSlide(slide);

  return (
    <main>
      <HeroCarousel initialIndex={initialIndex} products={products} />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <h2 className="text-4xl font-semibold text-ink sm:text-5xl">
            필요한 것만, 더 정교하게.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink/65">
            테이블부터 타프, 수납, 설치 키트까지. 가족 캠핑의 준비와 정리를
            단순하게 만드는 제품군을 제안합니다.
          </p>
          <div className="mt-8">
            <Link
              href="/products"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest"
            >
              전체 제품 보기
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category) => (
            <article
              className="overflow-hidden rounded-lg bg-white shadow-soft"
              key={category.title}
            >
              <AnimatedImageLink
                href="/products"
                label={`${category.title} 제품 보기`}
                product={{
                  ...category.product,
                  category: category.title,
                  name: category.title
                }}
              />
              <div className="px-6 pb-8 pt-6 text-center">
                <h2 className="text-3xl font-semibold text-ink">
                  {category.title}
                </h2>
                <p className="mx-auto mt-3 min-h-12 max-w-sm text-sm leading-6 text-ink/65">
                  {category.description}
                </p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <Link
                    href="/products"
                    className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
                  >
                    더 알아보기
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-forest hover:bg-stone"
                  >
                    구매하기
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moss">
                NEW PRODUCTS
              </p>
              <h2 className="mt-3 text-4xl font-semibold text-ink sm:text-5xl">
                새롭게 준비한 아웃도어 장비.
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-forest hover:bg-stone sm:inline-flex"
            >
              전체 보기
            </Link>
          </div>
          <div className="grid gap-6">
            {newProducts.map((product) => (
              <article
                className="grid overflow-hidden rounded-lg bg-stone shadow-soft md:grid-cols-[1.25fr_0.75fr]"
                key={product.slug}
              >
                <div className="min-h-64">
                  <AnimatedImageLink
                    className="h-full"
                    href={`/products/${product.slug}`}
                    label={`${product.name} 상세 보기`}
                    product={product}
                    visualClassName="h-full"
                  />
                </div>
                <div className="flex flex-col justify-center px-7 py-8 md:px-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">
                    {product.category}
                  </p>
                  <h3 className="mt-3 text-4xl font-semibold text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-ink/65">
                    {product.description}
                  </p>
                  <div className="mt-7 flex gap-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
                    >
                      더 알아보기
                    </Link>
                    <Link
                      href={`/contact?product=${product.slug}`}
                      className="rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-forest hover:bg-white"
                    >
                      구매하기
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest px-5 py-20 text-center text-white">
        <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          집을 떠나도, 생활의 리듬은 그대로.
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-white/72">
          BUILT FOR THE OUTDOORS
        </p>
      </section>
    </main>
  );
}

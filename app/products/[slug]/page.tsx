import { notFound } from "next/navigation";
import { CTAButtons } from "@/components/CTAButtons";
import { ProductVisual } from "@/components/ProductVisual";
import { getProduct, products } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  return {
    title: product ? `${product.name} | Ventix` : "제품 | Ventix"
  };
}

export default async function ProductDetailPage({
  params
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 py-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moss">
          {product.category}
        </p>
        <h1 className="mt-4 text-5xl font-semibold leading-tight text-ink sm:text-7xl">
          {product.name}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-xl leading-8 text-ink/70">
          {product.tagline}
        </p>
        <p className="mt-5 text-lg font-semibold text-ink">{product.price}</p>
        <CTAButtons learnHref="/products" buyHref={`/contact?product=${product.slug}`} />
        <ProductVisual
          product={product}
          className="mt-10 aspect-[16/10] rounded-lg sm:aspect-[21/9]"
        />
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-3xl font-semibold text-ink">제품 이야기</h2>
            <p className="mt-5 text-lg leading-9 text-ink/65">{product.detail}</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-ink">주요 특징</h2>
            <ul className="mt-5 grid gap-3">
              {product.specs.map((spec) => (
                <li
                  key={spec}
                  className="rounded-lg border border-black/10 bg-stone px-4 py-3 text-sm font-medium text-ink/75"
                >
                  {spec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

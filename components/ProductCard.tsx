import Link from "next/link";
import type { Product } from "@/lib/products";
import { AnimatedImageLink } from "@/components/AnimatedImageLink";
import { CTAButtons } from "@/components/CTAButtons";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-lg bg-white shadow-soft">
      <AnimatedImageLink
        href={`/products/${product.slug}`}
        label={`${product.name} 상세 보기`}
        product={product}
      />
      <div className="px-6 pb-7 pt-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">
          {product.category}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">{product.name}</h2>
        <p className="mx-auto mt-3 min-h-12 max-w-sm text-sm leading-6 text-ink/65">
          {product.description}
        </p>
        <p className="mt-4 text-sm font-semibold text-ink">{product.price}</p>
        <CTAButtons
          learnHref={`/products/${product.slug}`}
          buyHref={`/contact?product=${product.slug}`}
        />
        <Link
          href={`/products/${product.slug}`}
          className="sr-only"
          aria-label={`${product.name} 상세 보기`}
        >
          {product.name}
        </Link>
      </div>
    </article>
  );
}

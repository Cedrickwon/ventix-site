import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = {
  title: "제품 | Ventix"
};

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <section className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moss">
          Product Line
        </p>
        <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">
          캠핑을 정리하는 제품들.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-ink/65">
          가족이 함께 쓰는 장비는 편해야 하고, 보관은 쉬워야 하며, 오래 보아도
          질리지 않아야 합니다.
        </p>
      </section>
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </section>
    </main>
  );
}

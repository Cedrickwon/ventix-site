import { catalogHeading, catalogInfo, productInfo } from "@/lib/shop-search";
import { getLocale } from "@/lib/shop-locale";
import { locales, translator } from "@/lib/shop-i18n";
import Link from "next/link";
import { Search } from "lucide-react";
import { ShopProductCard } from "@/components/ShopProductCard";
import { getStoreCategory, storeCategories, storeProducts } from "@/lib/store";

type ProductsPageProps = {
  searchParams: Promise<{ category?: string | string[]; q?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: ProductsPageProps) {
  const locale = await getLocale();
  const { category: id, q } = await searchParams;
  const category = storeCategories.find((item) => item.id === id);
  const canonical = category ? `/products?category=${category.id}` : "/products";
  return {
    ...catalogInfo(locale, category),
    alternates: { canonical },
    robots: q ? { index: false, follow: true } : undefined
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const locale = await getLocale();
  const t = translator(locale);
  const { category: categoryParam, q } = await searchParams;
  const category = storeCategories.find((item) => item.id === categoryParam);
  const query = typeof q === "string" ? q.trim().slice(0, 100) : "";
  const words = query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const results = storeProducts.filter((product) => {
    const group = getStoreCategory(product.category);
    const terms = locales.flatMap((code) => [product.name, product.description, group.name].map(translator(code)));
    const text = [
      ...terms, product.campaign?.title, group.english, productInfo(product, "ko").title,
      "벤틱스코리아 ventixkorea"
    ].join(" ").toLocaleLowerCase();
    return (!category || product.category === category.id) && words.every((word) => text.includes(word));
  });

  return (
    <main className="shop-width shop-interior">
      <div className="shop-page-heading">
        <h1>{catalogHeading(locale, category)}</h1>
        <form action="/products" id="catalog-search" className="shop-search-form" role="search">
          {category && <input type="hidden" name="category" value={category.id} />}
          <input aria-label={t("상품 검색")} placeholder={t("제품명으로 검색")} type="search" name="q" defaultValue={query} key={query} maxLength={100} />
          <button aria-label={t("검색")} title={t("검색")} type="submit"><Search size={20} /></button>
        </form>
      </div>
      <nav className="shop-filters" aria-label={t("상품 카테고리")}>
        {[{ id: "", name: "전체" }, ...storeCategories].map((item) => (
          <Link key={item.id} aria-current={(category?.id ?? "") === item.id ? "page" : undefined} href={{
            pathname: "/products",
            query: { ...(item.id ? { category: item.id } : {}), ...(query ? { q: query } : {}) }
          }}>{t(item.name)}</Link>
        ))}
      </nav>
      {category && !query && locale === "ko" && (
        <p className="shop-catalog-intro">{catalogInfo(locale, category).description}</p>
      )}
      {results.length ? (
        <section className="shop-grid" aria-label={t("상품 목록")}>
          {results.map((product) => <ShopProductCard key={product.slug} product={product} locale={locale} />)}
        </section>
      ) : (
        <div className="shop-empty"><p>{t("검색 결과가 없습니다.")}</p><Link className="shop-button" href="/products">{t("전체 제품 보기")}</Link></div>
      )}
    </main>
  );
}

import Link from "next/link";
import { getLocale } from "@/lib/shop-locale";
import { translator } from "@/lib/shop-i18n";

export default async function ProductNotFound() {
  const t = translator(await getLocale());
  return (
    <main className="shop-width shop-interior">
      <section className="shop-empty">
        <h1>{t("제품을 찾을 수 없습니다.")}</h1>
        <Link className="shop-button" href="/products">{t("전체 제품 보기")}</Link>
      </section>
    </main>
  );
}

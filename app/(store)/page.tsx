import { getLocale } from "@/lib/shop-locale";
import { translator } from "@/lib/shop-i18n";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ShopHero } from "@/components/ShopHero";
import { ShopProductCard } from "@/components/ShopProductCard";
import { ShopVideos } from "@/components/ShopVideos";
import { campaignProducts, siteUrl, smartStore, storeProducts, youtubeChannel } from "@/lib/store";

export const metadata = {
  alternates: { canonical: "/" },
  verification: { google: "jbn1Fy8BpMk16SsniGdiFJOtjAiJjgheQ7P1RA42acc" },
  openGraph: {
    type: "website",
    siteName: "벤틱스",
    url: "/",
    images: [campaignProducts[0].campaign.banner]
  }
};

const brand = {
  name: "벤틱스",
  alternateName: ["VENTIX KOREA", "VENTIX", "벤틱스코리아", "ventixkorea.com"],
  url: `${siteUrl}/`
};
const siteInfo = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  ...brand,
  publisher: {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    ...brand,
    sameAs: [smartStore, youtubeChannel]
  }
};

const best = [
  "cave-days-17-2", "camping-air-sofa", "airbase-mat", "air-tent-compression-bag"
].map((slug) => storeProducts.find((item) => item.slug === slug)!);
const collection = storeProducts.filter((product) => !best.includes(product));

export default async function Home({
  searchParams
}: {
  searchParams: Promise<{ slide?: string | string[] }>;
}) {
  const locale = await getLocale();
  const t = translator(locale);
  const { slide } = await searchParams;
  const requested = typeof slide === "string" ? Number(slide) - 1 : 0;
  const initialIndex = Number.isInteger(requested) && campaignProducts[requested] ? requested : 0;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteInfo).replace(/</g, "\\u003c") }}
      />
      <h1 className="sr-only">{locale === "ko" ? "벤틱스 에어텐트와 캠핑용품" : `VENTIX · ${t("벤틱스 아웃도어")}`}</h1>
      <ShopHero locale={locale} slides={campaignProducts} initialIndex={initialIndex} />
      <section className="shop-width shop-section" id="best" aria-labelledby="best-title">
        <div className="shop-section-heading">
          <h2 id="best-title">{t("베스트셀러")}</h2>
          <Link className="shop-text-link" href="/products">{t("전체 제품 보기")} <ArrowRight size={18} /></Link>
        </div>
        <div className="shop-grid">
          {best.map((product) => <ShopProductCard key={product.slug} product={product} locale={locale} />)}
        </div>
      </section>
      <section className="shop-width shop-section shop-second-section" aria-labelledby="collection-title">
        <div className="shop-section-heading">
          <h2 id="collection-title">{t("캠핑 컬렉션")}</h2>
          <Link className="shop-text-link" href="/products?category=tents">{t("에어텐트")} <ArrowRight size={18} /></Link>
        </div>
        <div className="shop-grid">
          {collection.map((product) => <ShopProductCard key={product.slug} product={product} locale={locale} />)}
        </div>
      </section>
      <ShopVideos locale={locale} />
      <section className="shop-store-strip">
        <div className="shop-width">
          <div>
            <p className="shop-kicker">BUILT FOR THE OUTDOORS</p>
            <h2>{t("아웃도어의 기준을 만들다")}</h2>
          </div>
          <a className="shop-button" href={smartStore}>{t("네이버 스마트스토어")} <ArrowUpRight size={17} /></a>
        </div>
      </section>
    </main>
  );
}

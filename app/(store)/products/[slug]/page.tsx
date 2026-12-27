import { getLocale } from "@/lib/shop-locale";
import { translator, type Locale } from "@/lib/shop-i18n";
import { detailMessages, detailCopy } from "@/lib/shop-detail-i18n";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { ShopVideos } from "@/components/ShopVideos";
import { getProduct } from "@/lib/products";
import { getStoreCategory, shopProductUrl, smartStore, storeProducts } from "@/lib/store";
import { storeDetails, type DetailImage } from "@/lib/store-details";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function ProductImage({ image, locale }: { image: DetailImage; locale: Locale }) {
  const t = translator(locale, detailMessages);
  const { src, width, height, alt, productId } = image;
  const content = <Image src={src} width={width} height={height} alt={alt} unoptimized loading="lazy" />;
  if (!alt) return content;
  return (
    <a
      className={productId ? "shop-guide-product" : "shop-guide-zoom"}
      href={productId ? `${smartStore}/products/${productId}` : src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${alt} · ${t(productId ? "네이버 상품 보기" : "크게 보기")}`}
    >
      {content}
    </a>
  );
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const current = storeProducts.find((item) => item.slug === slug);
  const product = current ?? getProduct(slug);
  const t = translator(await getLocale(), detailMessages);
  return {
    title: t(product?.name ?? "제품"),
    description: product && t(product.description),
    alternates: current ? { canonical: `/products/${current.slug}` } : undefined,
    robots: current ? undefined : { index: false }
  };
}

export default async function ProductDetailPage({
  params
}: ProductDetailPageProps) {
  const { slug } = await params;
  const listing = storeProducts.find((item) => item.slug === slug);
  const legacy = getProduct(slug);
  const product = listing ?? legacy;
  if (!product) notFound();
  const locale = await getLocale();
  const t = translator(locale, detailMessages);
  const copy = translator(locale, detailCopy);
  const details = storeDetails[slug];

  return (
    <main className="shop-width shop-interior">
      <Link className="shop-text-link shop-back" href="/products"><ArrowLeft size={18} /> {t("제품 목록")}</Link>
      <article className={listing ? "shop-detail" : "shop-detail shop-detail-text"}>
        {listing && (
          <a className="shop-detail-image" href={listing.hero ?? listing.image} target="_blank" rel="noreferrer" aria-label={`${t(product.name)} · ${t("크게 보기")}`}>
            <Image src={listing.hero ?? listing.image} alt={t(product.name)} fill sizes="(max-width: 700px) 100vw, (min-width: 1344px) 666px, 52vw" quality={85} priority />
          </a>
        )}
        <div>
          <p className="shop-product-category">{t(listing ? getStoreCategory(listing.category).name : legacy!.category)}</p>
          <h1>{t(product.name)}</h1>
          <p className="shop-detail-description">{t(legacy?.detail ?? product.description)}</p>
          {details && (
            <>
              <h2 className="shop-specs-title" id="specs-title">{t("스펙")}</h2>
              <dl className="shop-detail-specs" aria-labelledby="specs-title">
                {details.specs.map(([label, value]) => (
                  <div key={label}><dt>{t(label)}</dt><dd>{t(value)}</dd></div>
                ))}
              </dl>
            </>
          )}
          {legacy && <ul className="shop-specs">{legacy.specs.map((spec) => <li key={spec}>{t(spec)}</li>)}</ul>}
          <div className="shop-detail-actions">
            <a className="shop-button" href={listing ? shopProductUrl(listing) : smartStore}>{t(listing ? "네이버 구매" : "네이버 스마트스토어")} <ArrowUpRight size={17} /></a>
            {details?.body.includes("videos") && (
              <a className="shop-text-link" href="#product-videos"><Play size={16} /> {t("제품 소개 영상")}</a>
            )}
          </div>
        </div>
      </article>
      {details && listing && (
        <section className="shop-detail-section" aria-labelledby="detail-guide-title">
          <div className="shop-section-heading">
            <h2 id="detail-guide-title">{t("상세정보")}</h2>
            <a className="shop-text-link" href={shopProductUrl(listing)}>{t("네이버 상세정보")} <ArrowUpRight size={17} /></a>
          </div>
          <div className="shop-detail-guide">
            {details.body.map((block, index) => {
              if (block === "videos") return <ShopVideos locale={locale} key={index} productSlug={slug} />;
              if (block === "naver-video") {
                return (
                  <div className="shop-guide-copy" key={index}>
                    <a className="shop-text-link" href={shopProductUrl(listing)} target="_blank" rel="noreferrer">
                      <Play size={16} /> {t("네이버에서 상품 영상 보기")} <ArrowUpRight size={16} />
                    </a>
                  </div>
                );
              }
              if (block === "bag-sizes") {
                return (
                  <div className="shop-guide-copy" key={index}>
                    <h3>{t("압축백 사이즈")}</h3>
                    {details.specs.slice(0, 2).map(([label, value]) => <p key={label}>{t(label)} : {t(value)}</p>)}
                    <p>{t("아래 치수 그림과 무게는 8.0 전용 기준입니다.")}</p>
                  </div>
                );
              }
              if ("heading" in block) {
                return (
                  <div className="shop-guide-copy" key={index}>
                    <h3>{t(block.heading)}</h3>
                    {block.text && <p>{locale !== "ko" && detailCopy[block.heading] ? copy(block.heading) : t(block.text)}</p>}
                  </div>
                );
              }
              if ("pair" in block) {
                return (
                  <div className="shop-guide-pair" key={index}>
                    {block.pair.map((image) => <ProductImage locale={locale} key={image.src} image={image} />)}
                  </div>
                );
              }
              return <ProductImage locale={locale} key={index} image={block} />;
            })}
          </div>
        </section>
      )}
    </main>
  );
}

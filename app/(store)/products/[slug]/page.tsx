import { getLocale } from "@/lib/shop-locale";
import { translator, type Locale } from "@/lib/shop-i18n";
import { detailMessages, detailCopy } from "@/lib/shop-detail-i18n";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { ShopVideos } from "@/components/ShopVideos";
import { productInfo } from "@/lib/shop-search";
import { getStoreCategory, shopProductUrl, siteUrl, smartStore, storeProducts } from "@/lib/store";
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

function findProduct(slug: string) {
  return storeProducts.find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = findProduct(slug);
  const locale = await getLocale();
  if (!product) return { title: translator(locale)("제품을 찾을 수 없습니다."), description: null };
  const { title, description } = productInfo(product, locale);
  const canonical = `/products/${slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      url: canonical,
      siteName: locale === "ko" ? "벤틱스" : "VENTIX",
      title: `${title} | VENTIX`,
      description,
      images: [{ url: product.hero ?? product.image, alt: title }]
    }
  };
}

export default async function ProductDetailPage({
  params
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();
  const category = getStoreCategory(product.category);
  const categoryPath = `/products?category=${category.id}`;
  const locale = await getLocale();
  const t = translator(locale, detailMessages);
  const copy = translator(locale, detailCopy);
  const details = storeDetails[slug];
  const { title, description } = productInfo(product, locale);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("전체 제품"), item: `${siteUrl}/products` },
      { "@type": "ListItem", position: 2, name: t(category.name), item: siteUrl + categoryPath },
      { "@type": "ListItem", position: 3, name: t(product.name) }
    ]
  };

  return (
    <main className="shop-width shop-interior">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
      />
      <Link className="shop-text-link shop-back" href="/products"><ArrowLeft size={18} /> {t("제품 목록")}</Link>
      <article className="shop-detail">
        <a className="shop-detail-image" href={product.hero ?? product.image} target="_blank" rel="noreferrer" aria-label={`${t(product.name)} · ${t("크게 보기")}`}>
          <Image src={product.hero ?? product.image} alt={title} fill sizes="(max-width: 700px) 100vw, (min-width: 1344px) 666px, 52vw" quality={85} priority />
        </a>
        <div>
          <Link className="shop-product-category" href={categoryPath}>{t(category.name)}</Link>
          <h1>{t(product.name)}</h1>
          <p className="shop-detail-description">{description}</p>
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
          <div className="shop-detail-actions">
            <a className="shop-button" href={shopProductUrl(product)}>{t("네이버 구매")} <ArrowUpRight size={17} /></a>
            {details?.body.includes("videos") && (
              <a className="shop-text-link" href="#product-videos"><Play size={16} /> {t("제품 소개 영상")}</a>
            )}
          </div>
        </div>
      </article>
      {details && (
        <section className="shop-detail-section" aria-labelledby="detail-guide-title">
          <div className="shop-section-heading">
            <h2 id="detail-guide-title">{t("상세정보")}</h2>
            <a className="shop-text-link" href={shopProductUrl(product)}>{t("네이버 상세정보")} <ArrowUpRight size={17} /></a>
          </div>
          <div className="shop-detail-guide">
            {details.body.map((block, index) => {
              if (block === "videos") return <ShopVideos locale={locale} key={index} productSlug={slug} />;
              if (block === "naver-video") {
                return (
                  <div className="shop-guide-copy" key={index}>
                    <a className="shop-text-link" href={shopProductUrl(product)} target="_blank" rel="noreferrer">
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
                  <div className="shop-guide-copy" key={index} data-nosnippet={block.heading.includes("예약") ? "" : undefined}>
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

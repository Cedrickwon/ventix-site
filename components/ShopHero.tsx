"use client";

import { translator, type Locale } from "@/lib/shop-i18n";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { getStoreCategory, shopProductUrl, type campaignProducts } from "@/lib/store";

function numberLabel(value: number) {
  return String(value).padStart(2, "0");
}

export function ShopHero({ slides, initialIndex, locale }: { locale: Locale; slides: typeof campaignProducts; initialIndex: number }) {
  const t = translator(locale);
  const [index, setIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const previous = (index - 1 + slides.length) % slides.length;
  const next = (index + 1) % slides.length;
  const product = slides[index];

  const title = locale === "ko" ? product.name : t(product.campaign.title);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncMotion() {
      setPaused(motion.matches);
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setIndex(next), 5000);
    return () => window.clearTimeout(timer);
  }, [next, paused]);

  function select(event: MouseEvent<HTMLAnchorElement>, target: number) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    setIndex(target);
    const url = new URL(window.location.href);
    url.searchParams.set("slide", String(target + 1));
    window.history.replaceState(null, "", url);
  }

  return (
    <section className="shop-hero" id="hero-carousel" aria-label={t("추천 제품")} aria-roledescription={t("슬라이드")}>
      <Link className="shop-hero-media" href={`/products/${product.slug}`} aria-label={`${t(product.name)} · ${t("제품 보기")}`}>
        {slides.map((slide, position) => (
          <Image
            key={slide.slug}
            src={slide.campaign.banner}
            alt=""
            fill
            sizes="(max-width: 700px) 165vw, 100vw"
            quality={85}
            priority={position === initialIndex}
            className={position === index ? "is-visible" : ""}
          />
        ))}
      </Link>
      <div className="shop-hero-content shop-width">
        <div key={product.slug} className="shop-caption">
          <h1>
            <span className="shop-kicker">{t(getStoreCategory(product.category).name)}</span>
            <span className="shop-hero-title">{title}</span>
          </h1>
          <p className="shop-hero-description">{t(product.campaign.line)}</p>
        </div>
        <div className="shop-actions">
          <Link className="shop-button" href={`/products/${product.slug}`}>{t("제품 보기")} <ArrowRight size={17} /></Link>
          <a className="shop-text-link" href={shopProductUrl(product)}>{t("네이버 구매")} <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <div className="shop-hero-controls shop-width">
        <div className="shop-pages">
          <span aria-hidden="true">{numberLabel(index + 1)}</span>
          <div className="shop-hero-dots" aria-label={t("슬라이드 선택")}>
            {slides.map((slide, position) => (
              <a
                key={slide.slug}
                href={`/?slide=${position + 1}#hero-carousel`}
                aria-label={t(slide.name)}
                aria-current={position === index ? "true" : undefined}
                onClick={(event) => select(event, position)}
              ><span /></a>
            ))}
          </div>
          <span aria-hidden="true">{numberLabel(slides.length)}</span>
          <button type="button" aria-label={t(paused ? "자동 재생" : "자동 재생 일시 정지")} title={t(paused ? "자동 재생" : "자동 재생 일시 정지")} onClick={() => setPaused((current) => !current)}>
            {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
          </button>
        </div>
        <div className="shop-hero-arrows">
          <a href={`/?slide=${previous + 1}#hero-carousel`} aria-label={t("이전 상품")} onClick={(event) => select(event, previous)}><ArrowLeft size={21} /></a>
          <a href={`/?slide=${next + 1}#hero-carousel`} aria-label={t("다음 상품")} onClick={(event) => select(event, next)}><ArrowRight size={21} /></a>
        </div>
      </div>
    </section>
  );
}

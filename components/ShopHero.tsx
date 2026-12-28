"use client";

import { translator, type Locale } from "@/lib/shop-i18n";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { getStoreCategory, shopProductUrl, type campaignProducts } from "@/lib/store";

function numberLabel(value: number) {
  return String(value).padStart(2, "0");
}

function rememberSlide(index: number) {
  const url = new URL(window.location.href);
  url.searchParams.set("slide", String(index + 1));
  window.history.replaceState(null, "", url);
}

export function ShopHero({ slides, initialIndex, locale }: { locale: Locale; slides: typeof campaignProducts; initialIndex: number }) {
  const t = translator(locale);
  const [index, setIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    startIndex: initialIndex,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } }
  }, [WheelGesturesPlugin()]);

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
    if (!carousel) return;
    const sync = () => setIndex(carousel.selectedScrollSnap());
    let start = carousel.selectedScrollSnap();
    const down = () => {
      start = carousel.selectedScrollSnap();
      setDragging(true);
    };
    const up = () => {
      setDragging(false);
      const selected = carousel.selectedScrollSnap();
      if (selected !== start) rememberSlide(selected);
    };
    carousel.on("select", sync).on("pointerDown", down).on("pointerUp", up);
    return () => {
      carousel.off("select", sync).off("pointerDown", down).off("pointerUp", up);
    };
  }, [carousel]);

  useEffect(() => {
    if (!carousel || paused || dragging) return;
    const timer = window.setTimeout(() => carousel.scrollNext(), 5000);
    return () => window.clearTimeout(timer);
  }, [carousel, index, paused, dragging]);

  function select(event: MouseEvent<HTMLAnchorElement>, target: number) {
    if (!carousel || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    carousel.scrollTo(target);
    rememberSlide(target);
  }

  return (
    <section className="shop-hero" id="hero-carousel" aria-label={t("추천 제품")} aria-roledescription={t("슬라이드")}>
      <div className="shop-hero-viewport" ref={viewport}>
        <div className="shop-hero-track" style={{ transform: `translate3d(-${initialIndex * 100}%, 0, 0)` }}>
          {slides.map((product, position) => {
            const href = `/products/${product.slug}`;
            const Heading = position === index ? "h1" : "h2";
            return (
              <div key={product.slug} className="shop-hero-slide" data-product={product.slug} inert={position !== index}>
                <Link className="shop-hero-media" href={href} aria-label={`${t(product.name)} · ${t("제품 보기")}`} draggable={false}>
                  <span className="shop-hero-photo">
                    <Image
                      src={product.campaign.banner}
                      alt=""
                      fill
                      draggable={false}
                      sizes="(max-width: 700px) 170vw, 100vw"
                      quality={85}
                      priority={position === initialIndex}
                    />
                  </span>
                </Link>
                <div className="shop-hero-content shop-width">
                  <Heading>
                    <span className="shop-kicker">{t(getStoreCategory(product.category).name)}</span>
                    <span className="shop-hero-title">{locale === "ko" ? product.name : t(product.campaign.title)}</span>
                  </Heading>
                  <p className="shop-hero-description">{t(product.campaign.line)}</p>
                  <div className="shop-actions">
                    <Link className="shop-button" href={href}>{t("제품 보기")} <ArrowRight size={17} /></Link>
                    <a className="shop-text-link" href={shopProductUrl(product)}>{t("네이버 구매")} <ArrowUpRight size={17} /></a>
                  </div>
                </div>
              </div>
            );
          })}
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
      </div>
    </section>
  );
}

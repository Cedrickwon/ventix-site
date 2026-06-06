"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProductVisual } from "@/components/ProductVisual";
import type { Product } from "@/lib/products";

type HeroCarouselProps = {
  initialIndex?: number;
  products: Product[];
};

export function HeroCarousel({ initialIndex = 0, products }: HeroCarouselProps) {
  const slides = useMemo(() => products.slice(0, 3), [products]);
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % slides.length;

      setActiveIndex(nextIndex);
      window.history.replaceState(null, "", `/?slide=${nextIndex + 1}`);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, slides.length]);

  const activeProduct = slides[activeIndex];

  function move(direction: -1 | 1) {
    const next = activeIndex + direction;
    const nextIndex = next < 0 ? slides.length - 1 : next % slides.length;

    setActiveIndex(nextIndex);
    window.history.replaceState(null, "", `/?slide=${nextIndex + 1}`);
  }

  function goToSlide(index: number) {
    setActiveIndex(index);
    window.history.replaceState(null, "", `/?slide=${index + 1}`);
  }

  return (
    <section
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-12 pt-10 text-center sm:pt-16"
      id="hero-carousel"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moss">
        BUILT FOR THE OUTDOORS
      </p>
      <h1 className="mx-auto mt-4 max-w-3xl text-5xl font-semibold leading-[1.05] text-ink sm:text-7xl">
        아웃도어의 기준을 만들다
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink/65">
        Ventix는 가족 캠핑의 준비와 휴식을 단정하게 만드는 실용적인 장비를
        제안합니다.
      </p>

      <div className="mt-7 flex items-center justify-center gap-3">
        <Link
          href={`/products/${activeProduct.slug}`}
          className="relative z-10 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
        >
          더 알아보기
        </Link>
        <Link
          href={`/contact?product=${activeProduct.slug}`}
          className="relative z-10 rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-forest hover:bg-white"
        >
          구매하기
        </Link>
      </div>

      <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-lg sm:aspect-[21/9]">
        {slides.map((product, index) => {
          const offset = index - activeIndex;

          return (
            <Link
              aria-label={`${product.name} 상세 보기`}
              className={`group absolute inset-0 block overflow-hidden rounded-lg text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 ${
                index === activeIndex
                  ? "pointer-events-auto z-10 opacity-100"
                  : "pointer-events-none opacity-70"
              }`}
              href={`/products/${product.slug}`}
              key={product.slug}
              style={{ transform: `translateX(${offset * 100}%)` }}
            >
              <ProductVisual
                product={product}
                className="h-full transform-gpu rounded-lg transition duration-500 ease-out group-hover:scale-[1.015] group-hover:brightness-105 group-active:scale-[0.985]"
              />
            </Link>
          );
        })}
        <div className="absolute inset-x-4 top-1/2 z-30 flex -translate-y-1/2 justify-between">
          <Link
            aria-label="이전 제품"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/75 text-xl font-semibold text-ink shadow-soft backdrop-blur transition hover:bg-white"
            href={`/?slide=${
              activeIndex === 0 ? slides.length : activeIndex
            }#hero-carousel`}
            onClick={(event) => {
              event.stopPropagation();
              move(-1);
            }}
          >
            ‹
          </Link>
          <Link
            aria-label="다음 제품"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/75 text-xl font-semibold text-ink shadow-soft backdrop-blur transition hover:bg-white"
            href={`/?slide=${((activeIndex + 1) % slides.length) + 1}#hero-carousel`}
            onClick={(event) => {
              event.stopPropagation();
              move(1);
            }}
          >
            ›
          </Link>
        </div>
        <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 gap-1 rounded-full bg-white/70 p-1 backdrop-blur">
          {slides.map((product, index) => (
            <Link
              aria-label={`${product.name} 보기`}
              className="grid h-8 w-9 place-items-center rounded-full transition hover:bg-white/60"
              href={`/?slide=${index + 1}#hero-carousel`}
              key={product.slug}
              onClick={(event) => {
                event.stopPropagation();
                goToSlide(index);
              }}
            >
              <span
                className={`h-2.5 rounded-full transition ${
                  index === activeIndex ? "w-7 bg-forest" : "w-2.5 bg-ink/25"
                }`}
              />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">
          {activeProduct.category}
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-ink">
          {activeProduct.name}
        </h2>
        <p className="mx-auto mt-3 max-w-xl leading-7 text-ink/65">
          {activeProduct.description}
        </p>
      </div>
    </section>
  );
}

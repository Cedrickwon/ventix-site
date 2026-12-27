"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowUpRight, Check, ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { smartStore, storeCategories } from "@/lib/store";
import CN from "country-flag-icons/react/3x2/CN";
import KR from "country-flag-icons/react/3x2/KR";
import US from "country-flag-icons/react/3x2/US";
import JP from "country-flag-icons/react/3x2/JP";
import { languages, locales, translator, type Locale } from "@/lib/shop-i18n";

const flags = { ko: KR, zh: CN, en: US, ja: JP };

export function ShopNavigation({ locale, changeLocaleAction }: {
  locale: Locale;
  changeLocaleAction: (locale: Locale) => Promise<void>;
}) {
  const t = translator(locale);
  const Flag = flags[locale];
  const [pending, startTransition] = useTransition();
  const pathname = usePathname();
  const [panel, setPanel] = useState<"catalog" | "search" | "menu" | "language" | null>(null);
  const header = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const close = () => setPanel(null);

  useEffect(() => {
    if (!panel) return;
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setPanel(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        opener.current?.focus({ preventScroll: true });
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [panel]);

  function toggle(name: NonNullable<typeof panel>, button: HTMLButtonElement) {
    opener.current = button;
    setPanel(name === panel ? null : name);
  }

  function chooseLanguage(code: Locale) {
    close();
    opener.current?.focus({ preventScroll: true });
    if (code !== locale) startTransition(() => changeLocaleAction(code));
  }

  const categories = (
    <>
      <Link href="/products" onClick={close}>{t("전체 제품")}</Link>
      {storeCategories.map(({ id, name }) => (
        <Link href={`/products?category=${id}`} key={id} onClick={close}>{t(name)}</Link>
      ))}
    </>
  );
  const sections = (
    <>
      <Link href="/#best" onClick={close}>{t("베스트")}</Link>
      <a href={pathname === "/" ? "#videos" : "/#videos"} onClick={close}>{t("영상 가이드")}</a>
      <Link aria-current={pathname === "/about" ? "page" : undefined} href="/about" onClick={close}>{t("브랜드")}</Link>
      <Link aria-current={pathname === "/contact" ? "page" : undefined} href="/contact" onClick={close}>{t("고객지원")}</Link>
    </>
  );

  return (
    <header ref={header} className="shop-header" onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="shop-width shop-header-inner">
        <Link href="/" onClick={close} aria-label={t("Ventix 홈")} className="shop-header-logo">
          Ventix
        </Link>
        <nav className="shop-top-nav" aria-label={t("주 메뉴")}>
          <div className="shop-catalog">
            <button type="button" aria-expanded={panel === "catalog"} onClick={(event) => toggle("catalog", event.currentTarget)}>
              {t("제품")} <ChevronDown size={15} />
            </button>
            {panel === "catalog" && <div className="shop-dropdown">{categories}</div>}
          </div>
          {sections}
        </nav>
        <div className="shop-header-actions">
          <button type="button" onClick={(event) => toggle("search", event.currentTarget)} aria-expanded={panel === "search"} aria-label={t("상품 검색")} title={t("상품 검색")}>
            {panel === "search" ? <X size={22} /> : <Search size={22} />}
          </button>
          <a className="shop-header-store" href={smartStore} aria-label={t("네이버 스마트스토어")} title={t("네이버 스마트스토어")}>
            <ShoppingBag size={21} /><span>{t("스마트스토어")}</span><ArrowUpRight className="shop-desktop-icon" size={15} />
          </a>
          <button className="shop-menu-toggle" aria-label={t("메뉴")} type="button" aria-expanded={panel === "menu"} onClick={(event) => toggle("menu", event.currentTarget)}>
            {panel === "menu" ? <X size={23} /> : <Menu size={23} />}
          </button>
          <div className="shop-language">
            <button
              type="button"
              className="shop-language-toggle"
              title={t("언어 선택")}
              aria-label={`${t("언어 선택")}: ${languages[locale]}`}
              aria-expanded={panel === "language"}
              aria-busy={pending}
              onClick={(event) => toggle("language", event.currentTarget)}
            >
              <Flag className="shop-flag" aria-hidden="true" />
              <ChevronDown size={14} />
            </button>
            {panel === "language" && (
              <div className="shop-dropdown shop-languages" role="group" aria-label={t("언어 선택")}>
                {locales.map((code) => {
                  const OptionFlag = flags[code];
                  return (
                    <button
                      key={code}
                      type="button"
                      lang={code}
                      aria-pressed={locale === code}
                      onClick={() => chooseLanguage(code)}
                    >
                      <OptionFlag className="shop-flag" aria-hidden="true" />
                      {languages[code]}
                      {locale === code && <Check size={16} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      {panel === "menu" && <nav className="shop-mobile-menu shop-width" aria-label={t("모바일 메뉴")}>{categories}{sections}</nav>}
      {panel === "search" && (
        <form className="shop-width shop-header-search" role="search" action="/products">
          <input type="search" aria-label={t("상품 검색")} name="q" autoFocus maxLength={100} placeholder={t("제품명으로 검색")} />
          <button aria-label={t("검색")} type="submit"><Search size={21} /></button>
        </form>
      )}
    </header>
  );
}

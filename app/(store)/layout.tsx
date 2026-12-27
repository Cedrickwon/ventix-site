import { getLocale, setLocale } from "@/lib/shop-locale";
import { translator } from "@/lib/shop-i18n";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ShopNavigation } from "@/components/ShopNavigation";
import { ShopContactLinks } from "@/components/ShopContactLinks";
import { ShopSellerDialog, ShopSellerLink } from "@/components/ShopSellerDialog";
import { youtubeChannel } from "@/lib/store";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./store.css";

export const metadata = { other: { google: "notranslate" } };

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const t = translator(locale);
  const seller = (
    <div className="shop-seller">
      <dl>
        <div><dt>{t("상호명")}</dt><dd lang="ko">벤틱스</dd></div>
        <div><dt>{t("대표자")}</dt><dd lang="ko">권기검, 김은봉</dd></div>
        <div><dt>{t("사업자등록번호")}</dt><dd>208-22-27245</dd></div>
        <div><dt>{t("통신판매업 신고번호")}</dt><dd lang="ko">2025-부천소사-0665</dd></div>
        <div><dt>{t("사업장 주소")}</dt><dd lang="ko">경기도 부천시 소사구 부광로 228, 620호</dd></div>
      </dl>
      <ShopContactLinks locale={locale} />
    </div>
  );
  return (
    <div className="shop-shell" translate="no">
      <ShopNavigation locale={locale} changeLocaleAction={setLocale} />
      {children}
      <footer className="shop-footer">
        <div className="shop-width">
          <Link className="shop-wordmark" href="/">VENTIX</Link>
          <nav aria-label={t("하단 메뉴")}>
            <Link href="/about">{t("브랜드")}</Link>
            <Link href="/contact">{t("고객지원")}</Link>
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer">YouTube <ArrowUpRight size={15} /></a>
            <ShopSellerLink>{t("판매자 정보")}</ShopSellerLink>
          </nav>
          <p>© 2027 VENTIX KOREA.</p>
          <section id="seller-info" aria-label={t("판매자 정보")}>{seller}</section>
        </div>
      </footer>
      <ShopSellerDialog title={t("판매자 정보")} closeLabel={t("닫기")}>
        {seller}
      </ShopSellerDialog>
    </div>
  );
}

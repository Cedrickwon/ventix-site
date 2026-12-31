import { getLocale } from "@/lib/shop-locale";
import { translator } from "@/lib/shop-i18n";
import { ArrowUpRight } from "lucide-react";
import { ShopContactLinks } from "@/components/ShopContactLinks";
import { ShopSellerLink } from "@/components/ShopSellerDialog";
import { smartStore } from "@/lib/store";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = translator(locale);
  return {
    title: locale === "ko" ? "고객지원 · 제품 문의, 배송 및 교환 안내" : t("고객지원"),
    description: t("구매하신 상품의 문의, 배송 및 교환 안내는 벤틱스 스마트스토어에서 확인하실 수 있습니다."),
    alternates: { canonical: "/contact" }
  };
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = translator(locale);
  const resources = [
    { label: "상품 및 주문 문의", description: "구매하신 상품의 문의, 배송 및 교환 안내는 벤틱스 스마트스토어에서 확인하실 수 있습니다.", href: smartStore, action: "스마트스토어 열기" },
    { label: "공지사항", description: "스토어의 최신 배송 및 운영 공지를 확인하세요.", href: `${smartStore}/notice?cp=1`, action: "공지사항 보기" }
  ];

  return (
    <main className="shop-width shop-interior">
      <section className="shop-copy">
        <h1>{t("고객지원")}</h1>
        <ShopContactLinks locale={locale} />
        <p>{t("평일 10:00~17:00 · 점심시간 12:30~13:30 · 주말 및 공휴일 휴무")}</p>
        <ul className="shop-copy-list">
          {resources.map((resource) => (
            <li key={resource.label}>
              <h2>{t(resource.label)}</h2>
              <p>{t(resource.description)}</p>
              <a className="shop-text-link mt-2" href={resource.href}>{t(resource.action)} <ArrowUpRight size={17} /></a>
            </li>
          ))}
          <li>
            <h2>{t("판매자 정보")}</h2>
            <p>{t("벤틱스 스토어의 판매자 정보와 연락처를 확인하세요.")}</p>
            <ShopSellerLink className="shop-text-link mt-2">{t("판매자 정보 보기")}</ShopSellerLink>
          </li>
        </ul>
      </section>
    </main>
  );
}

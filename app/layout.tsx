import type { Metadata } from "next";
import { getLocale } from "@/lib/shop-locale";
import { translator } from "@/lib/shop-i18n";
import { siteUrl } from "@/lib/store";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = translator(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: locale === "ko" ? "벤틱스 에어텐트와 캠핑용품 | VENTIX KOREA 공식 홈페이지" : `VENTIX | ${t("벤틱스 아웃도어")}`,
      template: locale === "ko" ? "%s | 벤틱스 VENTIX" : "%s | VENTIX"
    },
    description: locale === "ko"
      ? "벤틱스(VENTIX KOREA) 공식 홈페이지에서 케이브데이즈 17.2와 제이씨하우스 8.0 에어텐트, 에어베이스 에어매트를 살펴보세요. 제품별 사양과 텐트 수납 영상을 확인하세요."
      : t("벤틱스 공식 웹사이트. 에어텐트, 캠핑 에어매트와 아웃도어 장비를 만나보세요.")
  };
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={await getLocale()}>
      <body>
        {children}
      </body>
    </html>
  );
}

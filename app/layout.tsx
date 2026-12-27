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
      default: locale === "ko" ? "벤틱스 VENTIX 공식 홈페이지 | 에어텐트와 캠핑용품" : `VENTIX | ${t("벤틱스 아웃도어")}`,
      template: locale === "ko" ? "%s | 벤틱스 VENTIX" : "%s | VENTIX"
    },
    description: t("벤틱스 공식 웹사이트. 에어텐트, 캠핑 에어매트와 아웃도어 장비를 만나보세요.")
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

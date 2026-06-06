import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ventix | 가족 캠핑을 위한 실용적인 장비",
  description:
    "Ventix는 한국 가족 캠핑 사용자를 위한 고급스럽고 실용적인 캠핑 장비 브랜드입니다."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

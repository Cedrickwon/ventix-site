import { Mail, Phone } from "lucide-react";
import { translator, type Locale } from "@/lib/shop-i18n";

export function ShopContactLinks({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const email = "ckwon1988@gmail.com";
  const phone = "02-6053-3303";

  return (
    <address className="shop-contact-links" aria-label={t("고객지원")}>
      <a href="tel:+82260533303">
        <Phone size={16} aria-hidden="true" />
        <span className="sr-only">{t("고객센터 전화")}: </span>
        {locale === "ko" ? phone : "+82 2-6053-3303"}
      </a>
      <a href={`mailto:${email}`}>
        <Mail size={16} aria-hidden="true" />
        <span className="sr-only">{t("이메일")}: </span>
        {email}
      </a>
    </address>
  );
}

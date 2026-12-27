import { cookies } from "next/headers";
import { locales, type Locale } from "./shop-i18n";

export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get("ventix-lang")?.value;
  return locales.find((code) => code === value) ?? "ko";
}

export async function setLocale(locale: Locale) {
  "use server";
  if (!locales.includes(locale)) return;
  (await cookies()).set("ventix-lang", locale, {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365
  });
}

import { getLocale } from "@/lib/shop-locale";
import { translator } from "@/lib/shop-i18n";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ShopSellerLink } from "@/components/ShopSellerDialog";
import { stories } from "./story";

export async function generateMetadata() {
  const story = stories[await getLocale()];
  return { title: story.title, description: story.promise, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = translator(locale);
  const story = stories[locale];
  return (
    <main className="shop-width shop-interior">
      <article className="shop-story">
        <p className="shop-kicker">VENTIX · {story.title}</p>
        <h1>{story.headline}</h1>
        <p>{story.opening}</p>
        <p>{story.invitation}</p>
        <p className="shop-story-question">{story.question}</p>
        <p>{story.cost}</p>
        <p>{story.delay}</p>
        <p><strong>{story.empathy}</strong></p>
        <p>{story.founding}</p>
        <p>{story.quality}</p>
        <p>{story.value}</p>
        <p>{story.promise}</p>
        <p className="shop-story-signature" lang="en">
          <strong>VENTIX</strong>
          BUILT FOR THE OUTDOORS
        </p>
        <div className="shop-actions">
          <Link className="shop-button" href="/products">{t("제품 둘러보기")} <ArrowRight size={17} /></Link>
          <ShopSellerLink className="shop-button shop-button-outline">{t("판매자 정보")}</ShopSellerLink>
        </div>
      </article>
    </main>
  );
}

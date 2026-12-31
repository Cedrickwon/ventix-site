import { getLocale } from "@/lib/shop-locale";
import { translator } from "@/lib/shop-i18n";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ShopSellerLink } from "@/components/ShopSellerDialog";
import { stories } from "./story";

export async function generateMetadata() {
  const locale = await getLocale();
  const story = stories[locale];
  if (locale === "ko") {
    return {
      title: { absolute: "벤틱스코리아 브랜드 스토리 | VENTIX KOREA" },
      description: "장비값이 부담돼 첫 캠핑을 미루는 분들을 위해 벤틱스를 시작했습니다. 처음 써도 쉽게 설치할 수 있는 에어텐트부터 편히 잠들 수 있는 매트까지, 벤틱스가 생각하는 좋은 캠핑 장비를 소개합니다.",
      alternates: { canonical: "/about" }
    };
  }
  return { title: story.title, description: story.promise, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = translator(locale);
  const story = stories[locale];
  return (
    <main className="shop-width shop-interior">
      <article className="shop-story">
        <p className="shop-kicker">{locale === "ko" ? "벤틱스코리아 · VENTIX KOREA" : "VENTIX"} · {story.title}</p>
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

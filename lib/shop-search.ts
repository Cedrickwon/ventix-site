import { translator, type Locale } from "./shop-i18n";
import type { StoreProduct, storeCategories } from "./store";

type Category = (typeof storeCategories)[number];

const catalogCopy = {
  tents: {
    title: "에어텐트 비교 · 케이브데이즈 17.2와 제이씨하우스 8.0",
    description: "벤틱스 에어텐트를 비교해 보세요. 거실과 침실을 따로 쓰려면 케이브데이즈 17.2, 320 × 250cm 크기의 텐트를 찾는다면 제이씨하우스 8.0을 추천합니다. 펜타쉴터는 다섯 면을 모두 열 수 있습니다."
  },
  camping: {
    title: "캠핑용품 · 에어매트, 에어소파, 에어베개",
    description: "텐트 안에 놓을 침구와 가구를 골라보세요. 높이 35cm의 에어베이스 에어매트, 커버를 분리해 쓸 수 있는 에어베개와 전동펌프가 내장된 에어소파를 소개합니다."
  },
  accessories: {
    title: "에어텐트 액세서리 · 압축가방과 D링 스트랩",
    description: "에어텐트 압축가방은 텐트 모델에 맞춰, D링 스트랩은 에어폴대 지름에 맞춰 선택하세요. 제품별 크기와 호환 정보를 확인할 수 있습니다."
  }
} satisfies Record<Category["id"], { title: string; description: string }>;

export function catalogHeading(locale: Locale, category?: Category) {
  const t = translator(locale);
  if (!category) return t("전체 제품");
  return locale === "ko" ? `벤틱스 ${category.name}` : t(category.name);
}

export function catalogInfo(locale: Locale, category?: Category) {
  if (locale === "ko") {
    return category ? catalogCopy[category.id] : {
      title: "전체 제품 · 에어텐트와 캠핑용품",
      description: "벤틱스 에어텐트, 에어매트, 에어소파와 액세서리를 한눈에 살펴보세요. 제품별 크기와 구성품을 확인하고 네이버 스마트스토어에서 구매할 수 있습니다."
    };
  }
  return {
    title: catalogHeading(locale, category),
    description: translator(locale)("벤틱스 에어텐트, 캠핑 에어매트, 에어베개와 액세서리를 둘러보세요.")
  };
}

// Keep Korean summaries on the page and in its metadata in sync.
// Other storefront languages use the existing translated catalog copy.
const productCopy: Record<string, { title: string; description: string }> = {
  "cave-days-17-2": {
    title: "케이브데이즈 17.2 바닥 분리형 에어텐트",
    description: "벤틱스 케이브데이즈 17.2는 거실과 침실을 나눠 쓸 수 있는 면혼방 에어텐트입니다. 거실 바닥을 분리하면 신발을 신고 드나들 수 있습니다."
  },
  "jc-house-8-0": {
    title: "제이씨하우스 8.0 면혼방 에어텐트",
    description: "벤틱스 제이씨하우스 8.0은 바닥 크기가 320 × 250cm인 면혼방 에어텐트입니다. 날씨에 따라 메쉬창과 투명 TPU 창을 활용할 수 있습니다."
  },
  "penta-shelter": {
    title: "펜타쉴터 오각형 에어텐트",
    description: "벤틱스 펜타쉴터는 다섯 면의 문을 모두 열 수 있는 오각형 에어텐트입니다. 최고 높이는 280cm이며 천장에는 탈부착식 TPU 창이 3개 있습니다."
  },
  "airbase-mat": {
    title: "에어베이스 35cm 캠핑 에어매트",
    description: "벤틱스 에어베이스는 높이 35cm의 캠핑 에어매트입니다. 텐트 안쪽 너비에 맞춰 더블(140cm)과 트리플(180cm) 중에서 선택하세요."
  },
  "airbeam-d-ring": {
    title: "에어텐트용 에어빔 D링 스트랩",
    description: "벤틱스 에어빔 D링 스트랩을 에어폴대에 감아 텐트 안에 고리를 추가하세요. 스트랩 길이는 65cm이며 지름 15~17cm의 에어폴대에 맞습니다."
  },
  "camping-air-sofa": {
    title: "전동펌프 내장 캠핑 에어소파",
    description: "벤틱스 캠핑 에어소파는 등받이와 팔걸이가 있어 편하게 기대어 쉴 수 있습니다. 내장 전동펌프나 수동 주입구로 공기를 넣을 수 있습니다."
  },
  "camping-air-pillow": {
    title: "커버 분리형 캠핑 에어베개",
    description: "벤틱스 캠핑 에어베개는 크기가 46 × 35cm로 캠핑과 여행에 챙기기 좋습니다. 5mm 스펀지가 들어 있는 커버는 따로 분리할 수 있습니다."
  },
  "air-tent-compression-bag": {
    title: "에어텐트 압축가방 · 8.0 및 17.2 전용 압축백",
    description: "벤틱스 에어텐트 압축백은 텐트를 접어 보관하거나 옮길 때 쓰는 가방입니다. 제이씨하우스 8.0과 케이브데이즈 17.2는 각각 전용 사이즈를 선택하세요."
  }
};

export function productInfo(product: StoreProduct, locale: Locale) {
  const copy = locale === "ko" && productCopy[product.slug];
  if (copy) return copy;
  const t = translator(locale);
  return { title: t(product.name), description: t(product.description) };
}

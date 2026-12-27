export const siteUrl = "https://www.ventixkorea.com";
export const smartStore = "https://smartstore.naver.com/ventix";
export const youtubeChannel = "https://www.youtube.com/@Ventix-kr";

export const storeCategories = [
  { id: "tents", name: "에어텐트", english: "AIR TENTS" },
  { id: "camping", name: "캠핑용품", english: "CAMPING GEAR" },
  { id: "accessories", name: "액세서리", english: "ACCESSORIES" }
] as const;

type CategoryId = (typeof storeCategories)[number]["id"];

export type StoreProduct = {
  slug: string;
  naverId: string;
  name: string;
  category: CategoryId;
  description: string;
  image: string;
  thumbnail?: string;
  campaign?: {
    banner: string;
    title: string;
    line: string;
  };
  hero?: string;
  featureImage?: string;
};

export const storeProducts: readonly StoreProduct[] = [
  {
    slug: "cave-days-17-2",
    naverId: "13821792701",
    name: "케이브데이즈 17.2",
    category: "tents",
    description: "바닥을 분리할 수 있는 면 소재 에어텐트.",
    image: "/ventix/cave-days.webp",
    hero: "/ventix/cave-days-hero.webp",
    campaign: {
      banner: "/ventix/cave-days-studio.webp",
      title: "CAVE DAYS 17.2",
      line: "바닥 분리형 면 에어텐트, 케이브데이즈 17.2"
    }
  },
  {
    slug: "jc-house-8-0",
    naverId: "11734378254",
    name: "제이씨하우스 8.0",
    category: "tents",
    description: "캠핑의 쉼터가 되어주는 제이씨하우스 면 에어텐트.",
    image: "/ventix/jc-house.webp",
    hero: "/ventix/jc-house-hero.webp",
    campaign: {
      banner: "/ventix/jc-house-studio.webp",
      title: "JC HOUSE 8.0",
      line: "자연 속 작은 집, 제이씨하우스 면 에어텐트"
    }
  },
  {
    slug: "penta-shelter",
    naverId: "13448365014",
    name: "펜타쉴터",
    category: "tents",
    description: "제이씨하우스 라인의 펜타쉴터 에어텐트.",
    image: "/ventix/penta.webp",
    thumbnail: "/ventix/penta-studio.webp",
    hero: "/ventix/penta-hero.webp"
  },
  {
    slug: "airbeam-d-ring",
    naverId: "13069796963",
    name: "에어빔 D링 스트랩",
    category: "accessories",
    description: "에어텐트의 에어빔에 사용하는 D형 고리 스트랩.",
    image: "/ventix/d-ring.webp"
  },
  {
    slug: "airbase-mat",
    naverId: "13767478930",
    name: "에어베이스 에어매트",
    category: "camping",
    description: "이중공간지 구조의 35cm 캠핑 에어매트.",
    image: "/ventix/airbase.webp",
    hero: "/ventix/airbase-hero.webp",
    campaign: {
      banner: "/ventix/airbase-studio.webp",
      title: "AIR BASE",
      line: "35cm 높이의 편안함, 에어베이스 에어매트"
    }
  },
  {
    slug: "camping-air-sofa",
    naverId: "12332631163",
    name: "캠핑 에어소파",
    category: "camping",
    description: "등받이와 팔걸이가 있는 올리브 컬러의 캠핑 에어소파.",
    image: "/ventix/air-sofa.webp"
  },
  {
    slug: "camping-air-pillow",
    naverId: "13643244405",
    name: "캠핑 에어베개",
    category: "camping",
    description: "캠핑과 여행에 챙기기 좋은 휴대용 커버형 에어베개.",
    image: "/ventix/pillow.webp",
    featureImage: "/ventix/pillow-hero.webp"
  },
  {
    slug: "air-tent-compression-bag",
    naverId: "13661304387",
    name: "에어텐트 압축백",
    category: "accessories",
    description: "에어텐트의 보관과 이동을 위한 압축 가방.",
    image: "/ventix/compression-bag.webp"
  }
];

export const campaignProducts = ["jc-house-8-0", "airbase-mat", "cave-days-17-2"].flatMap((slug) => {
  const product = storeProducts.find((item) => item.slug === slug);
  return product?.campaign ? [{ ...product, campaign: product.campaign }] : [];
});

export function shopProductUrl(product: StoreProduct) {
  return `${smartStore}/products/${product.naverId}`;
}

export function getStoreCategory(id: CategoryId) {
  return storeCategories.find((category) => category.id === id)!;
}

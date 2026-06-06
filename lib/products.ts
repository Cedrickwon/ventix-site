export type Product = {
  slug: string;
  name: string;
  category: string;
  price: string;
  tagline: string;
  description: string;
  detail: string;
  specs: string[];
  palette: "forest" | "sand" | "clay" | "night" | "moss" | "sky" | "sunset";
};

export const products: Product[] = [
  {
    slug: "line-table",
    name: "라인 테이블",
    category: "캠핑 테이블",
    price: "₩189,000",
    tagline: "가볍게 펼치고, 단단하게 머무는 테이블.",
    description: "가족 식사와 커피 타임을 모두 담는 슬림 접이식 테이블입니다.",
    detail:
      "라인 테이블은 차 안 공간을 덜 차지하도록 얇게 접히며, 상판은 생활 흠집과 오염에 강한 무광 마감으로 완성했습니다. 아이와 함께 쓰는 주말 캠핑에서도 흔들림 없이 안정적인 사용감을 제공합니다.",
    specs: ["2단 높이 조절", "방수 무광 상판", "접이식 알루미늄 프레임"],
    palette: "forest"
  },
  {
    slug: "calm-chair",
    name: "캄 체어",
    category: "캠핑 의자",
    price: "₩129,000",
    tagline: "오래 앉아도 편안한 낮은 휴식.",
    description: "등을 부드럽게 받쳐주는 패밀리 캠핑용 로우 체어입니다.",
    detail:
      "캄 체어는 낮은 시야와 편안한 등받이 각도로 불멍, 독서, 아이 돌봄까지 자연스럽게 이어집니다. 통기성 좋은 원단과 안정적인 다리 구조로 사계절 캠핑에 어울립니다.",
    specs: ["넓은 등받이", "생활 방수 원단", "전용 수납백 포함"],
    palette: "sunset"
  },
  {
    slug: "shade-tarp",
    name: "쉐이드 타프",
    category: "타프",
    price: "₩268,000",
    tagline: "햇빛은 부드럽게, 공간은 넓게.",
    description: "가족 사이트를 여유롭게 감싸는 미니멀 렉타 타프입니다.",
    detail:
      "쉐이드 타프는 강한 햇살을 낮추고 갑작스러운 비에도 대응하도록 균형 잡힌 코팅 원단을 사용했습니다. 설치 라인을 단순화해 캠핑 초보 가족도 빠르게 그늘을 만들 수 있습니다.",
    specs: ["UV 차단 코팅", "강화 웨빙 라인", "심플 컬러 스트랩"],
    palette: "sky"
  },
  {
    slug: "stack-box",
    name: "스택 박스",
    category: "수납함",
    price: "₩79,000",
    tagline: "정리된 장비가 만드는 여유.",
    description: "차량 적재와 사이트 정리를 동시에 돕는 모듈형 수납 박스입니다.",
    detail:
      "스택 박스는 서로 안정적으로 쌓이는 구조와 넓은 손잡이로 이동이 편합니다. 테이블 옆, 텐트 안, 차량 트렁크 어디에 두어도 군더더기 없는 인상을 유지합니다.",
    specs: ["적층 고정 홈", "라벨 슬롯", "간이 스툴 사용 가능"],
    palette: "clay"
  },
  {
    slug: "pitch-kit",
    name: "피치 키트",
    category: "텐트 액세서리",
    price: "₩58,000",
    tagline: "설치를 더 빠르고 정확하게.",
    description: "펙, 가이라인, 텐션 장비를 하나로 정리한 설치 키트입니다.",
    detail:
      "피치 키트는 텐트와 타프 설치에 필요한 작은 장비를 한 번에 꺼낼 수 있도록 구성했습니다. 가족 캠핑의 시작과 철수를 더 조용하고 단정하게 만들어줍니다.",
    specs: ["하드 펙 12개", "반사 가이라인", "롤업 파우치"],
    palette: "night"
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

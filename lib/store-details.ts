export type DetailImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  productId?: string;
};

type DetailBlock =
  | DetailImage
  | { pair: [DetailImage, DetailImage] }
  | { heading: string; text?: string }
  | "videos"
  | "naver-video"
  | "bag-sizes";

export type StoreDetails = {
  specs: readonly (readonly [label: string, value: string])[];
  body: readonly DetailBlock[];
};

function photo(file: string, width: number, height: number, alt: string, productId?: string): DetailImage {
  return { src: `/ventix/details/${file}`, width, height, alt, productId };
}

export const storeDetails: Record<string, StoreDetails> = {
  "jc-house-8-0": {
    specs: [
      ["설치 크기", "320 × 250 × 225 cm"],
      ["수납 크기", "75 × 50 × 50 cm"],
      ["무게", "텐트 32 kg, 기타 구성품 10 kg"],
      ["외피", "면 35%, 폴리에스터 65%"],
      ["바닥", "PVC 550 g"],
      ["창 구성", "메쉬, 면혼방, TPU"]
    ],
    body: [
      "videos",
      photo("jc-house-8-0/02.jpg", 848, 848, "제이씨하우스 8.0 Pro 그레이"),
      photo("jc-house-8-0/03.jpg", 848, 636, "위에서 본 그레이 텐트"),
      photo("jc-house-8-0/04.jpg", 848, 636, "앞면과 측면"),
      photo("jc-house-8-0/05.jpg", 848, 887, "그레이와 카키 천장창 수량 안내"),
      photo("jc-house-8-0/06.jpg", 848, 1517, "벤틱스 쇼룸 안내"),
      { heading: "옵션별 구성품 안내" },
      photo("jc-house-8-0/07.jpg", 848, 1972, "8.0 Pro 기본 구성품과 타프 옵션"),
      photo("jc-inside.jpg", 848, 636, "전면을 열고 바라본 내부"),
      photo("jc-house-8-0/09.jpg", 848, 394, "타프 양면 체결 방법"),
      photo("jc-house-8-0/10.jpg", 848, 636, "텐트와 타프 연결 모습"),
      { heading: "※ 기본 구성: 측면 TPU 창 2개", text: "※ 타프 + 텐트 동시 장착 시 총 4개 필요" },
      photo("service-9.gif", 848, 288, "배송 안내"),
      photo("service-10.gif", 848, 288, "무상 A/S 안내"),
      photo("service-11.gif", 848, 288, "제품 상세 안내"),
      photo("jc-house-8-0/14.jpg", 848, 1091, "무상 서비스 기간과 적용 범위"),
      photo("jc-layout.jpg", 848, 2291, "메쉬문, TPU문과 타프 조합 9가지"),
      photo("jc-house-8-0/16.gif", 568, 320, "텐트 설치 과정"),
      photo("jc-house-8-0/17.jpg", 848, 447, "여러 동을 연결한 모습"),
      "naver-video",
      photo("jc-house-8-0/18.jpg", 848, 252, "벤틱스 추천 구성품"),
      { pair: [
        photo("jc-house-8-0/19.jpg", 430, 257, "PVC 그라운드 시트", "12460958224"),
        photo("jc-house-8-0/20.jpg", 430, 257, "보조 에어폴대", "12716444211")
      ] },
      { pair: [
        photo("jc-house-8-0/21.jpg", 430, 255, "부품 가방", "12211060510"),
        photo("jc-house-8-0/22.jpg", 430, 255, "D링", "13069796963")
      ] },
      { pair: [
        photo("jc-house-8-0/23.jpg", 430, 257, "에어소파", "12332631163"),
        photo("jc-house-8-0/24.jpg", 430, 257, "에어매트", "12675416503")
      ] },
      { pair: [
        photo("jc-house-8-0/25.jpg", 430, 256, "레인커버", "13622399261"),
        photo("jc-house-8-0/26.jpg", 430, 256, "타프", "12716949633")
      ] },
      { pair: [
        photo("jc-house-8-0/27.jpg", 430, 256, "탈부착 메쉬 및 TPU 스킨문", "12733332282"),
        photo("jc-house-8-0/28.jpg", 430, 256, "TPU 창")
      ] },
      { heading: "레인커버 신규 출시" },
      { pair: [
        photo("jc-house-8-0/29.jpg", 848, 636, "레인커버 장착 모습"),
        photo("jc-house-8-0/30.jpg", 848, 636, "레인커버 스트링 고정 모습")
      ] },
      photo("jc-house-8-0/31.jpg", 848, 848, "레인커버 크기"),
      photo("jc-house-8-0/32.jpg", 848, 1250, "좌식 전용 그라운드시트 크기 및 체결 방식"),
      photo("jc-house-8-0/33.jpg", 848, 468, "에어폴대 원단"),
      photo("jc-house-8-0/34.jpg", 848, 477, "내부 천장창"),
      photo("jc-house-8-0/35.jpg", 848, 2246, "지름 17cm 에어폴대와 연결 부위"),
      photo("jc-house-8-0/36.jpg", 848, 1131, "원단 시험 결과"),
      photo("jc-house-8-0/37.jpg", 848, 424, "보험 가입 안내"),
      photo("jc-house-8-0/38.jpg", 848, 483, "타프 설치 예시"),
      photo("jc-house-8-0/39.jpg", 848, 477, "베이지 측면"),
      photo("jc-house-8-0/40.jpg", 848, 636, "위에서 본 텐트"),
      photo("jc-tarp.jpg", 848, 636, "호숫가에 설치한 그레이 타프"),
      photo("jc-house-8-0/42.jpg", 848, 688, "출입문 정면"),
      photo("jc-house-8-0/43.gif", 568, 320, "텐트 안쪽 전경"),
      photo("jc-house-8-0/44.jpg", 848, 789, "A/S 전용 가방 안내"),
      photo("jc-house-8-0/45.jpg", 848, 10903, "에어컨 홀과 수납 포켓, 출입문과 창문 구조"),
      photo("jc-house-8-0/46.jpg", 848, 573, "고정 밴드와 SBS 지퍼"),
      photo("jc-features.jpg", 848, 4376, "감압밸브, 고리, 웨빙 스트랩과 연통홀"),
      photo("jc-house-8-0/48.jpg", 848, 565, "산속에 설치한 텐트 측면"),
      photo("jc-house-8-0/49.jpg", 848, 476, "타프를 열어 놓은 모습"),
      photo("jc-house-8-0/50.jpg", 848, 1470, "면혼방 원단 구성"),
      photo("jc-house-8-0/51.gif", 426, 320, "원단 위 빗물"),
      photo("jc-house-8-0/52.jpg", 848, 321, "블랙코팅 타프"),
      photo("jc-house-8-0/53.gif", 568, 320, "타프 차광 시연"),
      photo("jc-house-8-0/54.jpg", 848, 318, "타프 자외선 차단 안내"),
      photo("jc-house-8-0/55.jpg", 848, 1719, "원단 시험 성적서"),
      photo("jc-house-8-0/56.jpg", 848, 4756, "설치 크기와 침실, 전실 배치도"),
      photo("jc-house-8-0/57.jpg", 848, 2171, "블랙코팅 관련 주의 사항"),
      photo("jc-house-8-0/58.jpg", 848, 3254, "8.0과 8.0 Pro의 타프, 창문, 가방 차이"),
      photo("jc-house-8-0/59.jpg", 848, 852, "8.0 본체 기본 구성품"),
      photo("jc-house-8-0/60.jpg", 848, 1059, "8.0 재질과 설치 및 포장 규격"),
      photo("jc-house-8-0/61.jpg", 848, 789, "지퍼 체결과 분리 시작 위치"),
      photo("jc-house-8-0/62.jpg", 848, 4324, "수납 방법과 구매 전 확인 사항, 교환 및 반품 안내"),
      photo("jc-house-8-0/63.jpg", 848, 848, "벤틱스 고객센터 안내")
    ]
  },
  "airbase-mat": {
    specs: [
      ["더블", "140 × 200 cm (6.6 kg)"],
      ["트리플", "180 × 200 cm"],
      ["구성", "매트, 수납가방"],
      ["구조", "이중공간지 드롭스티치"],
      ["높이", "35 cm"]
    ],
    body: [
      { heading: "4차 예약 주문 안내", text: "안녕하세요. 벤틱스입니다.\n\n벤틱스 에어매트에 보내주신 관심과 성원에 감사드립니다. 4차 예약 주문분의 발송 지연으로 불편을 드려 죄송합니다.\n\n현재 4차 예약 판매가 진행 중이며, 출고 예정 일정은 아래와 같습니다.\n\n2인용 : 12월 22일 ~ 23일\n3인용 : 12월 29일 ~ 30일\n\n입고 및 통관 일정에 따라 출고일이 달라질 수 있으며, 준비된 수량이 소진되면 예약 판매가 조기 마감될 수 있습니다.\n\n감사합니다." },
      photo("airbase-mat/02.jpg", 848, 296, "포토 리뷰 적립 안내"),
      photo("airbase-mat/03.jpg", 848, 394, "상하단 이중공간지 원단 색상 변경 안내"),
      "videos",
      photo("airbase-mat/04.jpg", 848, 809, "공기 밸브의 올바른 사용법"),
      photo("airbase-mat/05.gif", 430, 250, "밸브 개폐 시연"),
      photo("airbase-mat/06.jpg", 848, 1325, "에어베이스 매트 야외 사용 예시"),
      photo("airbase-mat/07.jpg", 848, 1831, "매트의 흔들림과 수납에 대한 질문"),
      photo("airbase-mat/08.jpg", 848, 651, ""),
      photo("airbase-mat/09.jpg", 848, 1252, "에어베이스 35cm 제품 소개"),
      photo("airbase-mat/10.jpg", 848, 2529, "매트의 구조와 주요 특징 다섯 가지"),
      photo("airbase-mat/11.jpg", 848, 954, "전용 수납가방"),
      photo("airbase-mat/12.jpg", 848, 641, "야외에서 본 두 가지 매트"),
      photo("airbase-mat/13.jpg", 848, 641, "매트 높이 비교"),
      photo("airbase-mat/14.jpg", 848, 296, "촬영 이미지 관련 안내"),
      photo("airbase-mat/15.jpg", 848, 1751, "이중공간지 내부 구조"),
      photo("airbase-mat/16.gif", 516, 300, "내부 연결 구조와 단면"),
      photo("airbase-mat/17.jpg", 848, 1458, "원단 시험 성적서"),
      photo("airbase-mat/18.jpg", 848, 641, "에어베이스 측면 로고"),
      photo("airbase-mat/19.jpg", 848, 641, "매트 모서리와 옆면"),
      photo("airbase-mat/20.jpg", 848, 1029, "일반 에어매트와의 구조 비교"),
      photo("airbase-mat/21.jpg", 848, 1302, "72시간 누기 테스트"),
      photo("airbase-mat/22.jpg", 848, 641, "말아서 수납한 매트"),
      photo("airbase-mat/23.jpg", 848, 1625, "35cm 높이와 매트 단면"),
      photo("airbase-mat/24.jpg", 848, 557, "텐트 안에서 사용하는 에어베이스"),
      photo("airbase-mat/25.jpg", 848, 655, "잔디 위에 펼친 크기 비교"),
      photo("airbase-mat/26.jpg", 848, 777, "텐트 안 설치 예시"),
      photo("airbase-mat/27.jpg", 848, 1177, "드롭스티치 구조"),
      photo("airbase-mat/28.jpg", 848, 296, "벤틱스"),
      photo("airbase-mat/29.gif", 640, 360, "에어베이스 측면과 표면"),
      photo("airbase-mat/30.gif", 848, 148, ""),
      photo("airbase-mat/31.jpg", 848, 641, "텐트 바닥에 설치한 모습"),
      photo("airbase-mat/32.jpg", 848, 641, "매트 표면 디테일"),
      photo("airbase-mat/33.jpg", 848, 641, "공기 밸브 확대"),
      photo("airbase-mat/34.jpg", 848, 804, "더블 무게 6.6kg"),
      photo("airbase-mat/35.jpg", 848, 1380, "더블과 트리플 사이즈, 원단과 구성품"),
      photo("airbase-mat/36.jpg", 848, 1234, "사용 전 확인 사항"),
      photo("airbase-mat/37.jpg", 848, 1499, "소재와 제작에 따른 표면 특성"),
      photo("airbase-mat/38.jpg", 848, 1078, "공기 주입 방법"),
      photo("airbase-mat/39.jpg", 848, 967, "공기 배출 방법"),
      photo("airbase-mat/40.jpg", 848, 1472, "자주 묻는 질문"),
      photo("airbase-mat/41.jpg", 848, 386, "품질보증 안내"),
      photo("airbase-mat/42.jpg", 848, 887, "벤틱스 고객센터 안내")
    ]
  },
  "cave-days-17-2": {
    specs: [
      ["설치 크기", "480 × 360 × 230 cm"],
      ["측면 높이", "170 cm"],
      ["텐트 무게", "52 kg"],
      ["타프 무게", "10 kg"],
      ["포장 크기", "90 × 60 × 53 cm / 60 × 33 × 33 cm"],
      ["외피", "면 35%, 폴리에스터 65%"],
      ["바닥", "분리형 PVC"],
      ["창 구성", "메쉬, 면혼방 스킨"],
      ["색상", "그레이, 카키"],
      ["제조국", "중국"],
      ["제조 / 수입", "벤틱스(OEM) / 벤틱스"]
    ],
    body: [
      "videos",
      photo("cave-days-17-2/02.jpg", 848, 1372, "케이브데이즈 17.2 사전예약 안내"),
      { heading: "VENTIX NEW SERIES", text: "벤틱스에서 새롭게 선보이는 신규 시리즈 제품입니다.\n\n현재 제품 샘플 제작이 완료되었으며, 전체적인 디자인과 사이즈, 소재는 최종 출시 제품과 동일합니다.\n\n단, 제품의 완성도를 더욱 높이기 위해 일부 디테일과 마감 사양은 변경될 수 있습니다.\n\n변경 및 개선 예정 사항\n· 지퍼 색상 변경 (실버 → 블랙)\n· 디테일 및 마감 부분 개선\n구매 시 참고 부탁드립니다." },
      photo("cave-days-17-2/03.jpg", 848, 265, "포토 리뷰 적립 안내"),
      photo("service-9.gif", 848, 288, "배송 안내"),
      photo("service-10.gif", 848, 288, "무상 A/S 안내"),
      photo("service-11.gif", 848, 288, "제품 상세 안내"),
      photo("cave-days-17-2/07.jpg", 848, 4054, "케이브데이즈 외관과 타프 및 탈부착 파티션"),
      photo("cave-days-17-2/08.jpg", 848, 1123, "우레탄 창 추가 구매 옵션"),
      photo("cave-airbeam.jpg", 848, 2124, "에어폴대와 연결부"),
      photo("cave-days-17-2/10.jpg", 848, 5326, "텐트 전경과 측면 높이 170cm"),
      photo("cave-days-17-2/11.gif", 848, 493, "측면 공간 비교"),
      photo("cave-interior.jpg", 848, 4188, "내부 공간과 작은 물건 수납 포켓, 천장 고리"),
      photo("cave-days-17-2/13.jpg", 848, 6928, "벨크로, TPU 창과 실내 공간 활용"),
      photo("cave-days-17-2/14.gif", 430, 337, "텐트 구조와 공기 주입 방식"),
      photo("cave-days-17-2/15.jpg", 848, 2731, "전면 메쉬와 지퍼, 감압밸브"),
      photo("cave-days-17-2/16.jpg", 848, 5166, "감압밸브와 고리, 스트랩과 연통홀"),
      photo("cave-days-17-2/17.jpg", 848, 1849, "지름 16cm 에어컨 홀"),
      photo("cave-days-17-2/18.jpg", 848, 2339, "환기구, TPU 창, 바닥과 파티션 등 세부 구조"),
      photo("cave-days-17-2/19.gif", 848, 654, "전면 바닥 탈부착 시연"),
      photo("cave-days-17-2/20.gif", 848, 477, "설치 및 공간 구성 예시"),
      photo("cave-days-17-2/21.jpg", 848, 4806, "면혼방 원단과 시험 성적서"),
      photo("cave-days-17-2/22.jpg", 848, 9011, "블랙코팅 타프 안내, 텐트 치수와 침실 배치"),
      photo("cave-days-17-2/23.jpg", 848, 5643, "기본 구성품과 타프 구성품, A/S 안내"),
      photo("cave-days-17-2/24.jpg", 848, 3796, "수납 방법과 구매 전 주의 사항 및 교환 규정"),
      photo("cave-days-17-2/25.jpg", 848, 1796, "교환 및 반품 제한, 배송과 고객센터 안내")
    ]
  },
  "penta-shelter": {
    specs: [
      ["바닥 면적", "15.5 m²"],
      ["한 변 / 대각선", "300 cm / 482 cm"],
      ["최고 높이", "280 cm"],
      ["에어폴대 지름", "17 cm"],
      ["천장창", "탈부착식 TPU 창 3개"]
    ],
    body: [
      photo("penta-shelter/02.jpg", 848, 633, "펜타쉴터 사전예약 및 기본 구성"),
      { heading: "옵션 고민 끝, 전부 포함 풀세트", text: "더는 옵션 때문에 고민하지 마세요！\n필요한 구성, 모두 담았습니다！\n추가 구매 없이 바로 사용 가능" },
      photo("penta-shelter/03.jpg", 848, 690, "출입문, 타프, 바닥과 설치 구성품"),
      { heading: "1. 5면 풀 도어 구성", text: "상황에 따라 자유롭게 개방\n8.0 / 8.0 Pro / 9.7 / 17.2 등 연결 가능\n(연결 커넥터 별도 필요)" },
      photo("penta-shelter/04.jpg", 848, 690, "출입문 5개 위치"),
      { heading: "2. TPU 천장창 3개 포함", text: "빛과 개방감을 동시에\n자연광 유입 + 개방감 극대화\n(메쉬창 탈부착 불가)" },
      photo("penta-shelter/05.jpg", 848, 636, "안쪽에서 바라본 천장창"),
      { heading: "3. PVC 550g 탈부착 텐트바닥", text: "오염 방지 + 습기 차단\n탈부착 가능 / 상황에 따라 선택 사용" },
      photo("penta-shelter/06.jpg", 848, 636, "바닥 설치 모습"),
      { heading: "4. 블랙코팅 타프 기본 포함", text: "비와 바람까지 한 번에 대비\n우천 시 방수 / 외부 바람 차단 / 보온 효과" },
      photo("penta-shelter/07.jpg", 848, 636, "타프를 씌운 외관"),
      { heading: "5. 설치에 필요한 모든 구성 포함", text: "수동 펌프 / 팩 / 스트링 끈 / 기타 구성품\n별도 구매 필요 없음" },
      photo("penta-shelter/08.jpg", 848, 636, "위에서 본 펜타쉴터"),
      { heading: "펜타쉴터 천장 모습", text: "고정고리가 많음" },
      photo("penta-shelter/09.jpg", 848, 636, "천장 고리"),
      { heading: "탈부착 TPU창", text: "(메쉬창은 탈부착 불가능)" },
      photo("penta-shelter/10.jpg", 848, 636, "TPU 창과 메쉬창"),
      { heading: "메쉬창 가림막 오픈" },
      photo("penta-shelter/11.jpg", 848, 636, "가림막을 연 창"),
      { heading: "연통홀", text: "필요 시 원형으로 타공하여 사용 가능합니다.\n(총 2군데 있음)" },
      photo("penta-shelter/12.jpg", 848, 636, "연통홀 위치"),
      { heading: "든든한 17cm 에어폴대 적용", text: "벤틱스 기존 모델과 동일한 사이즈로 안정성을 한층 더 강화했습니다" },
      photo("penta-airbeam.jpg", 848, 565, "에어폴대 연결 구조"),
      { heading: "X형 탈부착 메쉬", text: "내부에서도 개폐 가능하여 우천 시 외부로 나가지 않아도 편리하게 사용 가능합니다" },
      photo("penta-shelter/14.jpg", 848, 636, "안쪽에서 본 메쉬문"),
      photo("penta-shelter/15.jpg", 848, 636, "측면 메쉬문"),
      photo("penta-shelter/16.jpg", 848, 636, "정면 출입구"),
      { heading: "3면 메쉬문 장착", text: "천장창까지 개방하면 뛰어난 개방감을 느낄 수 있습니다" },
      photo("penta-shelter/17.jpg", 848, 636, "메쉬문 설치 모습"),
      { heading: "5개 도어 전체 개방", text: "압도적인 개방감" },
      photo("penta-inside.jpg", 848, 636, "천장창 개방"),
      photo("penta-shelter/19.jpg", 848, 636, "내부에서 본 전경"),
      photo("penta-open.jpg", 848, 636, "도어를 모두 연 모습"),
      photo("penta-shelter/21.jpg", 848, 636, "메쉬문을 닫은 모습"),
      photo("penta-shelter/22.jpg", 848, 636, "펜타쉴터 외관"),
      { heading: "제품 사이즈", text: "본 제품은 샘플 입고 후 간단 촬영된 이미지입니다.\n상세페이지는 추후 순차적으로 업데이트될 예정입니다." },
      photo("penta-size.jpg", 848, 690, "펜타쉴터의 한 변과 대각선, 벽면과 천장 높이")
    ]
  },
  "camping-air-sofa": {
    specs: [
      ["설치 크기", "165 × 80 × 80 cm"],
      ["무게", "9.5 kg"],
      ["소재", "옥스포드 1000D, PVC, ABS"],
      ["공기 주입", "내장형 전동펌프, 수동 주입구"],
      ["색상", "카키"]
    ],
    body: [
      photo("camping-air-sofa/02.jpg", 848, 2663, "에어소파 야외 사용 모습과 특징"),
      photo("sofa-pump.jpg", 848, 3564, "내장형 전동 펌프 버튼 사용법"),
      photo("camping-air-sofa/04.gif", 516, 240, "공기 주입 시연"),
      photo("camping-air-sofa/05.jpg", 848, 2240, "내장 펌프 위치와 인증 정보"),
      photo("sofa-valve.jpg", 848, 1913, "수동 공기 주입구와 이중 밸브"),
      photo("sofa-fabric.jpg", 848, 4194, "후면 손잡이와 지퍼, 커버 소재"),
      photo("camping-air-sofa/08.jpg", 848, 5198, "쿠션 구조, 실내외 사용 예시, 하중 및 시험 안내"),
      photo("camping-air-sofa/09.jpg", 848, 2366, "에어소파 구성품, 치수와 재질 및 품질보증")
    ]
  },
  "camping-air-pillow": {
    specs: [
      ["크기", "46 × 35 cm"],
      ["소재", "옥스포드 1000D, 패브릭 PVC"],
      ["커버", "분리형, 5 mm 스펀지 내장"],
      ["색상", "카키, 탄, 베이지, 블랙"],
      ["구성", "에어베개, 베개 커버"]
    ],
    body: [
      photo("camping-air-pillow/02.jpg", 848, 1229, "벤틱스 휴대용 에어베개 네 가지 색상"),
      photo("camping-air-pillow/03.jpg", 848, 542, "소파에서의 사용 예시"),
      photo("camping-air-pillow/04.jpg", 848, 1302, "에어베개의 장점 네 가지"),
      photo("pillow-valve.jpg", 848, 986, "밸브로 공기를 넣고 빼는 방법"),
      photo("camping-air-pillow/06.jpg", 848, 483, "배송 혜택"),
      photo("pillow-wash.jpg", 848, 1430, "커버 분리와 세탁 방법"),
      photo("camping-air-pillow/08.gif", 688, 344, "커버를 벗기는 과정"),
      photo("pillow-set.jpg", 848, 592, "커버와 에어베개 구성"),
      photo("pillow-layers.jpg", 848, 661, "5mm 스펀지 내장 커버 단면"),
      photo("camping-air-pillow/11.jpg", 848, 592, "1000D 원단"),
      photo("camping-air-pillow/12.jpg", 848, 237, "휴대 및 수납 방식"),
      photo("camping-air-pillow/13.gif", 848, 427, "에어베개 수납 과정"),
      photo("camping-air-pillow/14.jpg", 848, 495, "에어베개 재질, 크기와 색상")
    ]
  },
  "airbeam-d-ring": {
    specs: [
      ["호환 에어폴대", "지름 15–17 cm"],
      ["길이", "65 cm"],
      ["폭", "2.5 cm"],
      ["고리 형태", "D형"]
    ],
    body: [
      photo("airbeam-d-ring/01.jpg", 848, 394, "지름 15–17cm 에어폴대에 호환되는 D형 스트랩"),
      photo("strap-size.jpg", 848, 99, "길이 65cm, 폭 2.5cm"),
      photo("airbeam-d-ring/03.jpg", 848, 848, "에어빔에 연결한 D링 스트랩 세 가지 색상")
    ]
  },
  "air-tent-compression-bag": {
    specs: [
      ["8.0 전용 크기", "85 × 60 × 50 cm"],
      ["17.2 전용 크기", "107 × 60 × 53 cm"],
      ["무게", "약 1 kg (8.0 전용 기준)"],
      ["소재", "210D 나일론, TPU 코팅"],
      ["잠금 방식", "방수 지퍼"],
      ["색상", "블랙"]
    ],
    body: [
      { heading: "L사이즈 예약 판매 안내", text: "안녕하세요. 벤틱스입니다.\n\n벤틱스 압축가방에 보내주신 관심과 성원에 감사드립니다.\n\n현재 L사이즈 출시 특가 69,000원에 예약 판매 중이며, 특가 종료 후 판매가는 79,000원으로 인상될 예정입니다.\n\n압축가방은 1월 28일 공장 출고 예정이며, 설 연휴 전 국내 발송을 목표로 하고 있습니다.\n\n다만, 생산 및 입고, 통관 일정이 지연될 경우 설 연휴 이후(23일 전후) 발송될 수 있으니 구매 시 참고 부탁드립니다.\n\n감사합니다." },
      photo("air-tent-compression-bag/02.jpg", 848, 2194, "에어텐트 압축 전후 부피 비교"),
      photo("air-tent-compression-bag/03.jpg", 848, 197, ""),
      photo("air-tent-compression-bag/04.jpg", 848, 1086, "압축백으로 캠핑 장비 수납하기"),
      photo("air-tent-compression-bag/05.jpg", 848, 197, "8.0 본체 압축 수납 테스트"),
      photo("air-tent-compression-bag/06.gif", 516, 270, "압축 수납 시연"),
      photo("air-tent-compression-bag/07.gif", 848, 641, "압축 전과 후 비교"),
      photo("air-tent-compression-bag/08.jpg", 848, 99, ""),
      photo("bag-handle.jpg", 848, 1366, "웨빙 손잡이와 내부 보강 구조"),
      photo("air-tent-compression-bag/08.jpg", 848, 99, ""),
      photo("air-tent-compression-bag/11.jpg", 848, 592, "손잡이 인장 시험"),
      photo("air-tent-compression-bag/12.gif", 516, 270, "손잡이 인장 시험 과정"),
      photo("air-tent-compression-bag/13.jpg", 848, 345, "텐트 8.0 본체 수납 후 시험"),
      photo("air-tent-compression-bag/14.gif", 516, 300, "손잡이 사용 예시"),
      photo("air-tent-compression-bag/03.jpg", 848, 197, ""),
      photo("bag-layers.jpg", 848, 3070, "나일론과 TPU 코팅, 방수 지퍼"),
      "bag-sizes",
      photo("bag-size.jpg", 848, 789, "8.0 전용 압축백의 크기와 수납 예시"),
      photo("air-tent-compression-bag/03.jpg", 848, 197, ""),
      photo("air-tent-compression-bag/08.jpg", 848, 99, ""),
      photo("air-tent-compression-bag/20.jpg", 848, 1181, "상단 벤틱스 로고 표시 위치"),
      photo("air-tent-compression-bag/03.jpg", 848, 197, ""),
      photo("air-tent-compression-bag/22.jpg", 848, 887, "8.0 전용 압축백 사양과 소재"),
      photo("air-tent-compression-bag/03.jpg", 848, 197, ""),
      photo("air-tent-compression-bag/24.jpg", 848, 2221, "교환과 반품, 배송 및 고객센터 안내")
    ]
  }
};

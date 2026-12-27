import type { Locale } from "@/lib/shop-i18n";

type Story = {
  title: string;
  headline: string;
  opening: string;
  invitation: string;
  question: string;
  cost: string;
  delay: string;
  empathy: string;
  founding: string;
  quality: string;
  value: string;
  promise: string;
};

export const stories: Record<Locale, Story> = {
  ko: {
    title: "브랜드 스토리",
    headline: "좋은 캠핑 장비가 꼭 비쌀 필요는 없습니다.",
    opening: "캠핑을 좋아하는 우리는 좋은 캠핑장을 발견하면 함께 가고 싶은 사람부터 떠올립니다.",
    invitation: "아직 캠핑을 해 본 적 없는 친구에게 주말에 같이 가자고 하면, 이런 대답이 돌아오곤 합니다.",
    question: "“나도 가 보고 싶은데, 장비값이 만만치 않더라.”",
    cost: "텐트 하나만 있으면 될 줄 알았는데, 매트와 침낭까지 장바구니에 담고 나면 생각했던 예산을 훌쩍 넘깁니다.",
    delay: "그렇게 ‘이번 주말’에 가려던 첫 캠핑이 ‘언젠가’로 미뤄집니다.",
    empathy: "같은 캠퍼로서 우리도 그 망설임을 잘 압니다.",
    founding: "장비값이 부담돼 첫 캠핑을 미루는 분들이 조금 더 쉽게 떠날 수 있도록 벤틱스를 설립했습니다.",
    quality: "처음 써 보는 사람도 쉽게 설치할 수 있는 텐트, 낯선 곳에서도 편히 잠들 수 있는 매트.",
    value: "처음 산 장비를 몇 해가 지나도 잘 쓰고 있다면, 그게 우리가 생각하는 진짜 가성비입니다.",
    promise: "벤틱스는 누구나 가벼운 마음으로 캠핑을 시작할 수 있도록 오래 쓸 수 있는 좋은 장비를 합리적인 가격에 선보입니다."
  },
  zh: {
    title: "品牌故事",
    headline: "好的露营装备，不一定要贵。",
    opening: "我们热爱露营。每次发现一处好营地，最先想到的就是想和谁一起去。",
    invitation: "可当我们邀请从没露营过的朋友周末一起出发时，常听到这样一句话：",
    question: "“我也想去，可买齐装备得花不少钱。”",
    cost: "原以为买顶帐篷就能出发，等把床垫和睡袋也放进购物车，才发现总价早已超出预算。",
    delay: "就这样，第一次露营从“这周末”变成了“以后有机会再说”。",
    empathy: "同为露营爱好者，我们也懂这份犹豫。",
    founding: "我们创立 VENTIX，就是想让那些因为装备价格而一再推迟首次露营的人，也能轻松出发。",
    quality: "新手也能轻松搭起的帐篷，换个地方也能睡得安稳的床垫。",
    value: "如果第一次买的装备，几年后依然用得顺手，这就是我们心中的高性价比。",
    promise: "VENTIX 用合理的价格提供经得起长久使用的好装备，让每个人都能轻松开启第一次露营。"
  },
  en: {
    title: "Our Story",
    headline: "Good camping gear doesn’t have to be expensive.",
    opening: "We love camping. Whenever we find a great campsite, we think of the friends we’d love to take along.",
    invitation: "When we invite someone who’s never been camping to join us for the weekend, we often hear the same thing.",
    question: "“I’d love to go, but the gear costs so much.”",
    cost: "At first, you think you’ll just need a tent. Then you add a mattress and a sleeping bag to your cart, and suddenly you’re well over budget.",
    delay: "That first trip slips from “this weekend” to “someday.”",
    empathy: "As fellow campers, we know that hesitation well.",
    founding: "We founded VENTIX to make that first trip possible for people who’ve been putting it off because of the cost of gear.",
    quality: "A tent you can pitch on your first try. A mattress that helps you sleep well away from home.",
    value: "When you’re still happily using that first set of gear years later, that’s what we call good value.",
    promise: "At VENTIX, we make lasting gear at fair prices so anyone can give camping a try."
  },
  ja: {
    title: "ブランドストーリー",
    headline: "良いキャンプ道具が、高価である必要はありません。",
    opening: "キャンプが大好きな私たちは、素敵なキャンプ場を見つけると、まず一緒に行きたい人の顔を思い浮かべます。",
    invitation: "まだキャンプをしたことのない友人を週末のキャンプに誘うと、こんな答えが返ってくることがあります。",
    question: "「行ってみたいけど、道具を揃えるのにお金がかかるよね。」",
    cost: "テントさえあればと思っていたのに、マットや寝袋までカートに入れると、予算を大きく超えてしまう。",
    delay: "そうして、初めてのキャンプが「今週末」から「いつか」に変わってしまいます。",
    empathy: "同じキャンパーとして、私たちにもその迷いがよくわかります。",
    founding: "道具の値段が気になって初めてのキャンプを先延ばしにしている方にも、もっと気軽に出かけてほしい。そんな思いで VENTIX を立ち上げました。",
    quality: "初めてでも簡単に設営できるテント。慣れない場所でもぐっすり眠れるマット。",
    value: "最初に買った道具を何年たっても気に入って使えることに、私たちは値段以上の価値があると考えています。",
    promise: "誰もが気軽にキャンプを始められるように、VENTIX は長く使える良い道具を手頃な価格でお届けします。"
  }
};

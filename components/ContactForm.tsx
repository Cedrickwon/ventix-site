"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";

type ContactFormProps = {
  productName?: string;
  productSlug?: string;
};

export function ContactForm({ productName, productSlug }: ContactFormProps) {
  const router = useRouter();

  const defaultMessage = useMemo(() => {
    if (!productName) {
      return "";
    }

    return `${productName} 구매 가능 일정과 재고를 문의합니다.`;
  }, [productName]);

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const query = productSlug ? `?product=${productSlug}` : "";
        router.push(`/contact/thanks${query}`);
      }}
    >
      {productName ? (
        <div className="rounded-lg bg-stone px-4 py-3 text-sm font-medium text-forest">
          선택한 제품: {productName}
        </div>
      ) : null}
      <label className="grid gap-2 text-sm font-medium text-ink">
        이름
        <input
          className="rounded-lg border border-black/10 bg-stone px-4 py-3 outline-none focus:ring-2 focus:ring-forest"
          name="name"
          placeholder="홍길동"
          required
          type="text"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        이메일
        <input
          className="rounded-lg border border-black/10 bg-stone px-4 py-3 outline-none focus:ring-2 focus:ring-forest"
          name="email"
          placeholder="name@example.com"
          required
          type="email"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        문의 내용
        <textarea
          className="min-h-36 rounded-lg border border-black/10 bg-stone px-4 py-3 outline-none focus:ring-2 focus:ring-forest"
          defaultValue={defaultMessage}
          name="message"
          placeholder="관심 제품과 필요한 수량을 적어주세요."
          required
        />
      </label>
      <button
        className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink"
        type="submit"
      >
        문의 보내기
      </button>
    </form>
  );
}

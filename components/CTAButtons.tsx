import Link from "next/link";

type CTAButtonsProps = {
  learnHref: string;
  buyHref?: string;
};

export function CTAButtons({ learnHref, buyHref = "/contact" }: CTAButtonsProps) {
  return (
    <div className="mt-6 flex items-center justify-center gap-3">
      <Link
        href={learnHref}
        className="relative z-10 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
      >
        더 알아보기
      </Link>
      <Link
        href={buyHref}
        className="relative z-10 rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-forest hover:bg-white"
      >
        구매하기
      </Link>
    </div>
  );
}

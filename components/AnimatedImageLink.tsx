import Link from "next/link";
import type { Product } from "@/lib/products";
import { ProductVisual } from "@/components/ProductVisual";

type AnimatedImageLinkProps = {
  href: string;
  product: Pick<Product, "name" | "category" | "palette">;
  label: string;
  className?: string;
  visualClassName?: string;
};

export function AnimatedImageLink({
  href,
  product,
  label,
  className = "",
  visualClassName = "aspect-[4/3]"
}: AnimatedImageLinkProps) {
  return (
    <Link
      aria-label={label}
      className={`group block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 ${className}`}
      href={href}
    >
      <ProductVisual
        product={product}
        className={`${visualClassName} transform-gpu transition duration-500 ease-out group-hover:scale-[1.025] group-hover:brightness-105 group-active:scale-[0.975]`}
      />
    </Link>
  );
}

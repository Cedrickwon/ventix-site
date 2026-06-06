import type { Product } from "@/lib/products";

const paletteClass: Record<Product["palette"], string> = {
  forest: "from-[#26352c] via-[#65715c] to-[#d9d1c4]",
  sand: "from-[#ded6c7] via-[#a8ad9a] to-[#5b6454]",
  clay: "from-[#b16f4a] via-[#d9b28d] to-[#f0eee8]",
  night: "from-[#171816] via-[#465044] to-[#9aa38f]",
  moss: "from-[#66715a] via-[#b8b79e] to-[#f4f2ee]",
  sky: "from-[#174866] via-[#5e9fba] to-[#dbeef2]",
  sunset: "from-[#8d3f2e] via-[#d98952] to-[#f5d8aa]"
};

type ProductVisualProps = {
  product: Pick<Product, "name" | "category" | "palette">;
  priority?: boolean;
  className?: string;
};

export function ProductVisual({ product, className = "" }: ProductVisualProps) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${paletteClass[product.palette]} ${className}`}
      aria-label={`${product.name} placeholder image`}
      role="img"
    >
      <div className="absolute inset-x-[12%] bottom-[12%] h-[42%] rounded-[50%] bg-white/18 blur-3xl" />
      <div className="absolute left-[12%] top-[18%] h-[58%] w-[76%] rounded-[2rem] border border-white/25 bg-white/16 shadow-soft backdrop-blur-sm" />
      <div className="absolute bottom-[20%] left-[18%] right-[18%] h-[18%] rounded-full bg-ink/25 blur-xl" />
      <div className="absolute left-[23%] top-[33%] h-[28%] w-[54%] rounded-[1.4rem] border border-white/35 bg-white/30 shadow-soft" />
      <div className="absolute left-[28%] top-[61%] h-[18%] w-[3px] rotate-6 rounded-full bg-white/55" />
      <div className="absolute right-[28%] top-[61%] h-[18%] w-[3px] -rotate-6 rounded-full bg-white/55" />
      <div className="absolute bottom-6 left-6 rounded-full bg-white/70 px-4 py-2 text-xs font-medium text-ink backdrop-blur">
        {product.category}
      </div>
    </div>
  );
}

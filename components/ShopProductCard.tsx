import { translator, type Locale } from "@/lib/shop-i18n";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getStoreCategory, type StoreProduct } from "@/lib/store";

export function ShopProductCard({ product, locale }: { product: StoreProduct; locale: Locale }) {
  const t = translator(locale);
  return (
    <Link className="shop-product" href={`/products/${product.slug}`}>
      <div className="shop-product-image" data-product={product.slug} data-studio={Boolean(product.campaign)}>
        <Image
          src={product.campaign?.banner ?? product.thumbnail ?? product.image}
          alt=""
          fill
          sizes={product.campaign ? "(max-width: 700px) 94vw, 54vw" : "(max-width: 700px) 48vw, 24vw"}
        />
      </div>
      <div className="shop-product-info">
        <p className="shop-product-category">{t(getStoreCategory(product.category).name)}</p>
        <h3>{t(product.name)}</h3>
        <ArrowUpRight size={20} aria-hidden="true" />
      </div>
    </Link>
  );
}

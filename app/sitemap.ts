import type { MetadataRoute } from "next";
import { siteUrl, storeProducts } from "@/lib/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/contact", "/products", ...storeProducts.map(({ slug }) => `/products/${slug}`)];
  return paths.map((path) => ({ url: siteUrl + path }));
}

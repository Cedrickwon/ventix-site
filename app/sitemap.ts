import type { MetadataRoute } from "next";
import { siteUrl, storeCategories, storeProducts } from "@/lib/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/contact", "/products",
    ...storeCategories.map(({ id }) => `/products?category=${id}`),
    ...storeProducts.map(({ slug }) => `/products/${slug}`)
  ];
  return paths.map((path) => ({ url: siteUrl + path }));
}

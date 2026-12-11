import type { MetadataRoute } from "next";
import { families, products } from "@/content/products";
import { site } from "@/content/site";

// Written once at build time into out/ (static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/produkte/", "/ueber-uns/", "/kontakt/", "/impressum/", "/datenschutz/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "/" ? 1 : 0.5 })),
    ...families.map((f) => ({ url: `${site.url}/produkte/${f.slug}/`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${site.url}/produkt/${p.slug}/`, priority: 0.9 })),
  ];
}

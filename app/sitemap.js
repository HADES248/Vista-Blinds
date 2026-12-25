import { products } from "../lib/products";
import { SITE_URL } from "../lib/site";

export default function sitemap() {
  const pages = [
    { url: `${SITE_URL}/window-blinds`, priority: 1 },
    ...Object.keys(products).map((slug) => ({ url: `${SITE_URL}/product/${slug}`, priority: 0.8 })),
  ];
  return pages.map((p) => ({ ...p, lastModified: new Date() }));
}
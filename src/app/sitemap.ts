import { hizmetler } from "@/content/hizmetler";
import { SABIT_YOLLAR, sitemapOlustur } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap() {
  return sitemapOlustur([...SABIT_YOLLAR, ...hizmetler.map((h) => `/hizmetler/${h.slug}`)]);
}

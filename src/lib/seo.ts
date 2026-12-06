// SEO yardımcıları (M4): site adresi, sayfa metadata'sı, LocalBusiness JSON-LD, sitemap ve robots.
// Firma bilgisi tek kaynaktan (content/firma.ts) gelir; JSON-LD, iletişim sayfası ve GBP aynı bilgiyi gösterir.
import type { Metadata, MetadataRoute } from "next";
import { firma } from "@/content/firma";

// shortcut: alan adı henüz alınmadı; alınınca buradaki varsayılanı değiştirin ya da derlemede SITE_URL verin.
export const SITE_URL = (process.env.SITE_URL ?? "https://www.kuralpandekorasyon.com").replace(/\/+$/, "");

// Tek URL biçimi: sonda "/" (next.config trailingSlash ile aynı).
export function yolUrl(yol: string): string {
  const temiz = "/" + yol.replace(/^\/+|\/+$/g, "");
  return SITE_URL + (temiz === "/" ? "/" : temiz + "/");
}

const VARSAYILAN_ACIKLAMA =
  "Ümraniye merkezli Kuralpan Dekorasyon: anahtar teslim ev tadilatı, iç mekan, dış cephe, çatı ve ticari alan yenileme. Ücretsiz keşif ve yazılı teklif.";

// layout.tsx için kök metadata.
export const varsayilanMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${firma.ad} | Ümraniye ve Anadolu Yakası tadilat`, template: `%s | ${firma.ad}` },
  description: VARSAYILAN_ACIKLAMA,
  applicationName: firma.ad,
  openGraph: { type: "website", locale: "tr_TR", siteName: firma.ad, url: yolUrl("/") },
  formatDetection: { telephone: true },
};

type SayfaSeo = {
  baslik: string; // şablon ekler: "<baslik> | Kuralpan Dekorasyon"
  aciklama: string;
  yol: string; // "/hizmetler/banyo-yenileme"
  gorsel?: string; // "/img/…-1280.webp" (metadataBase ile mutlak olur)
};

// Her sayfada: export const metadata = sayfaMetadata({ ... })
export function sayfaMetadata({ baslik, aciklama, yol, gorsel }: SayfaSeo): Metadata {
  const url = yolUrl(yol);
  return {
    title: baslik,
    description: aciklama,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: firma.ad,
      title: baslik,
      description: aciklama,
      url,
      ...(gorsel ? { images: [{ url: gorsel }] } : {}),
    },
  };
}

// schema.org GeneralContractor (LocalBusiness alt türü). Doğrulanmamış bilgi (posta kodu, çalışma saati, puan) yok.
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": yolUrl("/") + "#isletme",
    name: firma.ad,
    description: VARSAYILAN_ACIKLAMA,
    url: yolUrl("/"),
    telephone: firma.telefonHref.replace("tel:", ""),
    email: firma.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: firma.adres.sokak,
      addressLocality: firma.adres.ilce,
      addressRegion: firma.adres.il,
      addressCountry: firma.adres.ulke,
    },
    areaServed: firma.ilceler
      .filter((i) => i !== "Diğer")
      .map((i) => ({ "@type": "AdministrativeArea", name: `${i}, İstanbul` })),
    hasMap: firma.haritaHref,
  };
}

// <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdMetni(localBusinessJsonLd()) }} />
// "<" kaçırılır: metin içinde "</script>" olsa bile betik kapanmaz (Next json-ld rehberi).
export function jsonLdMetni(veri: object): string {
  return JSON.stringify(veri).replace(/</g, "\\u003c");
}

// Hizmet slug'ları dışındaki sabit sayfalar (site/PLAN.md "Sayfalar").
export const SABIT_YOLLAR = [
  "/",
  "/hakkimizda",
  "/hizmetler",
  "/projeler",
  "/sss",
  "/iletisim",
  "/kvkk",
  "/cerez-politikasi",
];

// app/sitemap.ts: export default () => sitemapOlustur([...SABIT_YOLLAR, ...hizmetYollari])
export function sitemapOlustur(yollar: string[]): MetadataRoute.Sitemap {
  return yollar.map((yol) => ({
    url: yolUrl(yol),
    changeFrequency: "monthly",
    priority: yol === "/" ? 1 : yol.startsWith("/hizmetler/") ? 0.8 : 0.6,
  }));
}

// app/robots.ts: export default robotsOlustur
export function robotsOlustur(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

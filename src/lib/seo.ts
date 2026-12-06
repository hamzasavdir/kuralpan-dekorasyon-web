// SEO yardımcıları (M4): site adresi, sayfa metadata'sı, LocalBusiness JSON-LD, sitemap ve robots.
// Firma bilgisi tek kaynaktan (content/firma.ts) gelir; JSON-LD, iletişim sayfası ve GBP aynı bilgiyi gösterir.
import type { Metadata, MetadataRoute } from "next";
import { bilinir, firma } from "@/content/firma";

// shortcut: alan adı henüz alınmadı; alınınca buradaki varsayılanı değiştirin ya da derlemede SITE_URL verin.
export const SITE_URL = (process.env.SITE_URL ?? "https://www.kuralpandekorasyon.com").replace(/\/+$/, "");

// Tek URL biçimi: sonda "/" (next.config trailingSlash ile aynı).
export function yolUrl(yol: string): string {
  const temiz = "/" + yol.replace(/^\/+|\/+$/g, "");
  return SITE_URL + (temiz === "/" ? "/" : temiz + "/");
}

// Hizmet bölgesi işletmesi: ziyaret edilecek ofis yok, sokak adresi ve ilçe yazılmaz; İstanbul'un tamamı eşit (kullanıcı).
const IL = firma.adres.il;

const VARSAYILAN_ACIKLAMA = `${firma.ad}, ${firma.kurulusYili}'den beri ${firma.hizmetBolgesi}nde anahtar teslim tadilat, iç mekan, dış cephe, çatı ve ticari alan yenileme yapar. Ücretsiz keşif ve yazılı teklif.`;

// Varsayılan paylaşım görseli (M3, 1200x630). Sayfa openGraph'ı kökü tamamen ezdiği için her sayfada açıkça verilir.
const OG_GORSEL = { url: "/img/og.jpg", width: 1200, height: 630, alt: firma.ad };

// layout.tsx için kök metadata.
export const varsayilanMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${firma.ad} | ${IL} ev ve iş yeri tadilatı`, template: `%s | ${firma.ad}` },
  description: VARSAYILAN_ACIKLAMA,
  applicationName: firma.ad,
  openGraph: { type: "website", locale: "tr_TR", siteName: firma.ad, url: yolUrl("/"), images: [OG_GORSEL] },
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
      images: [gorsel ? { url: gorsel } : OG_GORSEL],
    },
  };
}

// schema.org GeneralContractor (LocalBusiness alt türü). Sokak adresi, harita, posta kodu, puan yok;
// çalışma saati esnek olduğu için openingHours verilmez. TODO_KULLANICI değerleri atlanır.
export function localBusinessJsonLd() {
  const varsa = (v: string) => (bilinir(v) ? v : undefined); // undefined alanlar JSON'a yazılmaz
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": yolUrl("/") + "#isletme",
    name: firma.ad,
    description: VARSAYILAN_ACIKLAMA,
    url: yolUrl("/"),
    telephone: varsa(firma.telefonHref.replace("tel:", "")),
    email: varsa(firma.email),
    foundingDate: varsa(firma.kurulusYili),
    founder: bilinir(firma.kurucu) ? { "@type": "Person", name: firma.kurucu } : undefined,
    address: { "@type": "PostalAddress", addressLocality: IL, addressCountry: firma.adres.ulke },
    // shortcut: yalnız il; çevre iller (ör. Kocaeli) firma.ts'e liste olarak eklenince buraya eklenir.
    areaServed: [{ "@type": "City", name: IL }],
    sameAs: firma.instagram ? [firma.instagram] : undefined,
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

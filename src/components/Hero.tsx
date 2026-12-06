import type { ReactNode } from "react";
import { gorseller } from "@/content/gorseller";
import { HeroSlayt, type Slayt } from "./HeroSlayt";
import type { Gorsel } from "./Resim";

// Varsayılan slaytlar: her biri bir iş alanı. Dev kelime fotoğrafın üstünde durur (Instagram örneği, kullanıcı 2026-12-06).
const varsayilanSlaytlar: Slayt[] = [
  { gorsel: gorseller.hero, kelime: "İç mekan", etiket: "Anahtar teslim tadilat", href: "/hizmetler/anahtar-teslim-tadilat/" },
  { gorsel: gorseller["mutfak-yenileme"], kelime: "Mutfak", etiket: "Mutfak ve banyo yenileme", href: "/hizmetler/mutfak-yenileme/" },
  { gorsel: gorseller["dis-cephe-mantolama"], kelime: "Dış cephe", etiket: "Mantolama, boya, kaplama", href: "/hizmetler/dis-cephe-mantolama/" },
  { gorsel: gorseller["cati-tadilati"], kelime: "Çatı", etiket: "Kiremit, oluk, su yalıtımı", href: "/hizmetler/cati-tadilati/" },
  { gorsel: gorseller["ofis-tadilati"], kelime: "Ticari", etiket: "Ofis, mağaza, fabrika", href: "/hizmetler/ofis-tadilati/" },
];

/**
 * Ana sayfa ilk ekranı: ekranı kaplayan fotoğraf slaytı (01/05), fotoğraf üstünde dev kelime, altta h1 + eylemler.
 * Slaytlar 6 sn'de bir kendiliğinden geçer; fare üstündeyken, odaktayken ya da "hareketi azalt" açıkken durur.
 * `slaytlar` verilmezse yukarıdaki 5 iş alanı kullanılır. `gorsel` verilirse ilk slaydın fotoğrafı olur.
 * `maddeler` ve `gorselNotu` eski sürümden kaldı; yeni tasarımda gösterilmez (güven bilgisi TrustStrip'te).
 */
export function Hero({
  ust,
  baslik,
  metin,
  gorsel,
  slaytlar,
}: {
  /** Üst küçük satır, ör. "İstanbul ve çevresi". */
  ust?: string;
  /** Tek h1. */
  baslik: ReactNode;
  metin: ReactNode;
  maddeler?: readonly string[];
  gorsel?: Gorsel;
  gorselNotu?: { baslik: string; metin?: string };
  slaytlar?: Slayt[];
}) {
  const liste = slaytlar ?? varsayilanSlaytlar.map((s, i) => (i === 0 && gorsel ? { ...s, gorsel } : s));
  return <HeroSlayt ust={ust} baslik={baslik} metin={metin} slaytlar={liste} />;
}

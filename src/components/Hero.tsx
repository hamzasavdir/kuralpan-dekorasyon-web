import { ArrowRight, Check, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { firma } from "@/content/firma";
import { Button } from "./Button";
import { Resim, type Gorsel } from "./Resim";
import { kesifCta } from "./nav";

/**
 * Ana sayfa ilk ekranı: solda başlık + eylemler, sağda proje fotoğrafı.
 * Telefonda başlık ve "Ücretsiz keşif" ilk ekranda; fotoğraf altta.
 * `gorsel` yoksa marka renginde yer tutucu çıkar (gerçek fotoğraf gelene kadar).
 */
export function Hero({
  ust,
  baslik,
  metin,
  maddeler = [],
  gorsel,
  gorselNotu,
}: {
  /** Üst küçük satır, ör. "Ümraniye merkezli · İstanbul ve çevresi". */
  ust?: string;
  /** Tek h1. */
  baslik: ReactNode;
  metin: ReactNode;
  /** 2–4 kısa güven maddesi (yalnız doğrulanmış bilgi). */
  maddeler?: string[];
  gorsel?: Gorsel;
  /** Fotoğrafın köşesindeki küçük kart, ör. { baslik: "Kadıköy, daire tadilatı", metin: "Mutfak + banyo" }. */
  gorselNotu?: { baslik: string; metin?: string };
}) {
  return (
    <section className="relative overflow-hidden bg-tas-50">
      {/* Arka plan: hafif ölçü-çizgisi deseni (mimari çizim hissi). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,var(--color-tas-200)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-tas-200)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_70%)]"
      />
      <div className="kapsayici relative grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        <div>
          {ust && (
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-marka-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-marka-700">
              <span className="size-1.5 rounded-full bg-vurgu-500" aria-hidden />
              {ust}
            </p>
          )}
          <h1 className="text-[2.15rem] font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">{baslik}</h1>
          <p className="mt-5 max-w-xl text-lg text-tas-700 md:text-xl">{metin}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={kesifCta.href} varyant="vurgu" boy="lg">
              {kesifCta.ad}
              <ArrowRight className="size-5" aria-hidden />
            </Button>
            <Button href={firma.telefonHref} varyant="cizgi" boy="lg" ikon={<Phone className="size-5" aria-hidden />}>
              {firma.telefon}
            </Button>
          </div>
          {maddeler.length > 0 && (
            <ul className="mt-8 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {maddeler.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-[0.95rem] text-gece-700">
                  <Check className="mt-0.5 size-5 shrink-0 text-marka-600" aria-hidden />
                  {m}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-kart-ust lg:aspect-[5/6]">
            {gorsel ? (
              <Resim gorsel={gorsel} oncelikli sizes="(min-width: 1024px) 45vw, 100vw" className="size-full" />
            ) : (
              <YerTutucu />
            )}
          </div>
          {gorselNotu && (
            <div className="absolute -bottom-5 left-4 max-w-[16rem] rounded-2xl border border-tas-200 bg-white px-4 py-3 shadow-kart sm:left-6">
              <p className="text-sm font-semibold text-gece-900">{gorselNotu.baslik}</p>
              {gorselNotu.metin && <p className="text-sm text-tas-600">{gorselNotu.metin}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function YerTutucu() {
  return (
    <div
      role="img"
      aria-label="Proje fotoğrafı yakında"
      className="relative grid size-full place-items-center bg-gradient-to-br from-marka-600 via-marka-700 to-gece-900"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:40px_40px]"
      />
      <span className="relative font-baslik text-[7rem] font-extrabold text-white/90 leading-none">K</span>
    </div>
  );
}

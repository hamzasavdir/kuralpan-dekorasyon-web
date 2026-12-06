import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "./cn";

type Ton = "acik" | "tas" | "beyaz" | "koyu";

const tonlar: Record<Ton, string> = {
  acik: "bg-tas-50",
  tas: "bg-tas-100",
  beyaz: "bg-white",
  koyu: "bg-gece-900 text-white/80 [&_h2]:text-white [&_h3]:text-white",
};

/**
 * Sayfa bölümü: dikey boşluk + kapsayıcı + isteğe bağlı başlık bloğu.
 * `ust` küçük üst başlık (ör. "Hizmetler"), `baslik` h2, `giris` kısa paragraf.
 */
export function Section({
  id,
  ton = "acik",
  ust,
  baslik,
  giris,
  hizala = "sol",
  eylem,
  className,
  children,
}: {
  id?: string;
  ton?: Ton;
  ust?: string;
  baslik?: ReactNode;
  giris?: ReactNode;
  hizala?: "sol" | "orta";
  /** Başlığın sağında (masaüstü) ya da altında duran bağlantı/düğme, ör. "Tüm hizmetler". */
  eylem?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  const baslikVar = ust || baslik || giris;
  return (
    <section id={id} className={cn("py-20 md:py-28", tonlar[ton], className)}>
      <div className="kapsayici">
        {baslikVar && (
          <Reveal
            className={cn(
              "mb-10 flex flex-col gap-6 md:mb-14",
              hizala === "orta" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
            )}
          >
            <div className={cn("max-w-3xl", hizala === "orta" && "mx-auto")}>
              {ust && (
                <p
                  className={cn(
                    "mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] uppercase before:h-px before:w-8 before:bg-current",
                    ton === "koyu" ? "text-white/70" : "text-vurgu-600",
                  )}
                >
                  {ust}
                </p>
              )}
              {baslik && <h2 className="text-4xl font-extrabold tracking-[-0.03em] md:text-5xl lg:text-6xl">{baslik}</h2>}
              {giris && (
                <p className={cn("mt-4 text-lg", ton === "koyu" ? "text-white/75" : "text-tas-700")}>{giris}</p>
              )}
            </div>
            {eylem && <div className="shrink-0">{eylem}</div>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

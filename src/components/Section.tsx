import type { ReactNode } from "react";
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
    <section id={id} className={cn("py-16 md:py-24", tonlar[ton], className)}>
      <div className="kapsayici">
        {baslikVar && (
          <div
            className={cn(
              "mb-10 flex flex-col gap-6 md:mb-14",
              hizala === "orta" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
            )}
          >
            <div className={cn("max-w-2xl", hizala === "orta" && "mx-auto")}>
              {ust && (
                <p
                  className={cn(
                    "mb-3 text-sm font-semibold tracking-wider uppercase",
                    ton === "koyu" ? "text-marka-300" : "text-marka-600",
                  )}
                >
                  {ust}
                </p>
              )}
              {baslik && <h2 className="text-3xl font-bold md:text-4xl">{baslik}</h2>}
              {giris && (
                <p className={cn("mt-4 text-lg", ton === "koyu" ? "text-white/75" : "text-tas-700")}>{giris}</p>
              )}
            </div>
            {eylem && <div className="shrink-0">{eylem}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

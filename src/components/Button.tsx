import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

type Varyant = "vurgu" | "marka" | "cizgi" | "acik" | "whatsapp" | "sade";
type Boy = "md" | "lg";

const varyantlar: Record<Varyant, string> = {
  // Birincil eylem (keşif/teklif). Sayfada bir-iki kez kullanılır.
  vurgu: "bg-vurgu-600 text-white hover:bg-vurgu-700 shadow-sm",
  marka: "bg-marka-600 text-white hover:bg-marka-700 shadow-sm",
  cizgi: "border border-gece-800/20 bg-white text-gece-900 hover:border-marka-600 hover:text-marka-700",
  // Koyu zemin üstünde ikincil eylem.
  acik: "border border-white/30 bg-white/5 text-white hover:bg-white/15",
  whatsapp: "bg-whatsapp text-white hover:brightness-110 shadow-sm",
  sade: "text-marka-700 hover:text-marka-800 underline-offset-4 hover:underline px-0",
};

const boylar: Record<Boy, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-6 text-base",
};

type Ortak = { varyant?: Varyant; boy?: Boy; ikon?: ReactNode; className?: string; children: ReactNode };

/**
 * Düğme. `href` verilirse bağlantı olur: "/" ile başlayan iç sayfa (next/link), diğerleri (tel:, https:) <a>.
 * Dış bağlantılar (http) yeni sekmede açılır.
 */
export function Button(
  props: Ortak &
    (
      | ({ href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">)
      | ({ href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">)
    ),
) {
  const { varyant = "marka", boy = "md", ikon, className, children, ...kalan } = props;
  const sinif = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap",
    "transition-[background-color,color,border-color,filter] duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    boylar[boy],
    varyantlar[varyant],
    className,
  );
  const ic = (
    <>
      {ikon}
      {children}
    </>
  );

  if ("href" in kalan && kalan.href !== undefined) {
    const { href, ...a } = kalan;
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={sinif} {...a}>
          {ic}
        </Link>
      );
    }
    const dis = href.startsWith("http");
    return (
      <a href={href} className={sinif} {...(dis ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...a}>
        {ic}
      </a>
    );
  }
  const { type = "button", ...b } = kalan as ComponentProps<"button">;
  return (
    <button type={type} className={sinif} {...b}>
      {ic}
    </button>
  );
}

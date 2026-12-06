import type { ComponentProps } from "react";
import { cn } from "./cn";

/** Görsel bilgisi. M3'ün content/gorseller.ts kaydı bu biçime uyar (src = en büyük boy, srcSet 640/1280/1920). */
export type Gorsel = {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
};

/** Statik export için düz <img>: boyut verilir (CLS yok), varsayılan tembel yükleme. Hero'da `oncelikli`. */
export function Resim({
  gorsel,
  sizes = "100vw",
  oncelikli = false,
  className,
  ...kalan
}: { gorsel: Gorsel; sizes?: string; oncelikli?: boolean } & Omit<ComponentProps<"img">, "src" | "alt">) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- statik export: görseller derlemede sharp ile hazırlanır
    <img
      src={gorsel.src}
      srcSet={gorsel.srcSet}
      sizes={gorsel.srcSet ? sizes : undefined}
      alt={gorsel.alt}
      width={gorsel.width}
      height={gorsel.height}
      loading={oncelikli ? "eager" : "lazy"}
      fetchPriority={oncelikli ? "high" : undefined}
      decoding="async"
      className={cn("object-cover", className)}
      {...kalan}
    />
  );
}

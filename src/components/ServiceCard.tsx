import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Resim, type Gorsel } from "./Resim";
import { cn } from "./cn";

/**
 * Hizmet kartı: tamamı tıklanır.
 * `gorsel` varsa fotoğraf kartı kaplar, başlık fotoğrafın üstünde (hover'da fotoğraf yaklaşır, ok döner).
 * Yoksa `ikon` ile sade açık kart.
 * Izgara örneği: <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">.
 */
export function ServiceCard({
  href,
  baslik,
  ozet,
  ikon: Ikon,
  gorsel,
  className,
}: {
  href: string;
  baslik: string;
  ozet: string;
  ikon?: LucideIcon;
  gorsel?: Gorsel;
  className?: string;
}) {
  const ok = (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-gece-900 transition-transform duration-300 ease-yumusak group-hover:rotate-45 motion-reduce:transition-none">
      <ArrowUpRight className="size-5" aria-hidden />
    </span>
  );

  if (gorsel) {
    return (
      <Link
        href={href}
        className={cn(
          "group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-kart bg-gece-900 p-6 text-white sm:aspect-[3/4]",
          className,
        )}
      >
        <Resim
          gorsel={gorsel}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="absolute inset-0 -z-20 size-full transition-transform duration-700 ease-yumusak group-hover:scale-105 motion-reduce:transition-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/0 transition-colors duration-500 group-hover:from-black/90"
        />
        <div className="absolute top-5 right-5">{ok}</div>
        <h3 className="text-2xl font-bold text-white">{baslik}</h3>
        <p className="mt-2 line-clamp-2 text-white/80">{ozet}</p>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col rounded-kart border border-tas-200 bg-white p-6 shadow-kart",
        "transition-[transform,box-shadow] duration-300 ease-yumusak hover:-translate-y-1 hover:shadow-kart-ust",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div className="mb-6 flex items-start justify-between">
        {Ikon ? (
          <span className="grid size-12 place-items-center rounded-xl bg-marka-50 text-marka-600">
            <Ikon className="size-6" aria-hidden />
          </span>
        ) : (
          <span />
        )}
        <span className="grid size-11 place-items-center rounded-full bg-gece-900 text-white transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
      </div>
      <h3 className="text-xl font-bold">{baslik}</h3>
      <p className="mt-2 flex-1 text-tas-700">{ozet}</p>
    </Link>
  );
}

import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Resim, type Gorsel } from "./Resim";
import { cn } from "./cn";

/**
 * Hizmet kartı: tamamı tıklanır. `gorsel` varsa üstte fotoğraf, yoksa `ikon` ile sade kart.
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
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-kart border border-tas-200 bg-white shadow-kart",
        "transition-[transform,box-shadow,border-color] duration-300 ease-yumusak hover:-translate-y-1 hover:border-marka-300 hover:shadow-kart-ust",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {gorsel && (
        <div className="aspect-[16/10] overflow-hidden bg-tas-100">
          <Resim
            gorsel={gorsel}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="size-full transition-transform duration-500 ease-yumusak group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {!gorsel && Ikon && (
          <span className="mb-5 grid size-12 place-items-center rounded-xl bg-marka-50 text-marka-600 transition-colors group-hover:bg-marka-600 group-hover:text-white">
            <Ikon className="size-6" aria-hidden />
          </span>
        )}
        <h3 className="text-xl font-bold">{baslik}</h3>
        <p className="mt-2 flex-1 text-tas-700">{ozet}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-marka-700">
          Ayrıntılar
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

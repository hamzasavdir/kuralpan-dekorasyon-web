import { MapPin } from "lucide-react";
import Link from "next/link";
import { Resim, type Gorsel } from "./Resim";

/**
 * Proje kartı: fotoğraf + semt + başlık + kapsam. `href` varsa (ilgili hizmet sayfası) kart bağlantı olur.
 * `etiket` örn. "Örnek görsel": gerçek Kuralpan işi olmayan fotoğraflarda ZORUNLU (site/PLAN.md "Özgünlük").
 */
export function ProjectCard({
  baslik,
  semt,
  kapsam,
  gorsel,
  href,
  etiket,
}: {
  baslik: string;
  semt?: string;
  kapsam?: string;
  gorsel: Gorsel;
  href?: string;
  etiket?: string;
}) {
  const ic = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-kart bg-tas-100">
        <Resim
          gorsel={gorsel}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="size-full transition-transform duration-500 ease-yumusak group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        {etiket && (
          <span className="absolute top-3 left-3 rounded-full bg-gece-900/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {etiket}
          </span>
        )}
      </div>
      <div className="pt-4">
        {semt && (
          <p className="flex items-center gap-1.5 text-sm font-medium text-marka-700">
            <MapPin className="size-4" aria-hidden />
            {semt}
          </p>
        )}
        <h3 className="mt-1 text-lg font-bold group-hover:text-marka-700">{baslik}</h3>
        {kapsam && <p className="mt-1 text-tas-700">{kapsam}</p>}
      </div>
    </>
  );
  return href ? (
    <Link href={href} className="group block">
      {ic}
    </Link>
  ) : (
    <article className="group">{ic}</article>
  );
}

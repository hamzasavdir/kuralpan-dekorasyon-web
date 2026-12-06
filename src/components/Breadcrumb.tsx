import { ChevronRight } from "lucide-react";
import Link from "next/link";

/**
 * Sayfa yolu. Son öğe bulunulan sayfadır (href vermeyin). "Ana sayfa" kendiliğinden eklenir.
 * BreadcrumbList JSON-LD'yi M4 ekler.
 */
export function Breadcrumb({ ogeler }: { ogeler: readonly { ad: string; href?: string }[] }) {
  const hepsi = [{ ad: "Ana sayfa", href: "/" }, ...ogeler];
  return (
    <nav aria-label="Sayfa yolu" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-tas-600">
        {hepsi.map((o, i) => {
          const son = i === hepsi.length - 1;
          return (
            <li key={o.ad} className="flex items-center gap-1.5">
              {o.href && !son ? (
                <Link href={o.href} className="hover:text-marka-700 hover:underline">
                  {o.ad}
                </Link>
              ) : (
                <span aria-current={son ? "page" : undefined} className="font-medium text-gece-800">
                  {o.ad}
                </span>
              )}
              {!son && <ChevronRight className="size-3.5" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

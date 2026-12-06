import { ChevronDown } from "lucide-react";

/**
 * Sık sorulanlar: yerel <details> (JS yok, klavye ve ekran okuyucu uyumlu, içerik HTML'de = Google görür).
 * FAQPage JSON-LD'yi M4 (lib/seo.ts) ekler; aynı `sorular` listesi verilir.
 */
export function FAQ({ sorular }: { sorular: readonly { soru: string; cevap: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-tas-200 rounded-kart border border-tas-200 bg-white shadow-kart">
      {sorular.map((s) => (
        <details key={s.soru} className="group px-5 md:px-7">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-baslik text-lg font-semibold text-gece-900 hover:text-marka-700">
            {s.soru}
            <ChevronDown
              className="size-5 shrink-0 text-marka-600 transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="pb-5 text-tas-700">{s.cevap}</p>
        </details>
      ))}
    </div>
  );
}

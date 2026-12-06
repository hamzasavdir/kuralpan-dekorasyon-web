import Link from "next/link";
import { CTABand, SayfaBasligi, Section } from "@/components";
import { hizmetBul } from "@/content/hizmetler";
import { projeler } from "@/content/projeler";
import { sayfaMetadata } from "@/lib/seo";

export const metadata = sayfaMetadata({
  baslik: "Projeler",
  aciklama:
    "Salon, mutfak, banyo, ofis, zemin, asma tavan ve dekoratif duvar uygulamaları: Kuralpan Dekorasyon'un yaptığı iş türlerinden örnekler.",
  yol: "/projeler",
});

// shortcut: fotoğraflar gelene kadar kart görselsiz; M3 gorseller.ts hazır olunca ProjectCard'a geçilir.
// Teyit edilmemiş işler (dogrulandi: false) "uygulama örneği" olarak sunulur, semt gösterilmez.
export default function Projeler() {
  const teyitsiz = projeler.some((p) => !p.dogrulandi);
  return (
    <>
      <SayfaBasligi
        baslik="Projeler"
        giris="Yaptığımız işlerden örnekler. Her örnekten ilgili hizmetin sayfasına geçip işin nasıl yürüdüğünü okuyabilirsiniz."
        yol={[{ ad: "Projeler" }]}
      />
      <Section ton="beyaz">
        {teyitsiz && (
          <p className="mb-8 max-w-2xl rounded-kart bg-tas-50 p-4 text-tas-700">
            Proje fotoğraflarımızı bu sayfaya ekliyoruz. Bu arada yaptığımız iş türlerine aşağıdan göz atabilirsiniz.
          </p>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projeler.map((p) => {
            const h = hizmetBul(p.hizmet)!;
            return (
              <article key={p.id} className="rounded-kart border border-tas-200 bg-white p-6 shadow-kart">
                {p.dogrulandi && p.semt && <p className="text-sm font-medium text-marka-700">{p.semt}</p>}
                <h2 className="text-lg font-bold">{p.baslik}</h2>
                <p className="mt-2 text-tas-700">{p.ozet}</p>
                <Link href={`/hizmetler/${h.slug}/`} className="mt-4 inline-block text-sm font-semibold text-marka-700 hover:underline">
                  {h.ad} →
                </Link>
              </article>
            );
          })}
        </div>
      </Section>
      <CTABand baslik="Benzer bir iş mi düşünüyorsunuz?" />
    </>
  );
}

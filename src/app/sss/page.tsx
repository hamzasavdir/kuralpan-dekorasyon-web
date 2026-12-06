import Link from "next/link";
import { CTABand, FAQ, SayfaBasligi, Section } from "@/components";
import { hizmetler } from "@/content/hizmetler";
import { genelSss } from "@/content/sss";
import { sayfaMetadata } from "@/lib/seo";

export const metadata = sayfaMetadata({
  baslik: "Sık sorulan sorular",
  aciklama:
    "Keşif, teklif, fiyatı etkileyen etkenler, malzeme, süre ve apartmanda tadilat hakkında sık sorulan sorular ve cevapları.",
  yol: "/sss",
});

export default function Sss() {
  return (
    <>
      <SayfaBasligi
        baslik="Sık sorulan sorular"
        giris="Tadilata başlamadan önce en çok merak edilenleri burada topladık. Cevabını bulamadığınız soruyu bize doğrudan sorabilirsiniz."
        yol={[{ ad: "SSS" }]}
      />
      <Section ton="beyaz" baslik="Genel sorular">
        <FAQ sorular={genelSss} />
      </Section>
      <Section baslik="Hizmetlere özel sorular" giris="Her hizmetin kendine özgü soruları o hizmetin sayfasında yer alıyor.">
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {hizmetler.map((h) => (
            <li key={h.slug}>
              <Link href={`/hizmetler/${h.slug}/`} className="text-marka-700 hover:underline">
                {h.ad}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CTABand />
    </>
  );
}

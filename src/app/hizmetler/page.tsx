import { CTABand, ProcessSteps, Reveal, SayfaBasligi, Section, ServiceCard } from "@/components";
import { calismaSureci } from "@/content/firma";
import { kategoriHizmetleri, kategoriler } from "@/content/hizmetler";
import { sayfaMetadata } from "@/lib/seo";
import { gorsel } from "../gorsel";
import { hizmetIkonlari } from "./ikonlar";

export const metadata = sayfaMetadata({
  baslik: "Hizmetler: iç mekan, dış cephe, çatı ve ticari alan tadilatı",
  aciklama:
    "Anahtar teslim tadilat, mutfak ve banyo yenileme, boya, alçı, zemin, mantolama, çatı, su yalıtımı, ofis ve mağaza tadilatı. Kuralpan Dekorasyon'un 19 hizmeti.",
  yol: "/hizmetler",
});

export default function Hizmetler() {
  return (
    <>
      <SayfaBasligi
        baslik="Hizmetlerimiz"
        giris="Evinizin içinden binanın dışına, ofisten depoya kadar tadilat işlerini üç başlıkta topladık. Bir hizmete tıklayarak kapsamını ve nasıl çalıştığımızı görebilirsiniz."
        yol={[{ ad: "Hizmetler" }]}
      />
      {kategoriler.map((k, ki) => (
        <Section key={k.id} id={k.id} ton={ki % 2 ? "beyaz" : "acik"} ust={k.ad} baslik={k.ad} giris={k.ozet}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {kategoriHizmetleri(k.id).map((h, i) => (
              <Reveal key={h.slug} gecikme={Math.min(i * 0.06, 0.3)}>
                <ServiceCard href={`/hizmetler/${h.slug}/`} baslik={h.ad} ozet={h.ozet} ikon={hizmetIkonlari[h.slug]} gorsel={gorsel(h.slug)} />
              </Reveal>
            ))}
          </div>
        </Section>
      ))}
      <Section ton="beyaz" ust="Çalışma şekli" baslik="Her işte aynı dört adım">
        <ProcessSteps adimlar={calismaSureci} />
      </Section>
      <CTABand />
    </>
  );
}

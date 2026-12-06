import { ArrowRight } from "lucide-react";
import { Button, CTABand, FAQ, Hero, ProcessSteps, Reveal, Section, ServiceCard, TrustStrip } from "@/components";
import { calismaSureci, firma, guvenMaddeleri } from "@/content/firma";
import { hizmetler, kategoriler } from "@/content/hizmetler";
import { genelSss } from "@/content/sss";
import { sayfaMetadata } from "@/lib/seo";
import { hizmetIkonlari } from "./hizmetler/ikonlar";

export const metadata = sayfaMetadata({
  baslik: "Ümraniye ve Anadolu Yakası'nda ev ve iş yeri tadilatı",
  aciklama:
    "Anahtar teslim ev tadilatı, mutfak ve banyo yenileme, dış cephe, çatı ve ticari alan tadilatı. Ümraniye merkezli Kuralpan Dekorasyon'dan ücretsiz keşif ve yazılı teklif.",
  yol: "/",
});

// Ana sayfada öne çıkan hizmetler (her kategoriden en çok aranan işler).
const oneCikan = [
  "anahtar-teslim-tadilat",
  "mutfak-yenileme",
  "banyo-yenileme",
  "dis-cephe-mantolama",
  "cati-tadilati",
  "ofis-tadilati",
];

export default function Home() {
  const kartlar = oneCikan.map((s) => hizmetler.find((h) => h.slug === s)!);
  return (
    <>
      <Hero
        ust="Ümraniye · Anadolu Yakası"
        baslik="Ev ve iş yeriniz için planlı, temiz ve zamanında tadilat"
        metin="İç mekan yenilemeden dış cephe ve çatıya, ofisten dükkâna kadar işi keşiften teslime tek ekip olarak yürütüyoruz."
        maddeler={guvenMaddeleri}
      />

      <TrustStrip maddeler={kategoriler.map((k) => k.ad)} />

      <Section
        ust="Hizmetler"
        baslik="En çok yaptığımız işler"
        giris="Her hizmet sayfasında işin kapsamını, nasıl ilerlediğini ve fiyatı neyin belirlediğini açıkça anlattık."
        eylem={
          <Button href="/hizmetler/" varyant="cizgi">
            Bütün hizmetler <ArrowRight className="size-4" aria-hidden />
          </Button>
        }
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kartlar.map((h, i) => (
            <Reveal key={h.slug} gecikme={Math.min(i * 0.06, 0.3)}>
              <ServiceCard href={`/hizmetler/${h.slug}/`} baslik={h.ad} ozet={h.ozet} ikon={hizmetIkonlari[h.slug]} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        ton="beyaz"
        ust="Nasıl çalışıyoruz"
        baslik="Keşiften teslime dört adım"
        giris="Ne yapılacağını, ne kadar süreceğini ve neye ödeme yaptığınızı işe başlamadan bilirsiniz."
      >
        <ProcessSteps adimlar={calismaSureci} />
      </Section>

      <Section
        ust="Sık sorulanlar"
        baslik="Aklınıza takılabilecekler"
        eylem={
          <Button href="/sss/" varyant="cizgi">
            Bütün sorular <ArrowRight className="size-4" aria-hidden />
          </Button>
        }
      >
        <FAQ sorular={genelSss.slice(0, 4)} />
      </Section>

      <CTABand metin={`Formu doldurun ya da ${firma.telefon} numarasından arayın; keşif için uygun zamanı birlikte belirleyelim.`} />
    </>
  );
}

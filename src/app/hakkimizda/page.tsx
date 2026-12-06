import { CTABand, ProcessSteps, Resim, SayfaBasligi, Section } from "@/components";
import { gorsel } from "../gorsel";
import { calismaSureci, fark, firma } from "@/content/firma";
import { kategoriler } from "@/content/hizmetler";
import { sayfaMetadata } from "@/lib/seo";

export const metadata = sayfaMetadata({
  baslik: "Hakkımızda",
  aciklama:
    "2007'de İbrahim Sav'ın kurduğu Kuralpan Dekorasyon, Ümraniye merkezli bir tadilat firmasıdır. İç mekan, dış cephe ve ticari alan işlerini kendi işi gibi sahiplenerek yürütür.",
  yol: "/hakkimizda",
});

// Hikaye: referans/firma_bilgileri.md taslağından uyarlandı (M0, kullanıcı 2026-12-06); yeni olgu eklenmedi. İş sayısı yok.
const ilkeler = [
  {
    baslik: "Önce dinliyoruz",
    metin: "Tadilat, evinizde ya da iş yerinizde yaşayacağınız bir süreçtir. İşe başlamadan önce nasıl yaşadığınızı ve neye ihtiyaç duyduğunuzu anlamaya çalışıyoruz.",
  },
  {
    baslik: "Yazılı ve açık konuşuyoruz",
    metin: "Teklifi kalem kalem yazıyor, işin sırasını ve süresini önceden paylaşıyoruz. Bir değişiklik gerekirse uygulamadan önce sizinle konuşuyoruz.",
  },
  {
    baslik: "Görünmeyeni de önemsiyoruz",
    metin: "Tesisat, yalıtım ve zemin hazırlığı gibi işler bittiğinde görünmez ama işin ömrünü belirler. Bu aşamaları atlamıyoruz.",
  },
  {
    baslik: "Temiz bırakıyoruz",
    metin: "Çalıştığımız alanı korumaya alıyor, iş bitince moloz ve artıkları kaldırıp temiz teslim ediyoruz.",
  },
];

export default function Hakkimizda() {
  return (
    <>
      <SayfaBasligi
        baslik="Hakkımızda"
        giris={`${firma.ad}, ${firma.kurulusYili} yılından beri ${firma.adres.ilce} merkezli bir tadilat ve dekorasyon firmasıdır. ${fark}`}
        yol={[{ ad: "Hakkımızda" }]}
      />

      <Section ton="beyaz" ust="Hikayemiz" baslik="Sahada başlayan bir yolculuk">
        <div className="max-w-3xl space-y-5 text-lg text-tas-800">
          <p>
            Kuralpan Dekorasyon&apos;un hikayesi, kurucumuz {firma.kurucu}&apos;ın 1990&apos;ların sonunda sahada, ustaların yanında
            başlayan yolculuğuna dayanır. On yıla yakın şantiyelerde, evlerde ve iş yerlerinde çalışarak işin her aşamasını
            bizzat öğrendi: bir duvarın nasıl hazırlanması gerektiğini, bir banyonun neden yıllarca sorunsuz kaldığını, bir
            tadilatın neden söz verilen günde bitmediğini. {firma.kurulusYili}&apos;de bu birikimi kendi firmasına dönüştürdü.
          </p>
          <p>
            O günden beri çalışma şeklimiz değişmedi: <strong className="text-gece-900">her işi kendi evimiz, kendi iş yerimiz gibi
            sahipleniyoruz.</strong> Duvarın arkasında kalacak tesisatı da, herkesin göreceği son kat boyayı da aynı özenle
            yapıyoruz; çünkü görünmeyen işin kalitesi, yıllar sonra görünen sonucu belirler. Keşifte ne konuştuysak teslimde onu
            buluyorsunuz.
          </p>
          <p>
            Bugün {firma.hizmetBolgesi}nde evlerden ofislere, dükkânlardan dış cephe ve çatılara kadar geniş bir alanda
            çalışıyoruz. Ölçek büyüdü ama ilk günkü anlayış aynı: işi alan da, sonuna kadar takip eden de, sonucundan sorumlu
            olan da biziz.
          </p>
        </div>
      </Section>

      <Section ust="Ne yapıyoruz" baslik="Üç alanda tek ekip">
        <div className="grid gap-6 md:grid-cols-3">
          {kategoriler.map((k) => (
            <div key={k.id} className="rounded-kart border border-tas-200 bg-tas-50 p-6">
              <h3 className="text-xl font-bold">{k.ad}</h3>
              <p className="mt-2 text-tas-700">{k.ozet}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section ton="beyaz" ust="Nasıl çalışıyoruz" baslik="İşimizi ciddiye almanın dört yolu">
        <div className="grid gap-6 md:grid-cols-2">
          {ilkeler.map((i) => (
            <div key={i.baslik}>
              <h3 className="text-xl font-bold">{i.baslik}</h3>
              <p className="mt-2 text-tas-700">{i.metin}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section ust="Süreç" baslik="Keşiften teslime">
        <ProcessSteps adimlar={calismaSureci} />
      </Section>

      <Section ton="beyaz" ust="Bölge" baslik="Nerede çalışıyoruz?">
        {gorsel("hakkimizda") && (
          <Resim gorsel={gorsel("hakkimizda")!} sizes="(min-width: 1024px) 60vw, 100vw" className="mb-8 aspect-[21/9] w-full rounded-kart" />
        )}
        <p className="max-w-2xl text-lg text-tas-700">
          Ofisimiz {firma.adres.tamami} adresindedir. Önceliğimiz {firma.hizmetBolgesi}. {firma.istanbulDisi}
        </p>
      </Section>

      <CTABand />
    </>
  );
}

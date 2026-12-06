import { Building2, Hammer, House, PaintRoller, Ruler, ShieldCheck } from "lucide-react";
import { calismaSureci, guvenMaddeleri } from "@/content/firma";
import { Button } from "./Button";
import { CTABand } from "./CTABand";
import { FAQ } from "./FAQ";
import { Hero } from "./Hero";
import { ProcessSteps } from "./ProcessSteps";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { ServiceCard } from "./ServiceCard";
import { TrustStrip } from "./TrustStrip";

/**
 * Bileşen vitrini = ana sayfa akışının örneği (site/PLAN.md "Ana sayfa akışı").
 * M2 ana sayfayı bunu örnek alarak kendi içeriğiyle kurar; buradaki kart/SSS metinleri yalnız yer tutucudur.
 * Header, Footer ve MobileCTA burada yok: layout.tsx'te bir kez durur.
 */
export function Vitrin() {
  const ornekHizmetler = [
    { ikon: House, baslik: "Anahtar teslim tadilat", ozet: "Daireyi baştan sona tek ekip ve tek takvimle yeniliyoruz.", href: "/hizmetler/anahtar-teslim-tadilat/" },
    { ikon: PaintRoller, baslik: "Boya ve badana", ozet: "Hazırlığı düzgün yapılmış, temiz teslim edilen iç cephe boyası.", href: "/hizmetler/boya-badana/" },
    { ikon: Ruler, baslik: "Alçı ve asma tavan", ozet: "Alçıpan bölme, asma tavan ve gizli ışık uygulamaları.", href: "/hizmetler/alci-asma-tavan/" },
    { ikon: ShieldCheck, baslik: "Dış cephe mantolama", ozet: "Isı yalıtımıyla daha az ısınma gideri ve yenilenmiş cephe.", href: "/hizmetler/dis-cephe-mantolama/" },
    { ikon: Hammer, baslik: "Çatı tadilatı", ozet: "Kiremit, oluk ve su yalıtımı; akıntıyı kaynağında çözüyoruz.", href: "/hizmetler/cati-tadilati/" },
    { ikon: Building2, baslik: "Ofis ve mağaza", ozet: "İşinizi en az aksatacak takvimle ticari alan yenileme.", href: "/hizmetler/ofis-tadilati/" },
  ];
  return (
    <>
      <Hero
        ust="Ümraniye merkezli · İstanbul ve çevresi"
        baslik={
          <>
            İstanbul ve çevresinde <span className="text-marka-600">ev ve ofis tadilatı</span>
          </>
        }
        metin="İç mekandan dış cepheye, çatıdan ticari alana kadar işi tek ekiple planlıyor, yazılı teklifle başlıyor, temiz teslim ediyoruz."
        maddeler={["Ücretsiz keşif", "Kalem kalem yazılı teklif", "İç mekan, dış cephe, çatı", "Temiz ve zamanında teslim"]}
        gorselNotu={{ baslik: "Keşif ücretsiz", metin: "Ölçü, öneri ve yazılı teklif" }}
      />
      <TrustStrip maddeler={guvenMaddeleri} />

      <Section
        ust="Hizmetler"
        baslik="Evde ve iş yerinde yaptığımız işler"
        giris="Küçük bir onarımdan komple yenilemeye kadar, her işi keşifle başlatıyoruz."
        eylem={
          <Button href="/hizmetler/" varyant="cizgi">
            Tüm hizmetler
          </Button>
        }
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ornekHizmetler.map((h, i) => (
            <Reveal key={h.href} gecikme={Math.min(i * 0.06, 0.3)} className="h-full">
              <ServiceCard {...h} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section ton="tas" ust="Nasıl çalışıyoruz" baslik="Dört adımda tadilat" hizala="orta">
        <ProcessSteps adimlar={calismaSureci} />
      </Section>

      <Section ust="Sık sorulanlar" baslik="Merak edilenler" hizala="orta">
        <FAQ
          sorular={[
            { soru: "Keşif gerçekten ücretsiz mi?", cevap: "Yer tutucu cevap: M2 content/sss.ts'den gelecek." },
            { soru: "Teklifi ne kadar sürede alırım?", cevap: "Yer tutucu cevap: M2 content/sss.ts'den gelecek." },
          ]}
        />
      </Section>

      <CTABand />
    </>
  );
}

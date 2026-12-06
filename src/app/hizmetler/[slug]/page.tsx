import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { CTABand, FAQ, ProcessSteps, SayfaBasligi, Section, ServiceCard, Button } from "@/components";
import { firma } from "@/content/firma";
import { hizmetBul, hizmetler, kategoriler } from "@/content/hizmetler";
import { sayfaMetadata } from "@/lib/seo";
import { gorsel } from "../../gorsel";
import { hizmetIkonlari } from "../ikonlar";
import { Resim } from "@/components";

// Yalnız 19 hizmet üretilir; başka slug 404 (statik export dynamicParams: true desteklemez).
export const dynamicParams = false;

export function generateStaticParams() {
  return hizmetler.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hizmetler/[slug]">) {
  const h = hizmetBul((await params).slug)!;
  return sayfaMetadata({ baslik: `${h.ad} | Ümraniye, İstanbul`, aciklama: h.ozet, yol: `/hizmetler/${h.slug}`, gorsel: gorsel(h.slug)?.src });
}

export default async function HizmetDetay({ params }: PageProps<"/hizmetler/[slug]">) {
  const h = hizmetBul((await params).slug);
  if (!h) notFound();
  const kategori = kategoriler.find((k) => k.id === h.kategori)!;
  const ilgili = h.ilgili.map((s) => hizmetBul(s)!);
  const foto = gorsel(h.slug);

  return (
    <>
      <SayfaBasligi
        baslik={h.ad}
        giris={h.ozet}
        yol={[{ ad: "Hizmetler", href: "/hizmetler/" }, { ad: kategori.ad, href: `/hizmetler/#${kategori.id}` }, { ad: h.ad }]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/iletisim/" varyant="vurgu" boy="lg">
            Bu iş için keşif iste
          </Button>
          <Button href={firma.telefonHref} varyant="cizgi" boy="lg">
            {firma.telefon}
          </Button>
        </div>
      </SayfaBasligi>

      <Section ton="beyaz">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold">Bu hizmet neleri kapsar?</h2>
            <p className="mt-4 text-lg text-tas-700">{h.giris}</p>
            <ul className="mt-6 grid gap-3">
              {h.kapsam.map((m) => (
                <li key={m} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-marka-600" aria-hidden />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid h-fit gap-6">
          {foto && (
            <figure>
              <Resim gorsel={foto} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] w-full rounded-kart" />
              <figcaption className="mt-2 text-xs text-tas-600">Temsilî görsel</figcaption>
            </figure>
          )}
          <aside className="h-fit rounded-kart border border-tas-200 bg-tas-50 p-6">
            <h2 className="text-xl font-bold">Fiyatı neler belirler?</h2>
            <p className="mt-2 text-tas-700">Kesin fiyatı keşiften sonra yazılı olarak veriyoruz. Fiyatı en çok şunlar etkiler:</p>
            <ul className="mt-4 grid list-disc gap-2 pl-5 text-gece-800">
              {h.fiyatEtkenleri.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </aside>
          </div>
        </div>
      </Section>

      <Section ust="Süreç" baslik={`${h.ad} nasıl ilerler?`}>
        <ProcessSteps adimlar={h.surec} />
      </Section>

      <Section ton="beyaz" ust="Sık sorulanlar" baslik={`${h.ad} hakkında sorular`}>
        <FAQ sorular={h.sss} />
      </Section>

      <Section ust="İlgili hizmetler" baslik="Bunlar da ilginizi çekebilir">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ilgili.map((i) => (
            <ServiceCard key={i.slug} href={`/hizmetler/${i.slug}/`} baslik={i.ad} ozet={i.ozet} ikon={hizmetIkonlari[i.slug]} gorsel={gorsel(i.slug)} />
          ))}
        </div>
      </Section>

      <CTABand baslik={`${h.ad} için yerinde keşif`} />
    </>
  );
}

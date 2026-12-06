import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { InstagramIkon, SayfaBasligi, Section } from "@/components";
import { bilinir, firma } from "@/content/firma";
import { sayfaMetadata } from "@/lib/seo";
import { IletisimFormu } from "./IletisimFormu";

export const metadata = sayfaMetadata({
  baslik: "İletişim ve ücretsiz keşif",
  aciklama: `Kuralpan Dekorasyon ile iletişime geçin: ${firma.telefon}, WhatsApp ve e-posta. Keşif ve teklif talep formu.`,
  yol: "/iletisim",
});

export default function Iletisim() {
  const kanallar = [
    { ikon: Phone, ad: "Telefon", deger: firma.telefon, href: firma.telefonHref },
    { ikon: MessageCircle, ad: "WhatsApp", deger: firma.telefon, href: firma.whatsappHref },
    { ikon: Mail, ad: "E-posta", deger: firma.email, href: `mailto:${firma.email}` },
    ...(firma.instagram
      ? [{ ikon: InstagramIkon, ad: "Instagram", deger: "@" + firma.instagram.split("/").filter(Boolean).pop(), href: firma.instagram }]
      : []),
    { ikon: MapPin, ad: "Konum", deger: `${firma.adres.il} (randevuyla, yerinde keşif)` },
    ...(bilinir(firma.calismaSaatleri) ? [{ ikon: Clock, ad: "Çalışma saatleri", deger: firma.calismaSaatleri }] : []),
  ];
  return (
    <>
      <SayfaBasligi
        baslik="İletişim"
        giris="Formu doldurun, sizi arayıp keşif için uygun zamanı birlikte belirleyelim. Dilerseniz telefon ya da WhatsApp ile de hemen ulaşabilirsiniz."
        yol={[{ ad: "İletişim" }]}
      />
      <Section ton="acik">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <IletisimFormu />
          <div>
            <h2 className="text-2xl font-bold">Bize ulaşın</h2>
            <ul className="mt-6 grid gap-5">
              {kanallar.map(({ ikon: Ikon, ad, deger, href }) => (
                <li key={ad} className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-marka-50 text-marka-600">
                    <Ikon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-tas-600">{ad}</span>
                    {href ? (
                      <a
                        href={href}
                        className="font-semibold text-gece-900 hover:text-marka-700"
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {deger}
                      </a>
                    ) : (
                      <span className="font-semibold text-gece-900">{deger}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-tas-700">Hizmet bölgesi: öncelikle {firma.hizmetBolgesi}. {firma.istanbulDisi}</p>
          </div>
        </div>
      </Section>
    </>
  );
}

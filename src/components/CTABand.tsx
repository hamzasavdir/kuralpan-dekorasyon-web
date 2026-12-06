import { MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { firma } from "@/content/firma";
import { Button } from "./Button";
import { InstagramIkon } from "./InstagramIkon";
import { kesifCta } from "./nav";

/** Sayfa sonu eylem bandı: keşif + telefon + WhatsApp. */
export function CTABand({
  baslik = "Evinizi ya da iş yerinizi birlikte görelim",
  metin = "Ücretsiz keşfe gelelim, yapılacak işi yerinde konuşalım ve size yazılı teklif hazırlayalım.",
}: {
  baslik?: ReactNode;
  metin?: ReactNode;
}) {
  return (
    <section className="bg-tas-50 py-16 md:py-20">
      <div className="kapsayici">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-gece-900 px-6 py-12 md:px-14 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-marka-600/40 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white md:text-4xl">{baslik}</h2>
              <p className="mt-4 text-lg text-white/75">{metin}</p>
              {firma.instagram && (
                <a
                  href={firma.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-white hover:text-marka-300"
                >
                  <InstagramIkon className="size-5" />
                  Yaptığımız işleri Instagram'da izleyin: @{firma.instagram.split("/").filter(Boolean).pop()}
                </a>
              )}
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={kesifCta.href} varyant="vurgu" boy="lg">
                {kesifCta.ad}
              </Button>
              <Button href={firma.telefonHref} varyant="acik" boy="lg" ikon={<Phone className="size-5" aria-hidden />}>
                Hemen ara
              </Button>
              <Button
                href={firma.whatsappHref}
                varyant="whatsapp"
                boy="lg"
                ikon={<MessageCircle className="size-5" aria-hidden />}
              >
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

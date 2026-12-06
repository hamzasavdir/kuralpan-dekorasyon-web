import { Phone } from "lucide-react";
import { firma } from "@/content/firma";
import { Button } from "./Button";
import { InstagramIkon } from "./InstagramIkon";
import { Logo } from "./Logo";
import { MasaustuNav, MobilMenu } from "./HeaderNav";
import { kesifCta } from "./nav";

/** Sabit üst çubuk. Masaüstü: menü + telefon + keşif düğmesi. Mobil: logo + menü düğmesi. layout.tsx'te bir kez. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-tas-200/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2"
      >
        İçeriğe geç
      </a>
      <div className="kapsayici flex h-(--header-h) items-center justify-between gap-6">
        <Logo />
        <MasaustuNav />
        <div className="flex items-center gap-2 lg:gap-4">
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={firma.telefonHref}
              className="hidden items-center gap-2 text-sm font-semibold whitespace-nowrap text-gece-800 hover:text-marka-700 xl:flex"
            >
              <Phone className="size-4 text-marka-600" aria-hidden />
              {firma.telefon}
            </a>
          </div>
          {/* Telefonun yanında yalnız Instagram logosu; mobilde menü düğmesinin yanında (kullanıcı 2026-12-06) */}
          {firma.instagram && (
            <a
              href={firma.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram hesabımız"
              title="Instagram"
              className="grid size-10 place-items-center rounded-full text-gece-800 hover:bg-tas-100 hover:text-marka-700"
            >
              <InstagramIkon className="size-5" />
            </a>
          )}
          <Button href={kesifCta.href} varyant="vurgu" className="hidden lg:inline-flex">
            {kesifCta.ad}
          </Button>
          <MobilMenu logo={<Logo />} />
        </div>
      </div>
    </header>
  );
}

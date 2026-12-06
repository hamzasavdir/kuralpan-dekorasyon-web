import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { firma } from "@/content/firma";
import { kesifCta } from "./nav";

/** Telefonda ekranın altına sabit çubuk: Ara · WhatsApp · Keşif. md ve üstünde görünmez. layout.tsx'te bir kez. */
export function MobileCTA() {
  const kutu = "flex flex-col items-center justify-center gap-0.5 text-xs font-semibold";
  return (
    <nav
      aria-label="Hızlı iletişim"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-tas-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="grid h-17 grid-cols-[1fr_1fr_1.4fr] items-center gap-2 px-3">
        <a href={firma.telefonHref} className={`${kutu} h-13 rounded-xl text-gece-900 active:bg-tas-100`}>
          <Phone className="size-5 text-marka-600" aria-hidden />
          Ara
        </a>
        <a
          href={firma.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`${kutu} h-13 rounded-xl text-gece-900 active:bg-tas-100`}
        >
          <MessageCircle className="size-5 text-whatsapp" aria-hidden />
          WhatsApp
        </a>
        <Link
          href={kesifCta.href}
          className="flex h-12 items-center justify-center rounded-full bg-vurgu-600 px-3 text-sm font-semibold text-white active:bg-vurgu-700"
        >
          Ücretsiz keşif
        </Link>
      </div>
    </nav>
  );
}

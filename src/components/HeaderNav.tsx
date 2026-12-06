"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { firma } from "@/content/firma";
import { Button } from "./Button";
import { cn } from "./cn";
import { anaMenu, kesifCta } from "./nav";

const bos = () => () => {};

function aktifMi(yol: string, href: string) {
  return yol === href || yol.startsWith(href);
}

export function MasaustuNav() {
  const yol = usePathname() ?? "/";
  return (
    <nav aria-label="Ana menü" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {anaMenu.map((m) => {
          const aktif = aktifMi(yol, m.href);
          return (
            <li key={m.href}>
              <Link
                href={m.href}
                aria-current={aktif ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors",
                  aktif ? "text-marka-700" : "text-gece-700 hover:text-gece-900 hover:bg-tas-100",
                )}
              >
                {m.ad}
                {aktif && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-marka-600" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function MobilMenu({ logo }: { logo: ReactNode }) {
  const [acik, setAcik] = useState(false);
  const yol = usePathname() ?? "/";
  const azHareket = useReducedMotion();
  // Sunucuda false, tarayıcıda true: portal hidrasyon uyuşmazlığı çıkarmaz.
  const istemci = useSyncExternalStore(bos, () => true, () => false);

  // Sayfa değişince menüyü kapat.
  const [sonYol, setSonYol] = useState(yol);
  if (sonYol !== yol) {
    setSonYol(yol);
    setAcik(false);
  }

  useEffect(() => {
    if (!acik) return;
    const onceki = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const kapat = (e: KeyboardEvent) => e.key === "Escape" && setAcik(false);
    window.addEventListener("keydown", kapat);
    return () => {
      document.body.style.overflow = onceki;
      window.removeEventListener("keydown", kapat);
    };
  }, [acik]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setAcik(true)}
        aria-expanded={acik}
        aria-controls="mobil-menu"
        aria-label="Menüyü aç"
        className="grid size-11 cursor-pointer place-items-center rounded-full text-gece-900 hover:bg-tas-100"
      >
        <Menu className="size-6" aria-hidden />
      </button>

      {/* Portal: header'daki backdrop-blur sabit paneli header kutusuna hapseder. */}
      {istemci && createPortal(
      <AnimatePresence>
        {acik && (
          <motion.div
            id="mobil-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menü"
            className="fixed inset-0 z-50 flex flex-col bg-white"
            initial={azHareket ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={azHareket ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="kapsayici flex h-(--header-h) items-center justify-between border-b border-tas-200">
              {logo}
              <button
                type="button"
                onClick={() => setAcik(false)}
                aria-label="Menüyü kapat"
                autoFocus
                className="grid size-11 cursor-pointer place-items-center rounded-full text-gece-900 hover:bg-tas-100"
              >
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobil menü" className="kapsayici flex-1 overflow-y-auto py-4">
              <ul className="divide-y divide-tas-200">
                <li>
                  <Link href="/" className="block py-4 font-baslik text-xl font-semibold text-gece-900">
                    Ana sayfa
                  </Link>
                </li>
                {anaMenu.map((m) => (
                  <li key={m.href}>
                    <Link
                      href={m.href}
                      aria-current={aktifMi(yol, m.href) ? "page" : undefined}
                      className={cn(
                        "block py-4 font-baslik text-xl font-semibold",
                        aktifMi(yol, m.href) ? "text-marka-700" : "text-gece-900",
                      )}
                    >
                      {m.ad}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="kapsayici grid gap-3 border-t border-tas-200 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <Button href={kesifCta.href} varyant="vurgu" boy="lg">
                {kesifCta.ad}
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button href={firma.telefonHref} varyant="cizgi" ikon={<Phone className="size-4" aria-hidden />}>
                  Ara
                </Button>
                <Button
                  href={firma.whatsappHref}
                  varyant="whatsapp"
                  ikon={<MessageCircle className="size-4" aria-hidden />}
                >
                  WhatsApp
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </div>
  );
}

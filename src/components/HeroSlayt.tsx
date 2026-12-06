"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { firma } from "@/content/firma";
import { Button } from "./Button";
import { cn } from "./cn";
import { InstagramIkon } from "./InstagramIkon";
import { kesifCta } from "./nav";
import { Resim, type Gorsel } from "./Resim";

export type Slayt = { gorsel: Gorsel; kelime: string; etiket: string; href?: string };

const SURE_SN = 6;
const iki = (n: number) => String(n).padStart(2, "0");

/** Hero'nun istemci kısmı (Hero.tsx kullanır; doğrudan kullanmayın). */
export function HeroSlayt({
  ust,
  baslik,
  metin,
  slaytlar,
}: {
  ust?: string;
  baslik: ReactNode;
  metin: ReactNode;
  slaytlar: Slayt[];
}) {
  const [aktif, setAktif] = useState(0);
  const [durdu, setDurdu] = useState(false);
  const azHareket = useReducedMotion();
  const n = slaytlar.length;
  const git = (i: number) => setAktif((i + n) % n);
  const s = slaytlar[aktif];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Yaptığımız işler"
      onMouseEnter={() => setDurdu(true)}
      onMouseLeave={() => setDurdu(false)}
      onFocusCapture={() => setDurdu(true)}
      onBlurCapture={() => setDurdu(false)}
      className="relative isolate h-[calc(100svh-var(--header-h)-4.25rem)] max-h-[60rem] min-h-[36rem] overflow-hidden bg-gece-950 text-white md:h-[calc(100svh-var(--header-h))]"
    >
      {/* Fotoğraflar üst üste; etkin olan görünür ve yavaşça yaklaşır. */}
      {slaytlar.map((sl, i) => (
        <div key={sl.kelime} aria-hidden={i !== aktif} className="absolute inset-0 -z-20">
          <Resim
            gorsel={sl.gorsel}
            sizes="100vw"
            oncelikli={i === 0}
            loading="eager"
            className={cn(
              "yavas-yaklas size-full",
              i === aktif ? "scale-100 opacity-100" : "scale-[1.08] opacity-0",
            )}
          />
        </div>
      ))}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_10_10/0.92)_0%,rgb(11_10_10/0.55)_45%,rgb(11_10_10/0.25)_75%,rgb(11_10_10/0.45)_100%)]"
      />

      <div className="kapsayici flex h-full flex-col pt-6 pb-8 md:pt-8 md:pb-12">
        {/* Üst satır: bölge etiketi + sayaç ve oklar. */}
        <div className="flex items-center justify-between gap-4">
          {ust ? (
            <p className="hidden rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs sm:block font-semibold tracking-wide backdrop-blur-sm sm:text-sm">
              {ust}
            </p>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-3">
            <p className="font-baslik text-sm font-semibold whitespace-nowrap tabular-nums" aria-live={durdu ? "polite" : "off"}>
              <span className="sr-only">Slayt </span>
              {iki(aktif + 1)} <span className="text-white/50">/ {iki(n)}</span>
              <span className="sr-only">: {s.etiket}</span>
            </p>
            <button
              type="button"
              onClick={() => git(aktif - 1)}
              aria-label="Önceki slayt"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-gece-900"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => git(aktif + 1)}
              aria-label="Sonraki slayt"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-gece-900"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        <div className="mt-auto">
          {/* Dev kelime: slayt değişince alttan kayarak gelir. */}
          <div className="overflow-hidden pb-1" aria-hidden>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={s.kelime}
                initial={azHareket ? { opacity: 0 } : { y: "105%" }}
                animate={azHareket ? { opacity: 1 } : { y: 0 }}
                exit={azHareket ? { opacity: 0 } : { y: "-105%" }}
                transition={{ duration: azHareket ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-baslik text-[clamp(3.5rem,15vw,11.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase"
              >
                {s.kelime}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-5 grid gap-6 border-t border-white/20 pt-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
            <div>
              {s.href ? (
                <Link
                  href={s.href}
                  className="group mb-3 inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
                >
                  {s.etiket}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              ) : (
                <p className="mb-3 text-sm font-semibold text-white/85">{s.etiket}</p>
              )}
              <h1 className="max-w-3xl text-[1.75rem] leading-[1.12] font-bold text-white sm:text-4xl lg:text-[2.75rem]">
                {baslik}
              </h1>
            </div>
            <div>
              <p className="hidden max-w-md text-white/80 sm:block lg:text-lg">{metin}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button href={kesifCta.href} varyant="vurgu" boy="lg">
                  {kesifCta.ad}
                  <ArrowRight className="size-5" aria-hidden />
                </Button>
                {/* Telefonun yanında yalnız Instagram logosu (kullanıcı 2026-12-06) */}
                <div className="flex gap-3">
                  <Button href={firma.telefonHref} varyant="acik" boy="lg" className="flex-1" ikon={<Phone className="size-5" aria-hidden />}>
                    {firma.telefon}
                  </Button>
                  {firma.instagram && (
                    <a
                      href={firma.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram hesabımız"
                      title="Instagram"
                      className="grid aspect-square shrink-0 place-items-center rounded-full border border-white/30 bg-white/5 px-3.5 text-white hover:bg-white/15"
                    >
                      <InstagramIkon className="size-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* İlerleme çubukları: etkin olanın dolması bitince sonraki slayta geçer. */}
          <div className="mt-8 flex gap-2">
            {slaytlar.map((sl, i) => (
              <button
                key={sl.kelime}
                type="button"
                onClick={() => git(i)}
                aria-label={`${i + 1}. slayt: ${sl.etiket}`}
                aria-current={i === aktif ? "true" : undefined}
                className="group flex h-6 flex-1 cursor-pointer items-center"
              >
                <span className="relative block h-0.5 w-full overflow-hidden rounded-full bg-white/25 group-hover:bg-white/45">
                  {i === aktif && (
                    <span
                      key={aktif}
                      onAnimationEnd={() => git(aktif + 1)}
                      style={{ animationPlayState: durdu ? "paused" : "running", animationDuration: `${SURE_SN}s` }}
                      className={cn(
                        "absolute inset-y-0 left-0 bg-white",
                        azHareket ? "w-full" : "w-0 animate-[dolum_linear_forwards]",
                      )}
                    />
                  )}
                  {i < aktif && <span className="absolute inset-0 bg-white/60" />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

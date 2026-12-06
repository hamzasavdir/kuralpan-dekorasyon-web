import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { cn } from "./cn";

// M3 yeni logoyu bu yola koyunca kendiliğinden kullanılır (derleme anında kontrol edilir).
const LOGO_YOLU = "/img/logo.svg";
const LOGO_BEYAZ = "/img/logo-beyaz.svg"; // koyu zemin sürümü (M3)
const var_ = (yol: string) => existsSync(path.join(process.cwd(), "public", yol));
const logoVar = var_(LOGO_YOLU);
const beyazVar = var_(LOGO_BEYAZ);

/** Logo + ana sayfa bağlantısı. `ton="acik"`: koyu zemin üstünde beyaz. Sunucu bileşeni. */
export function Logo({ ton = "koyu", className }: { ton?: "koyu" | "acik"; className?: string }) {
  return (
    <Link href="/" aria-label="Kuralpan Dekorasyon, ana sayfa" className={cn("inline-flex items-center", className)}>
      {logoVar ? (
        // eslint-disable-next-line @next/next/no-img-element -- statik export, SVG
        <img
          src={ton === "acik" && beyazVar ? LOGO_BEYAZ : LOGO_YOLU}
          alt=""
          width={180}
          height={40}
          className={cn("h-9 w-auto md:h-10", ton === "acik" && !beyazVar && "brightness-0 invert")}
        />
      ) : (
        <Kelime ton={ton} />
      )}
    </Link>
  );
}

// Geçici kelime-işaret: K amblemi + KURALPAN / DEKORASYON (mevcut kimlik).
function Kelime({ ton }: { ton: "koyu" | "acik" }) {
  return (
    <span className="flex items-center gap-2.5" aria-hidden="true">
      <span
        className={cn(
          "grid size-9 place-items-center rounded-lg font-baslik text-xl font-extrabold md:size-10",
          ton === "acik" ? "bg-white text-marka-700" : "bg-marka-600 text-white",
        )}
      >
        K
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-baslik text-[1.05rem] font-extrabold tracking-[0.06em] md:text-lg",
            ton === "acik" ? "text-white" : "text-gece-900",
          )}
        >
          KURALPAN
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-semibold tracking-[0.32em]",
            ton === "acik" ? "text-marka-200" : "text-marka-600",
          )}
        >
          DEKORASYON
        </span>
      </span>
    </span>
  );
}

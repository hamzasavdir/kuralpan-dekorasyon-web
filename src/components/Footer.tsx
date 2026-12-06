import { Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { firma } from "@/content/firma";
import { InstagramIkon } from "./InstagramIkon";
import { Logo } from "./Logo";
import { anaMenu, yasalMenu } from "./nav";

/** Site altı: kısa tanım, menü, iletişim, yasal bağlantılar. layout.tsx'te bir kez. */
export function Footer() {
  return (
    <footer className="bg-gece-950 text-white/75">
      <div className="kapsayici grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
        <div className="max-w-sm">
          <Logo ton="acik" />
          <p className="mt-5 text-[0.95rem] leading-relaxed">
            {firma.kisaTanim}. {firma.hizmetBolgesi}.
          </p>
        </div>

        <nav aria-label="Alt menü">
          <h2 className="font-baslik text-sm font-semibold tracking-wider text-white uppercase">Sayfalar</h2>
          <ul className="mt-4 grid gap-2.5">
            {anaMenu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="hover:text-white">
                  {m.ad}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-baslik text-sm font-semibold tracking-wider text-white uppercase">İletişim</h2>
          <ul className="mt-4 grid gap-3 text-[0.95rem]">
            <li>
              <a href={firma.telefonHref} className="flex items-center gap-3 hover:text-white">
                <Phone className="size-4 shrink-0 text-marka-300" aria-hidden />
                {firma.telefon}
              </a>
            </li>
            <li>
              <a href={firma.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                <MessageCircle className="size-4 shrink-0 text-marka-300" aria-hidden />
                WhatsApp ile yazın
              </a>
            </li>
            <li>
              <a href={`mailto:${firma.email}`} className="flex items-center gap-3 break-all hover:text-white">
                <Mail className="size-4 shrink-0 text-marka-300" aria-hidden />
                {firma.email}
              </a>
            </li>
            {firma.instagram && (
              <li>
                <a href={firma.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                  <InstagramIkon className="size-4 shrink-0 text-marka-300" />
                  Instagram'da takip edin
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="kapsayici flex flex-col gap-3 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {firma.ad}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {yasalMenu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="hover:text-white">
                  {m.ad}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

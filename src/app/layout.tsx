import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Footer, Header, MobileCTA } from "@/components";
import { jsonLdMetni, localBusinessJsonLd, varsayilanMetadata } from "@/lib/seo";
import "./globals.css";

// latin-ext: Türkçe ğ/ş/ı için şart.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin", "latin-ext"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"], display: "swap" });

// "light dark": Chrome otomatik karanlık modu yalnız karanlığı desteklemeyen sayfalara uygular ("only light" yetmedi,
// kullanıcının Chrome.unda denendi). Sayfa yine açık renk çizilir; form/kaydırma çubuğu renkleri globals.css.te sabit.
export const viewport: Viewport = { colorScheme: "light dark" };

export const metadata: Metadata = {
  ...varsayilanMetadata,
  icons: {
    icon: [
      { url: "/img/favicon.svg", type: "image/svg+xml" },
      { url: "/img/favicon.ico", sizes: "32x32" },
    ],
    apple: "/img/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdMetni(localBusinessJsonLd()) }}
        />
        <Header />
        {/* #icerik: Header'daki "İçeriğe geç" bağlantısının hedefi */}
        <main id="icerik" className="flex-1">{children}</main>
        <Footer />
        <MobileCTA />
      </body>
    </html>
  );
}

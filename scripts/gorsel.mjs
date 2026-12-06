// M3 görsel hattı: referans/gorsel_kaynak → site/public/img + src/content/gorseller.ts
// Çalıştır (site/ içinde): node scripts/gorsel.mjs
// Fotoğraf: <alan>/<ad>-{640,1280,1920}.webp (kaynaktan büyük boy üretilmez). Logo, favicon, OG görseli de üretilir.
import sharp from "sharp";
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";

const SITE = path.resolve(import.meta.dirname, "..");
const KAYNAK = path.resolve(SITE, "../referans/gorsel_kaynak");
const IMG = path.join(SITE, "public/img");
const BOYLAR = [640, 1280, 1920];

// ad → [alan, alt metin, Unsplash kimliği]. Kaynak dosya: indirilen/<ad>.jpg. Lisans: referans/gorsel_kaynak/LISANS.md
const LISTE = {
  hero: ["genel", "Geniş pencereli, açık renkli modern oturma odası", "vIbxvHj9m9g"],
  hakkimizda: ["genel", "Yıkım ve yenileme aşamasındaki bir dairede çalışan usta", "Te48TPzdcU8"],
  "anahtar-teslim-tadilat": ["hizmet", "Tadilat sırasında dolapları naylonla korunmuş mutfak", "UqNEbyRQ660"],
  "ic-mekan-tasarimi": ["hizmet", "Ahşap ve toprak tonlarında düzenlenmiş geniş salon", "9M66C_w_ToM"],
  "mutfak-yenileme": ["hizmet", "Beyaz dolaplı, mermer tezgahlı modern mutfak", "GliaHAJ3_5A"],
  "banyo-yenileme": ["hizmet", "Cam duşakabinli, ahşap dolaplı yenilenmiş banyo", "g51F6-WYzyU"],
  "boya-badana": ["hizmet", "Beyaz duvara rulo ile boya uygulaması", "rMVjOX8nm2U"],
  "alci-asma-tavan": ["hizmet", "Metal profil ve alçıpan levhalarla bölme ve tavan yapımı", "0Pd_qKGIZ5k"],
  "zemin-kaplama": ["hizmet", "Zemine kaplama döşeyen usta", "VYn_OPplC34"],
  "dekoratif-uygulamalar": ["hizmet", "Ahşap çıtalı dekoratif duvar paneli", "YpK65tUQipg"],
  "kapi-pencere": ["hizmet", "Beyaz çerçeveli çift kanatlı pencere", "Um6AfKJSJPQ"],
  "elektrik-tesisat": ["hizmet", "Elektrik panosunda ölçü aletiyle kontrol yapan elektrikçi", "PkHf7BUWbtk"],
  "dis-cephe-mantolama": ["hizmet", "Cephe çalışması için bina önüne kurulmuş iskele", "WN9QRESOu5c"],
  "dis-cephe-boya-kaplama": ["hizmet", "Çok katlı apartmanın boyalı dış cephesi", "PWuprKRcazQ"],
  "cati-tadilati": ["hizmet", "Çatıya kiremit döşeyen ustalar", "OnwxQNEbPco"],
  "su-yalitimi": ["hizmet", "Teras çatıya püskürtme su yalıtımı uygulaması", "ce2r9sPR_9E"],
  "balkon-teras": ["hizmet", "Ahşap zeminli, cam korkuluklu modern balkon", "L6qeLZGySzM"],
  "ofis-tadilati": ["hizmet", "Cam bölmeli ofis koridoru", "yWwob8kwOCk"],
  "magaza-eczane-tadilati": ["hizmet", "Raflarla düzenlenmiş eczane iç mekanı", "FOSgYGDktlE"],
  "fabrika-depo-tadilati": ["hizmet", "Cilalı beton zeminli boş depo", "3lkaszxWfGc"],
  "bina-ortak-alan": ["hizmet", "Ahşap kaplamalı apartman girişi ve asansör holü", "1PXsFfTbEcI"],
};

const kayit = {};
for (const [ad, [alan, alt, kimlik]] of Object.entries(LISTE)) {
  const giris = path.join(KAYNAK, "indirilen", `${ad}.jpg`);
  if (!existsSync(giris)) throw new Error(`kaynak yok: ${giris}`);
  const { width: w0, height: h0 } = await sharp(giris).rotate().metadata();
  mkdirSync(path.join(IMG, alan), { recursive: true });
  const boylar = BOYLAR.filter((b) => b <= w0);
  for (const b of boylar) {
    await sharp(giris).rotate().resize({ width: b }).webp({ quality: 72 })
      .toFile(path.join(IMG, alan, `${ad}-${b}.webp`));
  }
  const yol = (b) => `/img/${alan}/${ad}-${b}.webp`;
  const orta = boylar.includes(1280) ? 1280 : boylar.at(-1);
  kayit[ad] = {
    src: yol(orta),
    srcSet: boylar.map((b) => `${yol(b)} ${b}w`).join(", "),
    alt,
    width: orta,
    height: Math.round((orta * h0) / w0),
    kaynak: `https://unsplash.com/photos/${kimlik}`,
  };
}

// Logo (kontrol/m3/logo.mjs ile çizildi, kullanıcı A seçeneğini seçti)
for (const f of ["logo.svg", "logo-beyaz.svg"]) copyFileSync(path.join(KAYNAK, "logo", f), path.join(IMG, f));
const amblem = path.join(KAYNAK, "logo/amblem.svg");
copyFileSync(amblem, path.join(IMG, "favicon.svg"));
await sharp(amblem).resize(180, 180).flatten({ background: "#ffffff" }).png().toFile(path.join(IMG, "apple-touch-icon.png"));
await sharp(amblem).resize(512, 512).png().toFile(path.join(IMG, "icon-512.png"));
// favicon.ico: PNG gömülü tek boyutlu ICO (32 px)
const png32 = await sharp(amblem).resize(32, 32).png().toBuffer();
const ico = Buffer.alloc(22);
ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico.writeUInt8(32, 6); ico.writeUInt8(32, 7); ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(png32.length, 14); ico.writeUInt32LE(22, 18);
writeFileSync(path.join(IMG, "favicon.ico"), Buffer.concat([ico, png32]));

// OG görseli 1200x630: hero fotoğrafı + lacivert perde + beyaz logo (yazı fontu yok, logo çizgileri)
const logoBeyaz = await sharp(path.join(KAYNAK, "logo/logo-beyaz.svg")).resize({ width: 760 }).png().toBuffer();
const lm = await sharp(logoBeyaz).metadata();
const perde = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#121a27" stop-opacity=".92"/><stop offset="1" stop-color="#121a27" stop-opacity=".55"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`);
await sharp(path.join(KAYNAK, "indirilen/hero.jpg")).rotate().resize(1200, 630, { fit: "cover" })
  .composite([{ input: perde }, { input: logoBeyaz, left: 80, top: Math.round((630 - lm.height) / 2) }])
  .jpeg({ quality: 82 }).toFile(path.join(IMG, "og.jpg"));

const ts = `// OTOMATİK ÜRETİLDİ: site/scripts/gorsel.mjs (M3). Elle düzenleme; script'i değiştirip yeniden çalıştır.
// Bütün fotoğraflar Unsplash Lisansı ile alınmış TEMSİLİ görsellerdir, Kuralpan'ın kendi işi değildir.
// Projeler sayfasında gerçek iş gibi sunulmaz. Lisans kaydı: referans/gorsel_kaynak/LISANS.md

// Alanlar M1 components/Resim.tsx \`Gorsel\` tipine uyar: <Resim gorsel={gorseller.hero} sizes="100vw" oncelikli />
export type FotoKaydi = {
  /** Varsayılan boy (1280w, yoksa en büyüğü) */
  src: string;
  /** 640w, 1280w, 1920w */
  srcSet: string;
  alt: string;
  /** src'nin piksel ölçüsü (en/boy oranı için) */
  width: number;
  height: number;
  /** lisans kaynağı (sayfada gösterilmez) */
  kaynak: string;
};

export const gorseller = ${JSON.stringify(kayit, null, 2)} as const satisfies Record<string, FotoKaydi>;

export type GorselAdi = keyof typeof gorseller;

/** Logo: açık zeminde logo.svg, koyu zeminde logo-beyaz.svg (filtreyle beyazlatma yok: amblem kutusu var). */
export const logo = { acikZemin: "/img/logo.svg", koyuZemin: "/img/logo-beyaz.svg", width: 1, height: 1 } as const;
export const ogGorseli = { src: "/img/og.jpg", width: 1200, height: 630 } as const;
`;
// logo oranı SVG viewBox'tan
const [le, lb] = readFileSync(path.join(KAYNAK, "logo/logo.svg"), "utf8").match(/viewBox="0 0 (\d+) (\d+)"/).slice(1).map(Number);
writeFileSync(path.join(SITE, "src/content/gorseller.ts"), ts.replace("width: 1, height: 1", `width: ${le}, height: ${lb}`));
console.log(`${Object.keys(kayit).length} fotoğraf, logo ${le}x${lb}, favicon, og.jpg hazır`);

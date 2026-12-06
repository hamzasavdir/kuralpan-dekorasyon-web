# Kuralpan Dekorasyon — React site planı (M0, 2026-12-06, Codex 1 ile birleştirildi, kullanıcı onayladı)

## Amaç
Eski PHP sitesinin içeriğini (16 sayfa) koruyarak, Instagram örneğindeki gibi animasyonlu, modern, hızlı ve
Google'da bulunabilir bir site. Hedef kitle: İstanbul (Anadolu yakası, Ümraniye) ev/ofis tadilat-dekorasyon müşterisi.
Tek ana hedef: **ziyaretçiyi teklif/keşif talebine (form, telefon, WhatsApp) götürmek.**

## Teknik yığın
- **Next.js (App Router) + TypeScript**, `output: 'export'` → her sayfa ayrı statik HTML (Google için iyi; Node sunucusu
  gerekmez, her hostinge FTP ile atılır).
- **Tailwind CSS + shadcn/ui** (21st.dev bileşenleri bu temele göre yazılı).
- **Framer Motion** (`motion` paketi): kaydırınca belirme, kart hover, menü (ölçülü; "Tasarım yönü").
  `prefers-reduced-motion` açıksa animasyon kapanır.
- **21st.dev Magic MCP** + **UI UX Pro Max skill**: bileşen ve tasarım sistemi önerisi.
- Görseller `next/image` yerine derleme anında `sharp` ile WebP + 3 boy (statik export'ta next/image optimizasyonu yok).
- İletişim formu: statik sayfadan `fetch` ile **tek PHP dosyası** `api/iletisim.php` (hosting'de): doğrulama, honeypot +
  basit hız sınırı, e-posta bildirimi (SMTP), isteğe bağlı MySQL kaydı. Hata ayrıntısı kullanıcıya gösterilmez.
  `api/` export çıktısına otomatik girmez: yayın paketi = `out/` + `api/`. Önizleme `next start` ile değil, `out/`
  statik servis edilerek yapılır. MySQL yalnız talep takibi istenirse.
- Çerez: yalnız gerekli çerez + (analitik eklenirse) onay; tek, düzgün çalışan banner.

## Hizmet kataloğu (kullanıcı 2026-12-06: "rakip sitedeki işlerin hepsini yapıyoruz, eksik varsa ekle, iç-dış cephe de")
Kaynak: eski site + mytinsaatmimarlik.com hizmet listesi + eksikler. Bütün hizmetler kullanıcı tarafından teyit edildi (2026-12-06). Slug'lar URL'dir.

**İç mekan**
1. `anahtar-teslim-tadilat` — A'dan Z'ye komple ev/daire tadilatı
2. `ic-mekan-tasarimi` — konsept, 2D/3D, renk-malzeme
3. `mutfak-yenileme`
4. `banyo-yenileme`
5. `boya-badana` — iç cephe boya, dekoratif boya
6. `alci-asma-tavan` — alçı, alçıpan bölme, asma tavan, kartonpiyer, gizli ışık
7. `zemin-kaplama` — parke, laminat, seramik/fayans, epoksi
8. `dekoratif-uygulamalar` — duvar kağıdı, TV ünitesi, lambiri, duvar paneli
9. `kapi-pencere` — iç kapı, PVC/alüminyum doğrama
10. `elektrik-tesisat` — elektrik + aydınlatma, sıhhi tesisat (su/gider)

**Dış cephe ve çatı**
11. `dis-cephe-mantolama` — ısı yalıtımı (mantolama)
12. `dis-cephe-boya-kaplama` — dış cephe boya, kompozit/taş/siding kaplama
13. `cati-tadilati` — kiremit, oluk, çatı su yalıtımı
14. `su-yalitimi` — balkon, teras, bodrum su yalıtımı
15. `balkon-teras` — balkon/teras yenileme

**Ticari alanlar**
16. `ofis-tadilati`
17. `magaza-eczane-tadilati` — dükkan, eczane, kafe, klinik
18. `fabrika-depo-tadilati`
19. `bina-ortak-alan` — apartman girişi, merdiven, site ortak alanları

## Sayfalar (URL'ler kök domaine göre, `.php` yok)
`/` · `/hakkimizda` · `/hizmetler` (3 kategori) · `/hizmetler/<slug>` (yukarıdaki 19) · `/projeler` · `/sss` ·
`/iletisim` · `/cerez-politikasi` · `/kvkk` (form aydınlatma metni) · 404.
Hizmet detay sayfası tek şablon, içerik `site/src/content/hizmetler.ts`'den: başlık, kısa tanım, kapsam, süreç,
fiyatı etkileyenler, sık sorulanlar (2–3), ilgili hizmetler, CTA.

## Özgünlük (zorunlu)
Eski Kuralpan sitesindeki bazı metinler MYT sitesiyle birebir aynı (slogan "Güvenle Başlayan, Kaliteyle Tamamlanan
Yapılar", "Deneyim, Güven ve Estetiğin Buluşma Noktası", 950+/25+/%100, SSS cevapları). **Hiçbir metin, rakam veya
müşteri yorumu başka siteden alınmaz**; bütün metinler yeniden yazılır. Müşteri yorumu yalnız gerçek ve izinli olursa
(ör. Google yorumları) eklenir. Rakip site yalnız hizmet listesi için kaynaktır.

## Tasarım yönü (UI UX Pro Max ile kesinleşecek)
- Marka (kullanıcı 2026-12-06, M1): ana renk **siyah/antrasit** + sıcak nötr; terrakota yalnız "Ücretsiz keşif"; logo
  mavi olmak zorunda değil (antrasit). Başlık fontu karakterli
  sans (ör. "Plus Jakarta Sans"), metin "Inter"; Türkçe karakter desteği şart.
- Ana sayfa akışı: hero (gerçek proje fotoğrafı; başlık hizmet + bölge + eylem, ör. "Ümraniye ve Anadolu Yakası'nda
  ev ve ofis tadilatı" + "Ücretsiz keşif talep et") → güven şeridi (yalnız doğrulanmış bilgi) → hizmet kartları →
  seçili projeler → süreç (4 adım) → SSS → CTA → footer. Önce/sonra kaydırıcı yalnız eşleşen gerçek fotoğraf varsa.
- **Hareketli, editoryal stil (kullanıcı 2026-12-06, M1; Codex 1'in "ölçülü" önerisini gevşetti):** Instagram örneği
  (31–35. sn) gibi tam ekran fotoğraf slaytı hero, dev başlık, kayan şerit, fotoğraflı hizmet kartları, kaydırınca belirme.
  `prefers-reduced-motion` açıksa animasyon kapanır; harita yok (ev ofisi).
- Doğrulanmamış rakamlar (950+ proje, 25+ yıl, %100 memnuniyet) kullanıcı teyit etmeden yayımlanmaz.
- Projeler: gerçek fotoğraf varsa 3–5 iş için kapsam + semt + sonuç; ilgili hizmet sayfasına bağlanır.
- Sabit WhatsApp + telefon düğmesi (mobilde alt çubuk). Reklam panosu yok.
- Form kısa: ad, telefon, ilçe, kısa iş tarifi (e-posta isteğe bağlı). Başarı/hata durumu tasarlı, hatada girilen
  bilgi korunur.

## SEO
Sayfa başına title/description, Open Graph, favicon, `sitemap.xml`, `robots.txt`, `LocalBusiness` JSON-LD (adres,
telefon, hizmet bölgesi), tek `h1`, anlamlı `alt`. Tek URL biçimi (sonda `/`; canonical + sitemap aynı). İşletme adı/telefon/bölge GBP, iletişim sayfası ve JSON-LD'de
aynı. Hizmet sayfaları özgün (kapsam, fiyatı etkileyenler, ilgili proje); ilçe adı değiştirilmiş seri sayfa yok.
Analitik eklenirse form gönderimi, telefon ve WhatsApp tıklaması ayrı ölçülür. Yayın sonrası Search Console + Google Business Profile (M4).

## Modüller (oturumlar, "Kuralpan Dekorasyon" bölümü)
| # | modül | iş | yazdığı dosyalar |
|---|---|---|---|
| M0 | Ana / Plan | plan, onay, ortak kurallar, iskelet, kök entegrasyon | CLAUDE.md, DEVAM.md, moduller/, site/PLAN.md, site/ kök yapılandırma + package-lock.json, src/app/layout.tsx |
| M1 | Tasarım sistemi + ortak bileşenler | renk/font token, header, footer, hero bileşeni, butonlar, animasyon kalıpları | site/src/components/**, site/src/app/globals.css |
| M2 | Sayfalar + içerik | metinleri taşı/düzelt, bütün sayfalar + metadata, form arayüzü | site/src/app/** (layout.tsx, globals.css hariç), site/src/content/** (gorseller.ts hariç) |
| M3 | Görseller | fotoğraf optimizasyonu, hero/hizmet görselleri | site/public/img/**, site/scripts/gorsel.mjs, site/src/content/gorseller.ts |
| M4 | Form arka ucu + SEO + yayın | api/iletisim.php, SEO yardımcıları, sitemap, JSON-LD, yükleme | site/api/**, site/src/lib/**, site/public/{robots.txt,sitemap.xml}, cikti/ |

## Sıra
M0 iskelet ✅ → **M4 form arka ucu hedef hostingde erken sınanır** (PHP, SMTP, 404, alt sayfa doğrudan açılış) ∥
M1 tasarım sistemi + hero (onay: ilk ekran görüntüsü) → M2/M3 paralel → M4 SEO + yayın paketi → son kontrol
(Lighthouse mobil ≥ 90, bütün linkler, form testi, telefon görünümü) → kullanıcı onayı → yayın.

## Kullanıcıdan gerekenler
1. 21st.dev Magic API anahtarı (kendisi kurar).
2. Gerçek proje fotoğrafları (varsa önce/sonra), logo dosyası (SVG/PNG yüksek çözünürlük).
3. Rakamların doğruluğu (950+ proje, 25+ yıl), alan adı ve hosting bilgisi.

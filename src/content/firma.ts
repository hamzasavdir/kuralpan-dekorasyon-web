// Firma bilgisi: tek kaynak. Ad/telefon/adres GBP, iletişim sayfası ve JSON-LD'de aynı olmalı (site/PLAN.md "SEO").
// Kaynak: referans/firma_bilgileri.md (kullanıcı 2026-12-06). İş sayısı, garanti, ödeme koşulu sitede yok (kullanıcı).
// TODO_KULLANICI: adres No (32 mi 34 mü), telefon ve e-posta teyit bekliyor; teyide kadar eski siteden gelen değerler.
// Değer TODO_KULLANICI iken sayfalar o alanı göstermez (bkz. bilinir()).
export const TODO_KULLANICI = "TODO_KULLANICI" as const;
export const bilinir = (v: string) => v !== TODO_KULLANICI;

export const firma = {
  ad: "Kuralpan Dekorasyon",
  sirketTuru: "Şahıs şirketi",
  kurucu: "İbrahim Sav",
  // KVKK veri sorumlusu satırı (şahıs şirketi: gerçek kişi + işletme adı).
  unvan: "İbrahim Sav – Kuralpan Dekorasyon (şahıs şirketi)" as string,
  kurulusYili: "2007" as string,
  calismaSaatleri: "Esnek çalışma saatleri — arayın veya WhatsApp'tan yazın" as string,
  instagram: "" as string, // kullanıcı kararı bekliyor; boşken gösterilmez
  kisaTanim: "İç mekan, dış cephe ve ticari alan tadilatı",
  telefon: "+90 533 466 02 18",
  telefonHref: "tel:+905334660218",
  whatsappHref: "https://wa.me/905334660218",
  email: "kuralpandekorasyon@gmail.com",
  adres: {
    sokak: "Esenkent Mahallesi, Çetinemeç Caddesi, Yadigar Sokak No:32",
    ilce: "Ümraniye",
    il: "İstanbul",
    ulke: "TR",
    tamami: "Esenkent Mah. Çetinemeç Cad. Yadigar Sk. No:32, Ümraniye / İstanbul",
  },
  // Harita yalnız tıklanınca yüklenir (site/PLAN.md "Tasarım yönü").
  haritaHref:
    "https://www.google.com/maps/search/?api=1&query=Esenkent+Mah.+%C3%87etineme%C3%A7+Cad.+Yadigar+Sk.+No%3A32+%C3%9Cmraniye+%C4%B0stanbul",
  hizmetBolgesi: "İstanbul ve çevresi",
  // İstanbul dışı işler görüşmeyle; oradaki keşif her zaman ücretsiz değil.
  istanbulDisi: "İstanbul dışındaki işleri karşılıklı görüşerek üstleniyoruz.",
  ilceler: [
    "Ümraniye",
    "Ataşehir",
    "Üsküdar",
    "Kadıköy",
    "Çekmeköy",
    "Sancaktepe",
    "Maltepe",
    "Kartal",
    "Beykoz",
    "Sultanbeyli",
    "Pendik",
    "Diğer",
  ],
} as const;

export type Adim = { baslik: string; metin: string };

// Ana sayfa ve hizmetler sayfasındaki genel çalışma süreci (4 adım).
export const calismaSureci: Adim[] = [
  {
    baslik: "Keşif",
    metin:
      "Alanı yerinde görüyor, ölçü alıyor ve sizden ne istediğinizi dinliyoruz. Görünmeyen sorunları (nem, çatlak, eski tesisat) bu aşamada not ediyoruz.",
  },
  {
    baslik: "Yazılı teklif",
    metin:
      "Yapılacak işleri kalem kalem, malzeme seçenekleri ve tahmini süreyle birlikte yazılı olarak iletiyoruz. Sürpriz kalem bırakmamaya çalışıyoruz.",
  },
  {
    baslik: "Uygulama",
    metin:
      "Takvimi birlikte belirliyor, işi sırasıyla yürütüyoruz. Alanı korumaya alıyor, ilerlemeyi düzenli olarak sizinle paylaşıyoruz.",
  },
  {
    baslik: "Teslim",
    metin:
      "İşi sizinle birlikte kontrol ediyor, eksikleri gideriyor, alanı temizlenmiş olarak teslim ediyoruz.",
  },
];

// Firmanın farkı (kullanıcı): "İşi kendi işimiz gibi sahiplenmek."
export const fark = "İşi kendi işimiz gibi sahipleniyoruz.";

// Güven şeridi: yalnız kullanıcının teyit ettiği bilgi.
export const guvenMaddeleri: string[] = [
  "2007'den beri, Ümraniye merkezli",
  "İstanbul ve çevresinde ücretsiz keşif, yazılı teklif",
  "İç mekan, dış cephe ve ticari alan tek ekipten",
  "İşi kendi işimiz gibi sahipleniyoruz",
];

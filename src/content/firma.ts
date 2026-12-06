// Firma bilgisi: tek kaynak. Ad/telefon/adres GBP, iletişim sayfası ve JSON-LD'de aynı olmalı (site/PLAN.md "SEO").
// Doğrulanmamış rakam (proje sayısı, yıl, memnuniyet yüzdesi) burada yok; kullanıcı teyit edince eklenir.

// TODO_KULLANICI: M0, kullanıcıdan gelen bilgiyi referans/firma_bilgileri.md'ye yazınca bu alanlar doldurulur.
// Değer TODO_KULLANICI iken sayfalar o alanı göstermez (bkz. bilinir()).
export const TODO_KULLANICI = "TODO_KULLANICI" as const;
export const bilinir = (v: string) => v !== TODO_KULLANICI;

export const firma = {
  ad: "Kuralpan Dekorasyon",
  unvan: TODO_KULLANICI as string, // resmi ticari unvan (KVKK veri sorumlusu)
  kurulusYili: TODO_KULLANICI as string,
  calismaSaatleri: TODO_KULLANICI as string,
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
  // TODO_KULLANICI: teyit bekliyor; şimdilik site/PLAN.md "Amaç"taki hedef bölge.
  hizmetBolgesi: "Ümraniye ve İstanbul Anadolu Yakası",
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

// Güven şeridi: yalnız doğrulanabilir bilgi. TODO_KULLANICI: "ücretsiz keşif" teyidi.
export const guvenMaddeleri: string[] = [
  "Ücretsiz keşif ve yazılı teklif",
  "İç mekan, dış cephe ve ticari alan tek ekipten",
  "Ümraniye merkezli, Anadolu Yakası'na hızlı ulaşım",
  "İş bitiminde temiz teslim",
];

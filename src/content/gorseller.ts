// OTOMATİK ÜRETİLDİ: site/scripts/gorsel.mjs (M3). Elle düzenleme; script'i değiştirip yeniden çalıştır.
// Bütün fotoğraflar Unsplash Lisansı ile alınmış TEMSİLİ görsellerdir, Kuralpan'ın kendi işi değildir.
// Projeler sayfasında gerçek iş gibi sunulmaz. Lisans kaydı: referans/gorsel_kaynak/LISANS.md

// Alanlar M1 components/Resim.tsx `Gorsel` tipine uyar: <Resim gorsel={gorseller.hero} sizes="100vw" oncelikli />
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

export const gorseller = {
  "hero": {
    "src": "/img/genel/hero-1280.webp",
    "srcSet": "/img/genel/hero-640.webp 640w, /img/genel/hero-1280.webp 1280w, /img/genel/hero-1920.webp 1920w",
    "alt": "Geniş pencereli, açık renkli modern oturma odası",
    "width": 1280,
    "height": 800,
    "kaynak": "https://unsplash.com/photos/vIbxvHj9m9g"
  },
  "hakkimizda": {
    "src": "/img/genel/hakkimizda-1280.webp",
    "srcSet": "/img/genel/hakkimizda-640.webp 640w, /img/genel/hakkimizda-1280.webp 1280w, /img/genel/hakkimizda-1920.webp 1920w",
    "alt": "Yıkım ve yenileme aşamasındaki bir dairede çalışan usta",
    "width": 1280,
    "height": 852,
    "kaynak": "https://unsplash.com/photos/Te48TPzdcU8"
  },
  "anahtar-teslim-tadilat": {
    "src": "/img/hizmet/anahtar-teslim-tadilat-1280.webp",
    "srcSet": "/img/hizmet/anahtar-teslim-tadilat-640.webp 640w, /img/hizmet/anahtar-teslim-tadilat-1280.webp 1280w, /img/hizmet/anahtar-teslim-tadilat-1920.webp 1920w",
    "alt": "Tadilat sırasında dolapları naylonla korunmuş mutfak",
    "width": 1280,
    "height": 853,
    "kaynak": "https://unsplash.com/photos/UqNEbyRQ660"
  },
  "ic-mekan-tasarimi": {
    "src": "/img/hizmet/ic-mekan-tasarimi-1280.webp",
    "srcSet": "/img/hizmet/ic-mekan-tasarimi-640.webp 640w, /img/hizmet/ic-mekan-tasarimi-1280.webp 1280w, /img/hizmet/ic-mekan-tasarimi-1920.webp 1920w",
    "alt": "Ahşap ve toprak tonlarında düzenlenmiş geniş salon",
    "width": 1280,
    "height": 675,
    "kaynak": "https://unsplash.com/photos/9M66C_w_ToM"
  },
  "mutfak-yenileme": {
    "src": "/img/hizmet/mutfak-yenileme-1280.webp",
    "srcSet": "/img/hizmet/mutfak-yenileme-640.webp 640w, /img/hizmet/mutfak-yenileme-1280.webp 1280w, /img/hizmet/mutfak-yenileme-1920.webp 1920w",
    "alt": "Beyaz dolaplı, mermer tezgahlı modern mutfak",
    "width": 1280,
    "height": 767,
    "kaynak": "https://unsplash.com/photos/GliaHAJ3_5A"
  },
  "banyo-yenileme": {
    "src": "/img/hizmet/banyo-yenileme-1280.webp",
    "srcSet": "/img/hizmet/banyo-yenileme-640.webp 640w, /img/hizmet/banyo-yenileme-1280.webp 1280w, /img/hizmet/banyo-yenileme-1920.webp 1920w",
    "alt": "Cam duşakabinli, ahşap dolaplı yenilenmiş banyo",
    "width": 1280,
    "height": 853,
    "kaynak": "https://unsplash.com/photos/g51F6-WYzyU"
  },
  "boya-badana": {
    "src": "/img/hizmet/boya-badana-1280.webp",
    "srcSet": "/img/hizmet/boya-badana-640.webp 640w, /img/hizmet/boya-badana-1280.webp 1280w, /img/hizmet/boya-badana-1920.webp 1920w",
    "alt": "Beyaz duvara rulo ile boya uygulaması",
    "width": 1280,
    "height": 960,
    "kaynak": "https://unsplash.com/photos/rMVjOX8nm2U"
  },
  "alci-asma-tavan": {
    "src": "/img/hizmet/alci-asma-tavan-1280.webp",
    "srcSet": "/img/hizmet/alci-asma-tavan-640.webp 640w, /img/hizmet/alci-asma-tavan-1280.webp 1280w, /img/hizmet/alci-asma-tavan-1920.webp 1920w",
    "alt": "Metal profil ve alçıpan levhalarla bölme ve tavan yapımı",
    "width": 1280,
    "height": 960,
    "kaynak": "https://unsplash.com/photos/0Pd_qKGIZ5k"
  },
  "zemin-kaplama": {
    "src": "/img/hizmet/zemin-kaplama-1280.webp",
    "srcSet": "/img/hizmet/zemin-kaplama-640.webp 640w, /img/hizmet/zemin-kaplama-1280.webp 1280w, /img/hizmet/zemin-kaplama-1920.webp 1920w",
    "alt": "Zemine kaplama döşeyen usta",
    "width": 1280,
    "height": 833,
    "kaynak": "https://unsplash.com/photos/VYn_OPplC34"
  },
  "dekoratif-uygulamalar": {
    "src": "/img/hizmet/dekoratif-uygulamalar-1280.webp",
    "srcSet": "/img/hizmet/dekoratif-uygulamalar-640.webp 640w, /img/hizmet/dekoratif-uygulamalar-1280.webp 1280w, /img/hizmet/dekoratif-uygulamalar-1920.webp 1920w",
    "alt": "Ahşap çıtalı dekoratif duvar paneli",
    "width": 1280,
    "height": 853,
    "kaynak": "https://unsplash.com/photos/YpK65tUQipg"
  },
  "kapi-pencere": {
    "src": "/img/hizmet/kapi-pencere-1280.webp",
    "srcSet": "/img/hizmet/kapi-pencere-640.webp 640w, /img/hizmet/kapi-pencere-1280.webp 1280w, /img/hizmet/kapi-pencere-1920.webp 1920w",
    "alt": "Beyaz çerçeveli çift kanatlı pencere",
    "width": 1280,
    "height": 854,
    "kaynak": "https://unsplash.com/photos/Um6AfKJSJPQ"
  },
  "elektrik-tesisat": {
    "src": "/img/hizmet/elektrik-tesisat-1280.webp",
    "srcSet": "/img/hizmet/elektrik-tesisat-640.webp 640w, /img/hizmet/elektrik-tesisat-1280.webp 1280w, /img/hizmet/elektrik-tesisat-1920.webp 1920w",
    "alt": "Elektrik panosunda ölçü aletiyle kontrol yapan elektrikçi",
    "width": 1280,
    "height": 960,
    "kaynak": "https://unsplash.com/photos/PkHf7BUWbtk"
  },
  "dis-cephe-mantolama": {
    "src": "/img/hizmet/dis-cephe-mantolama-1280.webp",
    "srcSet": "/img/hizmet/dis-cephe-mantolama-640.webp 640w, /img/hizmet/dis-cephe-mantolama-1280.webp 1280w, /img/hizmet/dis-cephe-mantolama-1920.webp 1920w",
    "alt": "Cephe çalışması için bina önüne kurulmuş iskele",
    "width": 1280,
    "height": 860,
    "kaynak": "https://unsplash.com/photos/WN9QRESOu5c"
  },
  "dis-cephe-boya-kaplama": {
    "src": "/img/hizmet/dis-cephe-boya-kaplama-1280.webp",
    "srcSet": "/img/hizmet/dis-cephe-boya-kaplama-640.webp 640w, /img/hizmet/dis-cephe-boya-kaplama-1280.webp 1280w, /img/hizmet/dis-cephe-boya-kaplama-1920.webp 1920w",
    "alt": "Çok katlı apartmanın boyalı dış cephesi",
    "width": 1280,
    "height": 813,
    "kaynak": "https://unsplash.com/photos/PWuprKRcazQ"
  },
  "cati-tadilati": {
    "src": "/img/hizmet/cati-tadilati-1280.webp",
    "srcSet": "/img/hizmet/cati-tadilati-640.webp 640w, /img/hizmet/cati-tadilati-1280.webp 1280w, /img/hizmet/cati-tadilati-1920.webp 1920w",
    "alt": "Çatıya kiremit döşeyen ustalar",
    "width": 1280,
    "height": 853,
    "kaynak": "https://unsplash.com/photos/OnwxQNEbPco"
  },
  "su-yalitimi": {
    "src": "/img/hizmet/su-yalitimi-1280.webp",
    "srcSet": "/img/hizmet/su-yalitimi-640.webp 640w, /img/hizmet/su-yalitimi-1280.webp 1280w, /img/hizmet/su-yalitimi-1920.webp 1920w",
    "alt": "Teras çatıya püskürtme su yalıtımı uygulaması",
    "width": 1280,
    "height": 853,
    "kaynak": "https://unsplash.com/photos/ce2r9sPR_9E"
  },
  "balkon-teras": {
    "src": "/img/hizmet/balkon-teras-1280.webp",
    "srcSet": "/img/hizmet/balkon-teras-640.webp 640w, /img/hizmet/balkon-teras-1280.webp 1280w, /img/hizmet/balkon-teras-1920.webp 1920w",
    "alt": "Ahşap zeminli, cam korkuluklu modern balkon",
    "width": 1280,
    "height": 718,
    "kaynak": "https://unsplash.com/photos/L6qeLZGySzM"
  },
  "ofis-tadilati": {
    "src": "/img/hizmet/ofis-tadilati-1280.webp",
    "srcSet": "/img/hizmet/ofis-tadilati-640.webp 640w, /img/hizmet/ofis-tadilati-1280.webp 1280w, /img/hizmet/ofis-tadilati-1920.webp 1920w",
    "alt": "Cam bölmeli ofis koridoru",
    "width": 1280,
    "height": 854,
    "kaynak": "https://unsplash.com/photos/yWwob8kwOCk"
  },
  "magaza-eczane-tadilati": {
    "src": "/img/hizmet/magaza-eczane-tadilati-1280.webp",
    "srcSet": "/img/hizmet/magaza-eczane-tadilati-640.webp 640w, /img/hizmet/magaza-eczane-tadilati-1280.webp 1280w, /img/hizmet/magaza-eczane-tadilati-1920.webp 1920w",
    "alt": "Raflarla düzenlenmiş eczane iç mekanı",
    "width": 1280,
    "height": 701,
    "kaynak": "https://unsplash.com/photos/FOSgYGDktlE"
  },
  "fabrika-depo-tadilati": {
    "src": "/img/hizmet/fabrika-depo-tadilati-1280.webp",
    "srcSet": "/img/hizmet/fabrika-depo-tadilati-640.webp 640w, /img/hizmet/fabrika-depo-tadilati-1280.webp 1280w, /img/hizmet/fabrika-depo-tadilati-1920.webp 1920w",
    "alt": "Cilalı beton zeminli boş depo",
    "width": 1280,
    "height": 853,
    "kaynak": "https://unsplash.com/photos/3lkaszxWfGc"
  },
  "bina-ortak-alan": {
    "src": "/img/hizmet/bina-ortak-alan-1280.webp",
    "srcSet": "/img/hizmet/bina-ortak-alan-640.webp 640w, /img/hizmet/bina-ortak-alan-1280.webp 1280w, /img/hizmet/bina-ortak-alan-1920.webp 1920w",
    "alt": "Ahşap kaplamalı apartman girişi ve asansör holü",
    "width": 1280,
    "height": 960,
    "kaynak": "https://unsplash.com/photos/1PXsFfTbEcI"
  }
} as const satisfies Record<string, FotoKaydi>;

export type GorselAdi = keyof typeof gorseller;

/** Logo: açık zeminde logo.svg, koyu zeminde logo-beyaz.svg (filtreyle beyazlatma yok: amblem kutusu var). */
export const logo = { acikZemin: "/img/logo.svg", koyuZemin: "/img/logo-beyaz.svg", width: 398, height: 100 } as const;
export const ogGorseli = { src: "/img/og.jpg", width: 1200, height: 630 } as const;

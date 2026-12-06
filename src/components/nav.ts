// Ana menü: Header, Footer ve mobil menü aynı listeyi kullanır. Yollar sonda "/" ile (trailingSlash).
export const anaMenu = [
  { ad: "Ana Sayfa", href: "/" },
  { ad: "Hizmetler", href: "/hizmetler/" },
  { ad: "Projeler", href: "/projeler/" },
  { ad: "Hakkımızda", href: "/hakkimizda/" },
  { ad: "SSS", href: "/sss/" },
  { ad: "İletişim", href: "/iletisim/" },
] as const;

export const yasalMenu = [
  { ad: "KVKK aydınlatma metni", href: "/kvkk/" },
  { ad: "Çerez politikası", href: "/cerez-politikasi/" },
] as const;

// Birincil eylem: her yerde aynı metin ve hedef.
export const kesifCta = { ad: "Ücretsiz keşif iste", href: "/iletisim/" } as const;

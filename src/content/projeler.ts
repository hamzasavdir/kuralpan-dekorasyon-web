// Projeler (/projeler). Eski sitedeki proje başlıkları fikir kaynağı olarak alındı, metinler yeniden yazıldı.
// dogrulandi: false = fotoğrafın gerçek Kuralpan işi olduğu henüz teyit edilmedi (moduller/M3-gorseller/DURUM.md).
// Teyit gelene kadar sayfa bunları "uygulama örneği" olarak sunar, tamamlanmış müşteri işi gibi göstermez.
// gorsel: M3'ün gorseller.ts anahtarı (M3 hazırlayınca bağlanır).

export type Proje = {
  id: string;
  baslik: string;
  ozet: string;
  hizmet: string; // hizmetler.ts slug
  semt?: string; // yalnız gerçek iş teyit edilince
  gorsel?: string;
  dogrulandi: boolean;
};

export const projeler: Proje[] = [
  { id: "salon-yenileme", baslik: "Salon yenileme", ozet: "Boya, dekoratif duvar paneli ve aydınlatmayla salona yeni bir görünüm.", hizmet: "dekoratif-uygulamalar", dogrulandi: false },
  { id: "mutfak-dolap-tezgah", baslik: "Mutfak dolabı ve tezgâh", ozet: "Dolap ve tezgâh değişimi, tezgâh arası seramik.", hizmet: "mutfak-yenileme", dogrulandi: false },
  { id: "banyo-komple", baslik: "Komple banyo yenileme", ozet: "Tesisat kontrolü, su yalıtımı, seramik ve yeni duş alanı.", hizmet: "banyo-yenileme", dogrulandi: false },
  { id: "ofis-duzenleme", baslik: "Ofis düzenlemesi", ozet: "Bölme, zemin ve aydınlatmayla yeniden düzenlenen çalışma alanı.", hizmet: "ofis-tadilati", dogrulandi: false },
  { id: "zemin-laminat", baslik: "Laminat zemin", ozet: "Zemin tesviyesi ardından laminat ve süpürgelik uygulaması.", hizmet: "zemin-kaplama", dogrulandi: false },
  { id: "tv-unitesi", baslik: "TV ünitesi", ozet: "Çıta detaylı, gizli kablolu ve aydınlatmalı TV duvarı.", hizmet: "dekoratif-uygulamalar", dogrulandi: false },
  { id: "asma-tavan-spot", baslik: "Spotlu asma tavan", ozet: "Kademeli alçıpan tavan ve spot aydınlatma.", hizmet: "alci-asma-tavan", dogrulandi: false },
  { id: "duvar-kagidi", baslik: "Duvar kâğıdı", ozet: "Yüzey hazırlığı ardından desenli duvar kâğıdı uygulaması.", hizmet: "dekoratif-uygulamalar", dogrulandi: false },
];

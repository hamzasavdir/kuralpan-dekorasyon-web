// Genel sık sorulan sorular (/sss ve ana sayfa). Hizmete özel sorular hizmetler.ts içinde.
// Cevaplar bu proje için yazıldı; söz verilmeyen konularda (garanti süresi, ödeme planı) kullanıcı teyidi bekleniyor.
import type { Soru } from "./hizmetler";

export const genelSss: Soru[] = [
  {
    soru: "Keşif için ücret alıyor musunuz?",
    // TODO_KULLANICI: ücretsiz keşif teyidi.
    cevap: "Hayır. Keşif ve yazılı teklif ücretsizdir. Formu doldurmanız ya da bizi aramanız yeterli; uygun gün ve saati birlikte belirleriz.",
  },
  {
    soru: "Hangi bölgelerde çalışıyorsunuz?",
    cevap: "Ümraniye merkezliyiz ve ağırlıklı olarak İstanbul Anadolu Yakası'nda çalışıyoruz. Diğer bölgeler için işin kapsamına göre değerlendirme yapıyoruz.",
  },
  {
    soru: "Teklifte neler yer alıyor?",
    cevap: "Yapılacak işleri kalem kalem, kullanılacak malzemeyi ve tahmini süreyi yazılı olarak iletiyoruz. Böylece neye ödeme yaptığınızı baştan bilirsiniz.",
  },
  {
    soru: "Fiyatı neler belirliyor?",
    cevap: "Alanın büyüklüğü, mevcut durumu (tesisat, zemin, duvarlar), seçilen malzemenin sınıfı ve işin takvimi fiyatı belirleyen başlıca etkenlerdir. Her hizmet sayfasında o işe özel etkenleri bulabilirsiniz.",
  },
  {
    soru: "Malzemeyi siz mi alıyorsunuz, biz mi?",
    cevap: "İki yol da mümkün. Malzemeyi bizim tedarik etmemizi isteyebilir ya da kendiniz alabilirsiniz. İkinci durumda doğru miktar ve ölçü için listeyi sizinle paylaşıyoruz.",
  },
  {
    soru: "İş sırasında ilerlemeyi nasıl takip ederim?",
    cevap: "Önemli aşamalarda fotoğraf ve kısa bilgiyle sizi haberdar ediyoruz; dilediğiniz zaman alanı yerinde de görebilirsiniz.",
  },
  {
    soru: "Apartmanda tadilat için nelere dikkat etmeliyim?",
    cevap: "Bina yönetimine önceden bilgi vermeniz ve gürültülü işlerin saatlerine uyulması gerekir. Dış cephe, balkon kapatma gibi ortak alanı etkileyen işlerde kat malikleri kararı ve ilgili izinler gerekebilir.",
  },
  {
    soru: "İş bitince temizlik yapılıyor mu?",
    cevap: "Evet. Moloz ve artıkları alandan çıkarıyor, kaba temizliği yaparak teslim ediyoruz.",
  },
];

import { SayfaBasligi, Section } from "@/components";
import { bilinir, firma } from "@/content/firma";
import { sayfaMetadata } from "@/lib/seo";

export const metadata = sayfaMetadata({
  baslik: "KVKK aydınlatma metni",
  aciklama: "Kuralpan Dekorasyon iletişim formu ve teklif talepleri kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.",
  yol: "/kvkk",
});

// Taslak metin: yayından önce kullanıcı (gerekirse hukukçu) kontrol eder. Veri sorumlusu: firma.unvan (şahıs şirketi).
export default function Kvkk() {
  const sorumlu = bilinir(firma.unvan) ? firma.unvan : firma.ad;
  return (
    <>
      <SayfaBasligi
        baslik="KVKK aydınlatma metni"
        giris="6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 10. maddesi uyarınca, iletişim formu ve teklif talepleriniz kapsamında kişisel verilerinizin nasıl işlendiğini açıklıyoruz."
        yol={[{ ad: "KVKK aydınlatma metni" }]}
      />
      <Section ton="beyaz">
        <div className="metin max-w-3xl space-y-6 text-tas-800 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
          <h2>Veri sorumlusu</h2>
          <p>
            Veri sorumlusu: {sorumlu}. Adres: {firma.adres.tamami}. E-posta: {firma.email}. Telefon: {firma.telefon}.
          </p>

          <h2>Hangi verileri işliyoruz?</h2>
          <p>İletişim formunu doldurduğunuzda ya da bizimle telefon, WhatsApp veya e-posta yoluyla iletişime geçtiğinizde:</p>
          <ul>
            <li>Kimlik bilgisi: adınız ve soyadınız</li>
            <li>İletişim bilgisi: telefon numaranız, varsa e-posta adresiniz, ilçe bilginiz</li>
            <li>Talep bilgisi: yaptırmak istediğiniz işe dair yazdığınız açıklama</li>
            <li>İşlem güvenliği bilgisi: formun kötüye kullanımını önlemek için IP adresinizden türetilen ve geri çevrilemeyen bir özet, kısa süreliğine</li>
          </ul>

          <h2>Hangi amaçla işliyoruz?</h2>
          <ul>
            <li>Keşif ve teklif talebinize dönüş yapmak, keşif randevusu planlamak</li>
            <li>Teklif hazırlamak ve talep etmeniz hâlinde sözleşme sürecini yürütmek</li>
            <li>Formun otomatik ve kötü amaçlı gönderimlere karşı korunması</li>
          </ul>

          <h2>Hukuki sebep</h2>
          <p>
            Verileriniz, Kanun&apos;un 5. maddesinin 2. fıkrasındaki &quot;bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması&quot; (c bendi) ve &quot;ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati&quot; (f bendi) hukuki sebeplerine dayanılarak işlenir.
          </p>

          <h2>Verilerin aktarılması</h2>
          <p>
            Verileriniz pazarlama amacıyla üçüncü kişilerle paylaşılmaz. Form iletileri, sitenin barındırıldığı hosting sağlayıcısı ve e-posta hizmeti sağlayıcısı aracılığıyla bize ulaşır. Bu hizmet sağlayıcıların sunucuları yurt dışında bulunabilir; bu durumda aktarım Kanun&apos;un 9. maddesine uygun şekilde yapılır. Yasal bir zorunluluk olduğunda yetkili kamu kurumlarıyla paylaşılabilir.
          </p>

          <h2>Saklama süresi</h2>
          <p>
            Talebinize dönüş yaptıktan sonra, sözleşme kurulmazsa verilerinizi makul bir süre sonunda sileriz. Sözleşme kurulursa ilgili mevzuatta öngörülen saklama süreleri boyunca saklanır.
          </p>

          <h2>Haklarınız</h2>
          <p>Kanun&apos;un 11. maddesi uyarınca; verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı kişileri öğrenme, işlemeye itiraz etme ve zarara uğramanız hâlinde tazminat talep etme haklarına sahipsiniz.</p>
          <p>
            Başvurunuzu {firma.email} adresine e-posta ile ya da yukarıdaki adrese yazılı olarak iletebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.
          </p>
        </div>
      </Section>
    </>
  );
}

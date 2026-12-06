import Link from "next/link";
import { SayfaBasligi, Section } from "@/components";
import { firma } from "@/content/firma";
import { sayfaMetadata } from "@/lib/seo";

export const metadata = sayfaMetadata({
  baslik: "Çerez politikası",
  aciklama: "Kuralpan Dekorasyon web sitesinde çerez kullanımı hakkında bilgilendirme.",
  yol: "/cerez-politikasi",
});

// Site şu an çerez kullanmıyor (analitik yok). Analitik eklenirse bu sayfa ve onay banner'ı birlikte güncellenir.
export default function CerezPolitikasi() {
  return (
    <>
      <SayfaBasligi
        baslik="Çerez politikası"
        giris="Bu sayfa, sitemizin çerez ve benzeri teknolojileri nasıl kullandığını açıklar."
        yol={[{ ad: "Çerez politikası" }]}
      />
      <Section ton="beyaz">
        <div className="max-w-3xl space-y-6 text-tas-800 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
          <h2>Çerez nedir?</h2>
          <p>Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Siteyi hatırlamak, çalışmasını sağlamak ya da kullanımını ölçmek için kullanılırlar.</p>

          <h2>Sitemizde hangi çerezler var?</h2>
          <p>
            Sitemiz şu anda reklam, takip ya da analitik çerezi kullanmamaktadır. Sayfalar ve iletişim formu çerez olmadan çalışır.
          </p>
          <p>
            Telefon, WhatsApp veya harita bağlantılarına tıkladığınızda ilgili uygulama ya da üçüncü taraf site (ör. WhatsApp, Google Haritalar) açılır; bu sitelerin çerezleri kendi politikalarına tabidir.
          </p>

          <h2>İleride değişiklik</h2>
          <p>
            Ziyaret istatistiği gibi zorunlu olmayan bir çerez eklememiz gerekirse, bu çerezler yalnızca sizin onayınızla çalışır ve bu sayfa güncellenir.
          </p>

          <h2>Çerezleri nasıl yönetebilirim?</h2>
          <p>Tarayıcınızın ayarlarından çerezleri görebilir, silebilir ya da engelleyebilirsiniz.</p>

          <h2>İletişim</h2>
          <p>
            Sorularınız için {firma.email} adresine yazabilirsiniz. Kişisel verilerinizle ilgili ayrıntılar için{" "}
            <Link href="/kvkk/" className="font-semibold text-marka-700 hover:underline">KVKK aydınlatma metnine</Link> bakabilirsiniz.
          </p>
        </div>
      </Section>
    </>
  );
}

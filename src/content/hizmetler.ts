// 19 hizmet: hizmet detay sayfalarının tek içerik kaynağı (site/PLAN.md "Hizmet kataloğu").
// Bütün metinler bu proje için yazıldı; başka siteden cümle, rakam veya yorum alınmadı (site/PLAN.md "Özgünlük").
// teyit: false = kullanıcı bu hizmeti verdiğini henüz teyit etmedi (katalogdaki "?"); teyit gelmezse yayından önce çıkar.
// Süreler genel bilgi olarak "çoğu zaman / keşifte netleşir" diliyle yazıldı; firma adına söz verilmedi.

import type { Adim } from "./firma";

export type KategoriId = "ic-mekan" | "dis-cephe" | "ticari";

export type Kategori = { id: KategoriId; ad: string; ozet: string };

export const kategoriler: Kategori[] = [
  {
    id: "ic-mekan",
    ad: "İç mekan",
    ozet: "Ev ve dairelerde komple tadilattan tek odalık yenilemeye kadar iç mekan işleri.",
  },
  {
    id: "dis-cephe",
    ad: "Dış cephe ve çatı",
    ozet: "Binanın dışını koruyan ve yenileyen işler: yalıtım, cephe, çatı ve balkon.",
  },
  {
    id: "ticari",
    ad: "Ticari alanlar",
    ozet: "Ofis, dükkân, eczane, depo ve apartman ortak alanları için iş akışını aksatmayan tadilat.",
  },
];

export type Soru = { soru: string; cevap: string };

export type Hizmet = {
  slug: string;
  kategori: KategoriId;
  ad: string;
  /** Kart ve meta description için tek cümle. */
  ozet: string;
  /** Sayfa girişindeki 2–3 cümle. */
  giris: string;
  kapsam: string[];
  surec: Adim[];
  fiyatEtkenleri: string[];
  sss: Soru[];
  ilgili: string[];
  teyit: boolean;
};

export const hizmetler: Hizmet[] = [
  // ───────────── İç mekan ─────────────
  {
    slug: "anahtar-teslim-tadilat",
    kategori: "ic-mekan",
    ad: "Anahtar Teslim Tadilat",
    ozet: "Evinizin ya da dairenizin bütün tadilatını tek ekip ve tek takvimle, söküm ile temizlik dahil yürütüyoruz.",
    giris:
      "Birden fazla usta ile ayrı ayrı uğraşmak hem zaman hem de hata demek. Anahtar teslim tadilatta tesisattan boyaya kadar bütün işleri sırasıyla planlıyor, tek muhatap olarak takip ediyoruz. Siz yalnızca seçimleri yapıyor ve ilerlemeyi izliyorsunuz.",
    kapsam: [
      "Söküm, moloz taşıma ve alan koruma",
      "Elektrik ve sıhhi tesisatın yenilenmesi ya da düzenlenmesi",
      "Alçı, sıva, asma tavan ve bölme duvar işleri",
      "Mutfak ve banyo yenileme",
      "Zemin kaplama, iç kapı ve süpürgelik",
      "Boya ve son kat dekoratif uygulamalar",
      "İnce temizlik ve teslim kontrolü",
    ],
    surec: [
      { baslik: "Keşif ve ihtiyaç listesi", metin: "Daireyi oda oda geziyor, korunacak ve yenilenecek kısımları sizinle birlikte belirliyoruz." },
      { baslik: "Malzeme ve takvim", metin: "Malzeme seçeneklerini bütçe aralıklarıyla sunuyor, işlerin hangi sırayla yapılacağını yazılı takvime döküyoruz." },
      { baslik: "Kaba ve ince işler", metin: "Önce tesisat ve kaba işler, ardından kaplama ve boya gibi ince işler yapılır; her aşama bir sonrakinden önce kontrol edilir." },
      { baslik: "Kontrol ve teslim", metin: "Bitmiş daireyi birlikte geziyor, eksik listesini kapatıp temizlenmiş olarak teslim ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Dairenin metrekaresi ve oda sayısı",
      "Tesisatın tamamen mi yoksa kısmen mi yenileneceği",
      "Mutfak ve banyoda seçilen dolap, seramik ve vitrifiye sınıfı",
      "Zemin kaplama türü",
      "Binanın kat, asansör ve moloz taşıma koşulları",
    ],
    sss: [
      { soru: "Tadilat sürerken evde kalabilir miyiz?", cevap: "Komple tadilatta toz, gürültü ve kesintili su-elektrik nedeniyle evde kalmak çoğu zaman zordur. Kısmi işlerde odaları sırayla bitirerek evin bir bölümünü kullanılabilir tutmayı planlayabiliyoruz." },
      { soru: "Toplam süre ne kadar?", cevap: "Süre; dairenin büyüklüğüne, tesisatın durumuna ve malzemenin teslim süresine bağlıdır. Keşiften sonra iş kalemlerine göre yazılı bir takvim veriyoruz." },
      { soru: "Malzemeyi kendimiz alabilir miyiz?", cevap: "Evet. Dilerseniz malzemeyi siz alırsınız, biz işçilik ve uygulamayı üstleniriz. Bu durumda doğru ölçü ve miktar için listeyi sizinle paylaşırız." },
    ],
    ilgili: ["mutfak-yenileme", "banyo-yenileme", "ic-mekan-tasarimi"],
    teyit: true,
  },
  {
    slug: "ic-mekan-tasarimi",
    kategori: "ic-mekan",
    ad: "İç Mekan Tasarımı",
    ozet: "Uygulamaya başlamadan önce yerleşim, renk ve malzemeyi planlıyor, kararlarınızı görerek vermenizi sağlıyoruz.",
    giris:
      "Tadilatta en pahalı hata, bittikten sonra beğenilmeyen bir karardır. Tasarım aşamasında yerleşimi, renkleri ve malzemeleri önceden belirliyor; mümkün olan yerlerde çizim ve görsellerle gösteriyoruz. Tasarımı uygulayan ekip de biz olduğumuz için çizim ile sonuç arasındaki fark küçük kalır.",
    kapsam: [
      "Yerinde ölçü ve mevcut durum tespiti",
      "Mobilya ve yaşam alanı yerleşim planı",
      "Renk, malzeme ve aydınlatma önerileri",
      "Çizim ve görselleştirme (iş kapsamına göre 2D/3D)",
      "Uygulama için malzeme ve iş listesi",
    ],
    surec: [
      { baslik: "Tanışma", metin: "Alanı nasıl kullandığınızı, sevdiğiniz ve sevmediğiniz şeyleri dinliyoruz." },
      { baslik: "İlk öneri", metin: "Yerleşim ve renk-malzeme önerisini hazırlayıp sizinle birlikte değerlendiriyoruz." },
      { baslik: "Revizyon", metin: "Geri bildirimlerinize göre tasarımı netleştiriyor, bütçeyle uyumunu kontrol ediyoruz." },
      { baslik: "Uygulamaya geçiş", metin: "Onaylanan tasarımı iş listesine ve takvime çevirip uygulamaya başlıyoruz." },
    ],
    fiyatEtkenleri: [
      "Tasarlanacak alanın büyüklüğü ve oda sayısı",
      "İstenen çizim türü ve görselleştirme düzeyi",
      "Özel ölçü mobilya ve detay çizimi ihtiyacı",
      "Revizyon sayısı",
    ],
    sss: [
      { soru: "Tasarımı yaptırıp uygulamayı başka ekibe verebilir miyim?", cevap: "Bu konuyu keşifte konuşuyoruz. Tasarım ile uygulamanın aynı ekipte olması, çizimdeki detayların sahada doğru yorumlanmasını kolaylaştırır." },
      { soru: "Tek bir oda için de tasarım yapıyor musunuz?", cevap: "Evet. Salon, mutfak ya da çocuk odası gibi tek bir alan için de çalışabiliyoruz." },
    ],
    ilgili: ["anahtar-teslim-tadilat", "dekoratif-uygulamalar", "alci-asma-tavan"],
    teyit: true,
  },
  {
    slug: "mutfak-yenileme",
    kategori: "ic-mekan",
    ad: "Mutfak Yenileme",
    ozet: "Dolap, tezgâh, tezgâh arası, tesisat ve aydınlatmayı birlikte ele alarak kullanışlı bir mutfak kuruyoruz.",
    giris:
      "Mutfak, evde en çok kullanılan ve en çok tesisat barındıran alandır. Yenilemeyi yalnızca dolap değişimi olarak değil; su, gider, elektrik ve havalandırmayla birlikte planlıyoruz. Böylece yeni mutfak birkaç yıl sonra sızıntı ya da yetersiz priz gibi sorunlarla açılmaz.",
    kapsam: [
      "Eski dolap ve kaplamaların sökümü",
      "Su, gider ve elektrik hatlarının yeni yerleşime göre düzenlenmesi",
      "Duvar ve zemin hazırlığı, seramik uygulaması",
      "Dolap ve tezgâh montajı",
      "Tezgâh arası kaplama ve silikon işleri",
      "Dolap altı ve tavan aydınlatması",
    ],
    surec: [
      { baslik: "Ölçü ve yerleşim", metin: "Mutfağın ölçüsünü alıyor, beyaz eşya ve çalışma alanının yerleşimini sizinle belirliyoruz." },
      { baslik: "Malzeme seçimi", metin: "Dolap gövdesi, kapak, tezgâh ve seramik seçeneklerini artı-eksileriyle anlatıyoruz." },
      { baslik: "Tesisat ve hazırlık", metin: "Söküm sonrası tesisatı yeni yerleşime göre hazırlıyor, duvar ve zemini düzeltiyoruz." },
      { baslik: "Montaj ve teslim", metin: "Dolap ve tezgâhı monte ediyor, bağlantıları test edip mutfağı kullanıma hazır teslim ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Dolap metrajı ve kapak malzemesi",
      "Tezgâh türü (laminat, kompakt, kuvars, doğal taş vb.)",
      "Tesisatın yerinin değişip değişmeyeceği",
      "Seramik ve tezgâh arası kaplama seçimi",
      "Ankastre cihaz ve aydınlatma ihtiyacı",
    ],
    sss: [
      { soru: "Mutfağın yerini değiştirmek mümkün mü?", cevap: "Çoğu zaman mümkündür ancak gider eğimi, havalandırma ve binanın tesisat yapısı belirleyicidir. Keşifte yerinde bakıp net bir cevap veriyoruz." },
      { soru: "Yalnız dolap kapaklarını değiştirebilir misiniz?", cevap: "Gövdeler sağlamsa yalnız kapak ve tezgâh değişimiyle mutfağı daha düşük bütçeyle yenilemek mümkündür." },
    ],
    ilgili: ["banyo-yenileme", "elektrik-tesisat", "zemin-kaplama"],
    teyit: true,
  },
  {
    slug: "banyo-yenileme",
    kategori: "ic-mekan",
    ad: "Banyo Yenileme",
    ozet: "Su yalıtımından vitrifiyeye kadar banyonuzu katman katman, sızıntıya yer bırakmadan yeniliyoruz.",
    giris:
      "Banyoda görünen kısım seramik ve vitrifiye olsa da işin asıl önemli kısmı altında kalan tesisat ve su yalıtımıdır. Bu katmanlar doğru yapılmazsa sorun aylar sonra alt kattaki komşunun tavanında ortaya çıkar. Banyoyu bu sırayı atlamadan yeniliyoruz.",
    kapsam: [
      "Eski seramik, vitrifiye ve tesisatın sökümü",
      "Temiz su ve gider hatlarının yenilenmesi",
      "Zemin ve duvar diplerine su yalıtımı",
      "Duvar ve zemin seramiği",
      "Duşakabin, duş teknesi ya da zemine gömme duş uygulaması",
      "Lavabo, klozet (gömme rezervuar dahil), batarya ve aksesuar montajı",
      "Havalandırma ve aydınlatma",
    ],
    surec: [
      { baslik: "Keşif", metin: "Mevcut tesisatı, gider eğimini ve varsa nem izlerini kontrol ediyoruz." },
      { baslik: "Seçimler", metin: "Seramik, vitrifiye ve duş çözümünü alanın ölçüsüne göre birlikte seçiyoruz." },
      { baslik: "Tesisat ve yalıtım", metin: "Hatları yeniliyor, su yalıtımını uygulayıp kaplamadan önce kontrol ediyoruz." },
      { baslik: "Kaplama ve montaj", metin: "Seramik ve montaj işlerini tamamlayıp her bağlantıyı su açarak test ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Banyonun metrekaresi ve duvar yüksekliği",
      "Tesisatın tamamen yenilenip yenilenmeyeceği",
      "Seramik ebadı ve sınıfı",
      "Gömme rezervuar, zemine gömme duş gibi tercihler",
      "Vitrifiye ve armatür markası",
    ],
    sss: [
      { soru: "Kırmadan banyo yenilemek mümkün mü?", cevap: "Bazı durumlarda mevcut seramiğin üzerine uygun ürünlerle kaplama yapılabilir. Ancak tesisat eskiyse ya da nem sorunu varsa sökerek yenilemek daha doğrudur." },
      { soru: "Su yalıtımı neden gerekli?", cevap: "Seramik ve derzler suyu tamamen tutmaz. Altındaki yalıtım katmanı, zamanla sızan suyun döşemeye ve alt kata geçmesini önler." },
    ],
    ilgili: ["mutfak-yenileme", "elektrik-tesisat", "su-yalitimi"],
    teyit: true,
  },
  {
    slug: "boya-badana",
    kategori: "ic-mekan",
    ad: "Boya Badana",
    ozet: "Duvar hazırlığına özen göstererek iç mekan boyası ve dekoratif boya uygulaması yapıyoruz.",
    giris:
      "Boyanın kalitesini büyük ölçüde boyadan önceki hazırlık belirler. Çatlakları, kabaran yerleri ve lekeleri giderip yüzeyi astarladıktan sonra boyaya geçiyoruz. Eşyalarınızı ve zemini korumaya alıyor, iş bitince alanı temiz bırakıyoruz.",
    kapsam: [
      "Eşya ve zemin koruma",
      "Çatlak, delik ve kabarıkların tamiri",
      "Gerekli yerlerde alçı ve zımpara",
      "Astar ve iki kat son kat boya",
      "Tavan, kapı, kasa ve radyatör boyası",
      "Dekoratif boya ve efekt uygulamaları",
    ],
    surec: [
      { baslik: "Renk ve ürün seçimi", metin: "Odanın ışığına ve kullanımına uygun renk ve boya türünü birlikte seçiyoruz." },
      { baslik: "Koruma", metin: "Mobilya, zemin, priz ve anahtarları korumaya alıyoruz." },
      { baslik: "Yüzey hazırlığı", metin: "Tamirat, zımpara ve astar ile yüzeyi boyaya hazırlıyoruz." },
      { baslik: "Boya ve temizlik", metin: "Son katları uygulayıp korumaları kaldırıyor, alanı temizliyoruz." },
    ],
    fiyatEtkenleri: [
      "Boyanacak duvar ve tavan alanı",
      "Duvarların mevcut durumu ve tamirat miktarı",
      "Renk değişimi (koyudan açığa geçiş daha fazla kat ister)",
      "Boyanın türü ve markası",
      "Evin boş ya da eşyalı olması",
    ],
    sss: [
      { soru: "Eşyalı evde boya yapıyor musunuz?", cevap: "Evet. Eşyaları odanın ortasında toplayıp örtüyoruz; oda oda ilerleyerek evin kullanılabilir kalmasına çalışıyoruz." },
      { soru: "Boya kokusu ne kadar sürer?", cevap: "Su bazlı iç cephe boyalarında koku genellikle kısa sürede azalır. Uygulama sırasında ve sonrasında odayı havalandırmanızı öneriyoruz." },
    ],
    ilgili: ["dekoratif-uygulamalar", "alci-asma-tavan", "anahtar-teslim-tadilat"],
    teyit: true,
  },
  {
    slug: "alci-asma-tavan",
    kategori: "ic-mekan",
    ad: "Alçı ve Asma Tavan",
    ozet: "Alçıpan bölme, asma tavan, kartonpiyer ve gizli ışık uygulamalarıyla mekânın biçimini ve ışığını düzenliyoruz.",
    giris:
      "Asma tavan ve alçıpan, mekânın havasını değiştirmenin en etkili yollarından biridir: kabloları gizler, aydınlatmaya yer açar, gerektiğinde odayı böler. Uygulamayı düz hatlı, çatlak yapmayacak şekilde ve aydınlatmayla birlikte planlıyoruz.",
    kapsam: [
      "Alçıpan asma tavan ve kademeli tavan",
      "Gizli ışık bandı ve spot yerleri",
      "Alçıpan bölme duvar ve niş uygulamaları",
      "Kartonpiyer ve köşe profilleri",
      "Duvar alçısı ve saten alçı",
      "Tavan ve duvar çatlaklarının onarımı",
    ],
    surec: [
      { baslik: "Ölçü ve tasarım", metin: "Tavan yüksekliğini ölçüyor, aydınlatma ve kademe planını birlikte belirliyoruz." },
      { baslik: "Karkas", metin: "Profil iskeleti terazisinde kuruyor, elektrik hatlarını bu aşamada yerleştiriyoruz." },
      { baslik: "Kaplama ve derz", metin: "Alçıpan levhaları kapatıp derzleri bantlıyor ve macunluyoruz." },
      { baslik: "Son kat", metin: "Zımpara ve astar sonrası boyaya hazır, düzgün bir yüzey teslim ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Uygulama alanı ve tavan yüksekliği",
      "Düz ya da kademeli tavan tercihi",
      "Gizli ışık bandı uzunluğu ve spot sayısı",
      "Islak hacimlerde neme dayanıklı levha ihtiyacı",
    ],
    sss: [
      { soru: "Asma tavan tavan yüksekliğini ne kadar düşürür?", cevap: "Düşüş; spotların gövde derinliğine ve tavandaki eğriliğe göre değişir. Keşifte ölçüp, oda yüksekliğinize uygun çözümü öneriyoruz." },
      { soru: "Alçıpan bölme duvar ses geçirir mi?", cevap: "İçine yalıtım malzemesi konup çift kat levha kullanıldığında ses geçişi belirgin şekilde azalır. İhtiyaca göre bu katmanları planlıyoruz." },
    ],
    ilgili: ["boya-badana", "elektrik-tesisat", "dekoratif-uygulamalar"],
    teyit: true,
  },
  {
    slug: "zemin-kaplama",
    kategori: "ic-mekan",
    ad: "Zemin Kaplama",
    ozet: "Parke, laminat, seramik ve epoksi zeminleri, alt zemini düzelterek uzun ömürlü şekilde uyguluyoruz.",
    giris:
      "Zeminde gıcırdama, kabarma ya da çatlak çoğunlukla kaplamanın değil, altındaki zeminin sorunudur. Bu yüzden önce şap ve terazi kontrolü yapıyor, gerekiyorsa düzeltiyoruz. Ardından alanın kullanımına uygun kaplamayı öneriyoruz.",
    kapsam: [
      "Eski kaplamanın sökümü",
      "Şap, tesviye ve terazi düzeltmesi",
      "Laminat ve lamine parke",
      "Masif parke",
      "Seramik ve granit seramik",
      "Epoksi zemin (ticari ve teknik alanlarda)",
      "Süpürgelik ve geçiş profilleri",
    ],
    surec: [
      { baslik: "Zemin kontrolü", metin: "Terazi, nem ve şap durumunu ölçüyoruz." },
      { baslik: "Kaplama seçimi", metin: "Odanın kullanımına, ısıtma sistemine ve bütçenize uygun kaplamayı birlikte seçiyoruz." },
      { baslik: "Hazırlık", metin: "Gerekli tesviye ve nem bariyeri işlerini yapıyoruz." },
      { baslik: "Uygulama", metin: "Kaplamayı döşeyip süpürgelik ve profillerle tamamlıyoruz." },
    ],
    fiyatEtkenleri: [
      "Uygulama alanı",
      "Kaplama türü ve kalitesi",
      "Alt zeminin düzeltme ihtiyacı",
      "Eski kaplamanın sökülmesi gerekip gerekmediği",
      "Kapı altı ve geçiş detayları",
    ],
    sss: [
      { soru: "Yerden ısıtmalı evde parke olur mu?", cevap: "Olur; ancak yerden ısıtmaya uygun olduğu belirtilen ürünler seçilmelidir. Uygulamadan önce bunu birlikte kontrol ediyoruz." },
      { soru: "Laminat mı, parke mi?", cevap: "Laminat çizilmeye karşı genellikle daha dayanıklı ve ekonomiktir; masif parke ise zımparalanıp yenilenebilir. Kullanımınıza göre öneriyoruz." },
    ],
    ilgili: ["anahtar-teslim-tadilat", "boya-badana", "kapi-pencere"],
    teyit: true,
  },
  {
    slug: "dekoratif-uygulamalar",
    kategori: "ic-mekan",
    ad: "Dekoratif Uygulamalar",
    ozet: "Duvar kâğıdı, TV ünitesi, lambiri ve duvar panelleriyle mekâna karakter katıyoruz.",
    giris:
      "Bazen komple tadilata gerek yoktur; doğru seçilmiş bir duvar ya da iyi tasarlanmış bir TV ünitesi bütün odanın havasını değiştirir. Dekoratif uygulamalarda ölçüye ve birleşim detaylarına özen gösteriyoruz.",
    kapsam: [
      "Duvar kâğıdı uygulaması (yüzey hazırlığı dahil)",
      "TV ünitesi ve niş tasarımı",
      "Ahşap ve MDF lambiri",
      "Çıta ve duvar paneli uygulamaları",
      "Dekoratif aydınlatma detayları",
    ],
    surec: [
      { baslik: "Fikir", metin: "Odanın fotoğrafları ve ölçüsü üzerinden birkaç seçenek konuşuyoruz." },
      { baslik: "Ölçü ve malzeme", metin: "Kesin ölçüyü alıp malzeme ve renk seçimini netleştiriyoruz." },
      { baslik: "Hazırlık", metin: "Duvarı düzeltiyor, varsa elektrik ve aydınlatma hatlarını hazırlıyoruz." },
      { baslik: "Uygulama", metin: "Uygulamayı tamamlayıp birleşim yerlerini temizleyerek teslim ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Uygulama alanı",
      "Seçilen malzeme (kâğıt türü, panel, ahşap)",
      "Duvarın hazırlık ihtiyacı",
      "Aydınlatma ve elektrik detayları",
    ],
    sss: [
      { soru: "Duvar kâğıdı nemli duvarda olur mu?", cevap: "Nem sorunu çözülmeden uygulanan kâğıt kabarır ve küflenir. Önce nemin kaynağını gidermek gerekir." },
      { soru: "TV ünitesi için kablolar gizlenebilir mi?", cevap: "Evet. Ünite ya da panel arkasında kablo kanalı planlayarak görünür kablo bırakmamaya çalışıyoruz." },
    ],
    ilgili: ["boya-badana", "alci-asma-tavan", "ic-mekan-tasarimi"],
    teyit: true,
  },
  {
    slug: "kapi-pencere",
    kategori: "ic-mekan",
    ad: "Kapı ve Pencere",
    ozet: "İç kapı değişimi ile PVC ve alüminyum doğramada ölçü, montaj ve ince işçiliği birlikte üstleniyoruz.",
    giris:
      "Kapı ve pencerede sorun çoğunlukla üründen değil montajdan çıkar: kapanmayan kanat, hava alan köşe, çatlayan sıva. Ölçüden montaja ve montaj sonrası sıva-boya rötuşuna kadar işi bütün olarak yapıyoruz.",
    kapsam: [
      "İç kapı ve kasa değişimi",
      "PVC ve alüminyum pencere-kapı doğrama",
      "Eski doğramanın sökümü",
      "Montaj boşluklarının yalıtımı",
      "Denizlik, pervaz ve sıva-boya rötuşu",
    ],
    surec: [
      { baslik: "Ölçü", metin: "Her açıklığı ayrı ayrı ölçüp not alıyoruz." },
      { baslik: "Ürün seçimi", metin: "Profil, cam ve kapı türünü kullanım yerine göre öneriyoruz." },
      { baslik: "Söküm ve montaj", metin: "Eskiyi söküp yenisini terazisinde monte ediyor, boşlukları yalıtıyoruz." },
      { baslik: "Rötuş", metin: "Pervaz, sıva ve boya rötuşlarını yapıp ayarları kontrol ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Kapı ve pencere adedi ile ölçüleri",
      "Profil ve cam türü",
      "Kapı malzemesi ve kaplaması",
      "Söküm sonrası duvar onarım ihtiyacı",
    ],
    sss: [
      { soru: "Pencere değişimi evde ne kadar kir yapar?", cevap: "Söküm sırasında toz kaçınılmazdır; çevreyi örtüyor ve iş bitince temizliyoruz. Bir pencerenin değişimi genellikle aynı gün tamamlanır." },
    ],
    ilgili: ["anahtar-teslim-tadilat", "zemin-kaplama", "dis-cephe-mantolama"],
    teyit: false,
  },
  {
    slug: "elektrik-tesisat",
    kategori: "ic-mekan",
    ad: "Elektrik ve Tesisat",
    ozet: "Elektrik, aydınlatma ve sıhhi tesisatı tadilatın en başında, güvenli ve ileride sorun çıkarmayacak şekilde kuruyoruz.",
    giris:
      "Tesisat, duvarların içinde kaldığı için en zor düzeltilen iştir. Tadilat sırasında eski kabloları, yetersiz prizleri ve yıpranmış boruları yenilemek, ileride kırılan seramikten ve sızıntıdan çok daha ucuzdur. Bu işi kaplama yapılmadan önce, test ederek tamamlıyoruz.",
    kapsam: [
      "Elektrik hattı yenileme, priz ve anahtar yerlerinin düzenlenmesi",
      "Sigorta panosu düzenlemesi",
      "Aydınlatma planı ve armatür montajı",
      "Temiz su ve gider hatlarının yenilenmesi",
      "Kombi, radyatör ve petek bağlantılarının taşınması",
      "Basınç ve sızdırmazlık testleri",
    ],
    surec: [
      { baslik: "Tespit", metin: "Mevcut hatların durumunu ve ihtiyaçlarınızı oda oda çıkarıyoruz." },
      { baslik: "Plan", metin: "Priz, aydınlatma ve tesisat noktalarını yeni yerleşime göre işaretliyoruz." },
      { baslik: "Uygulama", metin: "Hatları çekip bağlantıları yapıyoruz." },
      { baslik: "Test", metin: "Kaplamadan önce elektrik ve su hatlarını test ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Hattın tamamen mi kısmen mi yenileneceği",
      "Priz, anahtar ve aydınlatma noktası sayısı",
      "Boru malzemesi ve hat uzunluğu",
      "Kırım ve sonrasında onarım gerekecek duvar miktarı",
    ],
    sss: [
      { soru: "Elektrik tesisatı ne zaman yenilenmeli?", cevap: "Sık atan sigorta, ısınan priz, topraksız hatlar ya da çok eski kablolar yenileme ihtiyacına işaret eder. Komple tadilat, bunu yapmak için en uygun zamandır." },
      { soru: "Doğalgaz tesisatı yapıyor musunuz?", cevap: "Doğalgaz tesisatı yetkili firmalar tarafından yapılmalıdır. Tadilat takviminde bu işi yetkili firmayla koordine ediyoruz." },
    ],
    ilgili: ["banyo-yenileme", "mutfak-yenileme", "alci-asma-tavan"],
    teyit: false,
  },

  // ───────────── Dış cephe ve çatı ─────────────
  {
    slug: "dis-cephe-mantolama",
    kategori: "dis-cephe",
    ad: "Dış Cephe Mantolama",
    ozet: "Binanın dış duvarlarını ısı yalıtım levhalarıyla kaplayarak ısı kaybını ve duvar içi yoğuşmayı azaltıyoruz.",
    giris:
      "Mantolama, binayı dışarıdan bir mont gibi saran yalıtım sistemidir. Doğru uygulandığında kışın ısı kaybını, yazın aşırı ısınmayı ve duvarlarda yoğuşmaya bağlı küflenmeyi azaltır. Sistemin her katmanını, özellikle pencere kenarı ve köşe detaylarını özenle uyguluyoruz.",
    kapsam: [
      "İskele kurulumu ve cephe hazırlığı",
      "Yalıtım levhalarının yapıştırılması ve dübellenmesi",
      "Fileli sıva katmanları",
      "Köşe, pencere ve denizlik detayları",
      "Dekoratif son kat sıva ve boya",
    ],
    surec: [
      { baslik: "Keşif ve ölçü", metin: "Cephe alanını ve mevcut sıvanın durumunu inceliyoruz." },
      { baslik: "Sistem seçimi", metin: "Levha türü ve kalınlığını binaya ve bütçeye göre öneriyoruz." },
      { baslik: "Uygulama", metin: "Levha, dübel, file ve sıva katmanlarını sırasıyla uyguluyoruz." },
      { baslik: "Son kat", metin: "Dekoratif sıva ve boyayla cepheyi tamamlayıp iskeleyi söküyoruz." },
    ],
    fiyatEtkenleri: [
      "Cephe alanı ve bina yüksekliği",
      "Yalıtım levhasının türü ve kalınlığı",
      "Mevcut sıvanın onarım ihtiyacı",
      "İskele kurulum koşulları",
      "Son kat malzeme ve renk seçimi",
    ],
    sss: [
      { soru: "Mantolama için kat maliklerinin onayı gerekir mi?", cevap: "Dış cephe ortak alan sayılır; apartmanlarda kat malikleri kurulu kararı gerekir. Karar sürecinde ihtiyaç duyulan teklifi hazırlıyoruz." },
      { soru: "Mantolama hangi mevsimde yapılmalı?", cevap: "Yapıştırıcı ve sıvaların düzgün kuruması için yağışsız ve aşırı soğuk olmayan dönemler tercih edilir." },
    ],
    ilgili: ["dis-cephe-boya-kaplama", "cati-tadilati", "su-yalitimi"],
    teyit: true,
  },
  {
    slug: "dis-cephe-boya-kaplama",
    kategori: "dis-cephe",
    ad: "Dış Cephe Boya ve Kaplama",
    ozet: "Dış cephe boyası ile kompozit, taş ve siding kaplamalarla binanın dış görünüşünü yeniliyor ve koruyoruz.",
    giris:
      "Dış cephe yağmur, güneş ve donla her gün yıpranır. Cephe boyası ve kaplama binanın görünüşünü yenilediği kadar duvarı da korur. Uygulamadan önce çatlakları ve dökülen sıvayı onarıyor, cepheye uygun ürünü seçiyoruz.",
    kapsam: [
      "Cephe yıkama ve dökülen sıvanın onarımı",
      "Çatlak tamiri ve astar",
      "Dış cephe boyası",
      "Kompozit panel, taş ve siding kaplama",
      "Söve, denizlik ve detay uygulamaları",
    ],
    surec: [
      { baslik: "Cephe incelemesi", metin: "Çatlak, kabarma ve nem izlerini tespit ediyoruz." },
      { baslik: "Ürün ve renk", metin: "Cepheye ve bütçeye uygun boya ya da kaplama seçeneklerini sunuyoruz." },
      { baslik: "Onarım", metin: "Yüzeyi temizleyip onarıyor, astarlıyoruz." },
      { baslik: "Uygulama", metin: "Boya ya da kaplamayı uygulayıp detayları tamamlıyoruz." },
    ],
    fiyatEtkenleri: [
      "Cephe alanı ve bina yüksekliği",
      "Boya ya da kaplama türü",
      "Onarım miktarı",
      "İskele ihtiyacı",
    ],
    sss: [
      { soru: "Dış cephe boyası kaç yılda bir yenilenmeli?", cevap: "Süre; boyanın türüne, cephenin aldığı güneş ve yağmura bağlıdır. Renk solması, tozuma ve çatlaklar yenileme zamanının işaretidir." },
      { soru: "Mantolamasız cepheye kaplama yapılır mı?", cevap: "Evet; ancak ısı yalıtımı da düşünülüyorsa iki işi birlikte planlamak iskele ve işçilikten tasarruf sağlar." },
    ],
    ilgili: ["dis-cephe-mantolama", "bina-ortak-alan", "balkon-teras"],
    teyit: false,
  },
  {
    slug: "cati-tadilati",
    kategori: "dis-cephe",
    ad: "Çatı Tadilatı",
    ozet: "Kiremit, oluk ve çatı su yalıtımını onarıyor ya da yeniliyor, binayı yağmur ve kar suyuna karşı koruyoruz.",
    giris:
      "Çatıdaki küçük bir kırık kiremit ya da tıkalı oluk, zamanla en üst kattaki tavanda leke ve küf olarak geri döner. Çatıyı yerinde inceleyip sorunun kaynağını buluyor; gerekirse yalnız onarım, gerekirse komple yenileme öneriyoruz.",
    kapsam: [
      "Kırık ve kaymış kiremitlerin değişimi",
      "Çatı su yalıtım örtüsü",
      "Oluk ve iniş borularının yenilenmesi",
      "Baca ve mahya detayları",
      "Çatı arası ısı yalıtımı",
    ],
    surec: [
      { baslik: "İnceleme", metin: "Çatıya çıkıp akıntının kaynağını ve yıpranmış kısımları tespit ediyoruz." },
      { baslik: "Öneri", metin: "Onarım mı yenileme mi gerektiğini gerekçesiyle anlatıyoruz." },
      { baslik: "Uygulama", metin: "Güvenlik önlemlerini alarak işi yapıyoruz." },
      { baslik: "Kontrol", metin: "Oluk ve iniş akışını kontrol edip alanı temizliyoruz." },
    ],
    fiyatEtkenleri: [
      "Çatı alanı ve eğimi",
      "Onarım ya da komple yenileme",
      "Ahşap konstrüksiyonun durumu",
      "Kiremit ve yalıtım malzemesi",
      "Erişim ve güvenlik koşulları",
    ],
    sss: [
      { soru: "Çatı akıtıyor, bütün çatıyı yenilemek mi gerekir?", cevap: "Her zaman değil. Akıntı çoğu zaman belirli bir noktadan kaynaklanır. Önce kaynağı bulup onarımın yeterli olup olmadığını değerlendiriyoruz." },
    ],
    ilgili: ["su-yalitimi", "dis-cephe-mantolama", "bina-ortak-alan"],
    teyit: true,
  },
  {
    slug: "su-yalitimi",
    kategori: "dis-cephe",
    ad: "Su Yalıtımı",
    ozet: "Balkon, teras ve bodrumda suyun yapıya girmesini önleyen yalıtım sistemleri uyguluyoruz.",
    giris:
      "Su, yapının en sinsi düşmanıdır: önce boyayı kabartır, sonra sıvayı döker, en sonunda betona ve donatıya ulaşır. Sorunun nereden geldiğini bulmadan yapılan yalıtım kısa sürede tekrar eder. Bu yüzden önce kaynağı tespit ediyor, ardından alana uygun sistemi uyguluyoruz.",
    kapsam: [
      "Balkon ve teras su yalıtımı",
      "Bodrum ve temel perde duvarı yalıtımı",
      "Islak hacim yalıtımı",
      "Sürme esaslı ve membran sistemler",
      "Yalıtım sonrası kaplamanın yenilenmesi",
    ],
    surec: [
      { baslik: "Kaynak tespiti", metin: "Nemin ve sızıntının nereden geldiğini yerinde inceliyoruz." },
      { baslik: "Sistem önerisi", metin: "Alana uygun yalıtım sistemini nedeniyle birlikte öneriyoruz." },
      { baslik: "Uygulama", metin: "Yüzeyi hazırlayıp yalıtımı katmanlar halinde uyguluyoruz." },
      { baslik: "Test", metin: "Mümkün olan yerlerde su testi yaptıktan sonra kaplamaya geçiyoruz." },
    ],
    fiyatEtkenleri: [
      "Yalıtılacak alan",
      "Mevcut kaplamanın sökülmesi gerekip gerekmediği",
      "Yalıtım sisteminin türü",
      "Nemin şiddeti ve kaynağı",
    ],
    sss: [
      { soru: "Seramiği sökmeden balkon yalıtımı yapılabilir mi?", cevap: "Bazı şeffaf ve sürme ürünler seramik üzerine uygulanabilir. Ancak su derin katmanlara ulaşmışsa sökerek yalıtmak daha kalıcıdır." },
    ],
    ilgili: ["balkon-teras", "cati-tadilati", "banyo-yenileme"],
    teyit: false,
  },
  {
    slug: "balkon-teras",
    kategori: "dis-cephe",
    ad: "Balkon ve Teras",
    ozet: "Balkon ve terası yalıtımı, zemini, korkuluğu ve aydınlatmasıyla kullanılabilir bir yaşam alanına dönüştürüyoruz.",
    giris:
      "Balkon ve teras, evin en çok hava şartına maruz kalan bölümüdür. Yenilemeyi yalnızca yeni seramik olarak değil, suyun doğru yöne akması ve yapıya sızmaması için eğim ve yalıtımla birlikte ele alıyoruz.",
    kapsam: [
      "Eski kaplamanın sökümü ve eğim düzeltmesi",
      "Su yalıtımı",
      "Dış mekâna uygun zemin kaplama",
      "Korkuluk ve parapet onarımı",
      "Aydınlatma ve priz",
    ],
    surec: [
      { baslik: "Keşif", metin: "Eğimi, gider noktasını ve yalıtım durumunu kontrol ediyoruz." },
      { baslik: "Planlama", metin: "Zemin ve detay seçimlerini birlikte yapıyoruz." },
      { baslik: "Altyapı", metin: "Eğim ve yalıtım işlerini tamamlıyoruz." },
      { baslik: "Kaplama", metin: "Zemin ve detayları uygulayıp teslim ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Balkon ya da teras alanı",
      "Yalıtım ve eğim düzeltme ihtiyacı",
      "Kaplama malzemesi",
      "Korkuluk ve elektrik işleri",
    ],
    sss: [
      { soru: "Balkonu kapatmak için izin gerekir mi?", cevap: "Balkon kapatma, binanın dış görünüşünü değiştirdiği için yönetim ve kat malikleri onayı ile belediye mevzuatına tabidir. Uygulamadan önce bu konuyu kontrol etmenizi öneriyoruz." },
    ],
    ilgili: ["su-yalitimi", "zemin-kaplama", "dis-cephe-boya-kaplama"],
    teyit: false,
  },

  // ───────────── Ticari alanlar ─────────────
  {
    slug: "ofis-tadilati",
    kategori: "ticari",
    ad: "Ofis Tadilatı",
    ozet: "Çalışma düzenini aksatmadan ofisinizi bölme, zemin, aydınlatma ve kablolama ile yeniden düzenliyoruz.",
    giris:
      "Ofiste tadilat, işin durması demek olmamalı. Çalışmayı mesai dışına ya da bölüm bölüm ilerleyecek şekilde planlıyor, gürültülü işleri önceden haber veriyoruz. Ortaya çıkan alan hem çalışanlar hem de ziyaretçiler için daha düzenli olur.",
    kapsam: [
      "Alçıpan ve cam bölme sistemleri",
      "Asma tavan ve ofis aydınlatması",
      "Zemin kaplama",
      "Data, priz ve elektrik altyapısı",
      "Boya ve kurumsal renk uygulamaları",
      "Mutfak ve ıslak hacim yenileme",
    ],
    surec: [
      { baslik: "İhtiyaç analizi", metin: "Çalışan sayısını, toplantı ve depolama ihtiyaçlarını konuşuyoruz." },
      { baslik: "Yerleşim ve takvim", metin: "Yerleşimi ve işi aksatmayacak çalışma takvimini planlıyoruz." },
      { baslik: "Uygulama", metin: "Bölüm bölüm ya da mesai dışında çalışıyoruz." },
      { baslik: "Teslim", metin: "Alanı temizleyip kullanıma hazır teslim ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Ofisin metrekaresi",
      "Bölme sistemi türü",
      "Elektrik ve data altyapısı ihtiyacı",
      "Mesai dışı çalışma gerekliliği",
    ],
    sss: [
      { soru: "Hafta sonu ya da akşam çalışabiliyor musunuz?", cevap: "Evet. İş akışınızı aksatmamak için çalışma saatlerini birlikte belirliyoruz; bina yönetiminin kurallarını da dikkate alıyoruz." },
    ],
    ilgili: ["magaza-eczane-tadilati", "alci-asma-tavan", "zemin-kaplama"],
    teyit: true,
  },
  {
    slug: "magaza-eczane-tadilati",
    kategori: "ticari",
    ad: "Mağaza ve Eczane Tadilatı",
    ozet: "Dükkân, eczane, kafe ve klinikleri müşteri akışına ve sektör ihtiyaçlarına uygun şekilde yeniliyoruz.",
    giris:
      "Ticari bir alanda her kapalı gün kayıp demektir. Tadilatı kısa ve öngörülebilir bir takvimle planlıyor, gerektiğinde açılış tarihine göre geriye doğru çalışıyoruz. Raf, tezgâh ve aydınlatmayı ürünlerin ve müşterinin rahat görüneceği şekilde düzenliyoruz.",
    kapsam: [
      "Vitrin ve giriş düzenlemesi",
      "Raf, tezgâh ve teşhir alanları",
      "Ürün ve vitrin aydınlatması",
      "Zemin, tavan ve duvar yenileme",
      "Elektrik, data ve kamera altyapısı",
      "Kafe ve kliniklerde ıslak hacim düzenlemesi",
    ],
    surec: [
      { baslik: "Keşif", metin: "Müşteri akışını, depolama ve kasa alanını yerinde inceliyoruz." },
      { baslik: "Plan", metin: "Yerleşim ve açılış tarihine göre iş takvimi çıkarıyoruz." },
      { baslik: "Uygulama", metin: "İşleri takvime göre, gerekiyorsa vardiyalı yürütüyoruz." },
      { baslik: "Açılışa hazırlık", metin: "Son temizlik ve kontrolleri yapıp alanı açılışa hazır teslim ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Alanın metrekaresi",
      "Özel üretim raf ve tezgâh ihtiyacı",
      "Aydınlatma ve elektrik altyapısı",
      "İş takviminin sıkılığı",
    ],
    sss: [
      { soru: "Dükkân açıkken çalışabilir misiniz?", cevap: "Bazı işler bölüm bölüm ya da kapanış sonrasında yapılabilir. Tozlu ve gürültülü işleri bu durumu dikkate alarak planlıyoruz." },
    ],
    ilgili: ["ofis-tadilati", "dekoratif-uygulamalar", "elektrik-tesisat"],
    teyit: true,
  },
  {
    slug: "fabrika-depo-tadilati",
    kategori: "ticari",
    ad: "Fabrika ve Depo Tadilatı",
    ozet: "Üretim ve depolama alanlarında zemin, bölme, boya ve sosyal alan yenilemesi yapıyoruz.",
    giris:
      "Fabrika ve depolarda tadilatın önceliği dayanıklılık ve iş güvenliğidir. Forklift trafiğine dayanacak zeminler, kolay temizlenen yüzeyler ve düzenli sosyal alanlar kuruyoruz. Çalışmayı üretimi en az etkileyecek şekilde planlıyoruz.",
    kapsam: [
      "Epoksi ve endüstriyel zemin uygulamaları",
      "Panel ve alçıpan bölme, idari ofis alanları",
      "Duvar ve tavan boyası",
      "Soyunma odası, WC ve yemekhane yenileme",
      "Aydınlatma ve elektrik düzenlemesi",
    ],
    surec: [
      { baslik: "Keşif", metin: "Alanın kullanımını, yük ve trafik durumunu inceliyoruz." },
      { baslik: "Planlama", metin: "Üretimi aksatmayacak bir iş sırası ve takvim çıkarıyoruz." },
      { baslik: "Uygulama", metin: "İşi alan alan, güvenlik önlemleriyle yürütüyoruz." },
      { baslik: "Teslim", metin: "Alanı temizleyip kullanıma açıyoruz." },
    ],
    fiyatEtkenleri: [
      "Alanın büyüklüğü",
      "Zemin sisteminin türü ve kalınlığı",
      "Mevcut zeminin durumu",
      "Çalışma saatleri ve erişim koşulları",
    ],
    sss: [
      { soru: "Epoksi zemin ne kadar sürede kullanılabilir?", cevap: "Kürlenme süresi ürüne ve ortam sıcaklığına göre değişir. Takvimi bu süreyi hesaba katarak planlıyoruz." },
    ],
    ilgili: ["zemin-kaplama", "ofis-tadilati", "elektrik-tesisat"],
    teyit: true,
  },
  {
    slug: "bina-ortak-alan",
    kategori: "ticari",
    ad: "Bina Ortak Alanları",
    ozet: "Apartman girişi, merdiven holü ve site ortak alanlarını sakinleri en az rahatsız edecek şekilde yeniliyoruz.",
    giris:
      "Bina girişi ve merdivenler, apartmanın ilk izlenimidir ve her gün herkes tarafından kullanılır. Yenilemeyi sakinlerin geçişini kapatmadan, gürültülü işleri uygun saatlere alarak yürütüyoruz. Yönetimle birlikte çalışıp karar sürecine uygun teklif hazırlıyoruz.",
    kapsam: [
      "Giriş holü ve merdiven boyası",
      "Merdiven ve sahanlık kaplaması",
      "Giriş kapısı ve posta kutusu alanı",
      "Ortak alan aydınlatması",
      "Otopark, sığınak ve depo alanlarında boya ve zemin",
    ],
    surec: [
      { baslik: "Keşif", metin: "Yönetimle birlikte ortak alanları geziyoruz." },
      { baslik: "Teklif", metin: "Kat malikleri toplantısında sunulabilecek açık bir teklif hazırlıyoruz." },
      { baslik: "Uygulama", metin: "Geçişi kapatmadan, kat kat ilerliyoruz." },
      { baslik: "Teslim", metin: "Alanları temizleyip yönetimle birlikte kontrol ediyoruz." },
    ],
    fiyatEtkenleri: [
      "Kat sayısı ve ortak alan büyüklüğü",
      "Kaplama ve boya seçimi",
      "Aydınlatma ve elektrik işleri",
      "Çalışma saati kısıtları",
    ],
    sss: [
      { soru: "Teklifi kat malikleri toplantısı için hazırlar mısınız?", cevap: "Evet. Kalemleri ayrı ayrı gösteren, karar vermeyi kolaylaştıran bir teklif hazırlıyoruz." },
    ],
    ilgili: ["dis-cephe-boya-kaplama", "boya-badana", "zemin-kaplama"],
    teyit: false,
  },
];

export const hizmetBul = (slug: string) => hizmetler.find((h) => h.slug === slug);
export const kategoriHizmetleri = (id: KategoriId) => hizmetler.filter((h) => h.kategori === id);

// Kendi kendini sınar: ilgili slug'lar gerçek hizmetlere bağlı, slug'lar tekil (derlemede hata verir).
{
  const sluglar = new Set(hizmetler.map((h) => h.slug));
  if (sluglar.size !== hizmetler.length || hizmetler.length !== 19) throw new Error("hizmetler: slug tekil değil ya da sayı 19 değil");
  for (const h of hizmetler)
    for (const i of h.ilgili) if (!sluglar.has(i)) throw new Error(`hizmetler: ${h.slug} → bilinmeyen ilgili ${i}`);
}

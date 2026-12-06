<?php
// Örnek ayar dosyası. Hostinge koymadan önce `ayar.php` adıyla kopyalayıp doldurun.
// ayar.php gizlidir: sohbete, koda veya git'e girmez.
return [
    // Talep e-postasının gideceği adres(ler).
    'alici' => 'kuralpandekorasyon@gmail.com',

    // 'smtp' (önerilen), 'mail' (PHP mail(); hosting destekliyorsa) veya 'dosya' (yerel test: veri/postalar/ içine yazar).
    'gonderim' => 'smtp',

    'smtp' => [
        'sunucu'  => 'mail.alanadi.com',
        'port'    => 465,           // 465 = SSL, 587 = STARTTLS
        'guvenlik' => 'ssl',        // 'ssl' veya 'tls'
        'kullanici' => 'form@alanadi.com',
        'sifre'   => 'BURAYA_SIFRE',
        'gonderen' => 'form@alanadi.com',   // çoğu hosting kullanıcı adresiyle aynı olmasını ister
        'gonderen_ad' => 'Kuralpan Dekorasyon Web Formu',
    ],

    // IP başına hız sınırı: `pencere` saniyede en çok `limit` başarılı gönderim.
    'hiz_limit' => 5,
    'hiz_pencere' => 3600,

    // Hız sınırı ve test postaları buraya yazılır. Web'den erişim veri/.htaccess ile kapalı.
    'veri_klasoru' => __DIR__ . '/veri',
];

<?php
// İletişim formu arka ucu (M4). Sözleşme: POST JSON
//   {ad, telefon, mesaj, kvkk, ilce?, email?, konu?, website(honeypot)} → {ok: bool, hata?: string, alan?: string}
// Hata ayrıntısı (SMTP vb.) kullanıcıya gösterilmez; yalnız sunucu error_log'una yazılır.
declare(strict_types=1);
date_default_timezone_set('Europe/Istanbul');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function cevap(int $kod, array $govde): void
{
    http_response_code($kod);
    echo json_encode($govde, JSON_UNESCAPED_UNICODE);
    exit;
}

function hata(string $mesaj, ?string $alan = null, int $kod = 400): void
{
    cevap($kod, $alan ? ['ok' => false, 'hata' => $mesaj, 'alan' => $alan] : ['ok' => false, 'hata' => $mesaj]);
}

const GENEL_HATA = 'Mesajınız şu an gönderilemedi. Lütfen telefon veya WhatsApp ile ulaşın.';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    hata('Geçersiz istek.', null, 405);
}

$ayarDosyasi = __DIR__ . '/ayar.php';
if (!is_file($ayarDosyasi)) {
    error_log('iletisim.php: ayar.php yok');
    hata(GENEL_HATA, null, 500);
}
$ayar = require $ayarDosyasi;

// JSON gövde; form-encoded gönderim de kabul edilir.
$ham = file_get_contents('php://input', false, null, 0, 20000);
$veri = json_decode((string)$ham, true);
if (!is_array($veri)) {
    $veri = $_POST;
}

function alan(array $v, string $ad, int $max): string
{
    $s = isset($v[$ad]) && is_scalar($v[$ad]) ? trim((string)$v[$ad]) : '';
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    return mb_substr($s, 0, $max);
}

// Honeypot doluysa bot: başarı gibi davran, hiçbir şey gönderme.
if (alan($veri, 'website', 200) !== '') {
    cevap(200, ['ok' => true]);
}

$ad = alan($veri, 'ad', 80);
$telefon = alan($veri, 'telefon', 30);
$ilce = alan($veri, 'ilce', 60);
$email = alan($veri, 'email', 120);
$konu = alan($veri, 'konu', 120);
$mesaj = alan($veri, 'mesaj', 3000);
$kvkk = $veri['kvkk'] ?? false;

if (mb_strlen($ad) < 2) hata('Lütfen adınızı yazın.', 'ad');
$rakam = preg_replace('/\D/', '', $telefon) ?? '';
if (strlen($rakam) < 10 || strlen($rakam) > 13 || preg_match('/[^\d\s()+\-.]/', $telefon)) {
    hata('Lütfen geçerli bir telefon numarası yazın.', 'telefon');
}
if ($email !== '' && (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email))) {
    hata('E-posta adresi geçerli görünmüyor.', 'email');
}
if (mb_strlen($mesaj) < 10) hata('Lütfen yaptırmak istediğiniz işi kısaca anlatın.', 'mesaj');
if (!in_array($kvkk, [true, 1, '1', 'true', 'on'], true)) hata('Lütfen KVKK aydınlatma metnini onaylayın.', 'kvkk');

// Hız sınırı: IP'nin özeti başına zaman damgası listesi (dosya + kilit).
$klasor = $ayar['veri_klasoru'] ?? (__DIR__ . '/veri');
if (!is_dir($klasor) && !@mkdir($klasor, 0750, true)) {
    error_log('iletisim.php: veri klasörü oluşturulamadı');
    hata(GENEL_HATA, null, 500);
}
$ip = $_SERVER['REMOTE_ADDR'] ?? 'bilinmiyor';
$limitDosya = $klasor . '/hiz_' . hash('sha256', $ip . '|kuralpan') . '.json';
$limit = (int)($ayar['hiz_limit'] ?? 5);
$pencere = (int)($ayar['hiz_pencere'] ?? 3600);
$fp = fopen($limitDosya, 'c+');
if (!$fp || !flock($fp, LOCK_EX)) {
    error_log('iletisim.php: hız sınırı dosyası açılamadı');
    hata(GENEL_HATA, null, 500);
}
$simdi = time();
$kayit = json_decode((string)stream_get_contents($fp), true);
$kayit = array_values(array_filter(is_array($kayit) ? $kayit : [], fn($t) => is_int($t) && $t > $simdi - $pencere));
if (count($kayit) >= $limit) {
    flock($fp, LOCK_UN);
    fclose($fp);
    hata('Kısa sürede çok fazla mesaj gönderildi. Lütfen daha sonra deneyin veya bizi arayın.', null, 429);
}

// E-posta
$konuSatiri = 'Web formu: ' . $ad . ($ilce !== '' ? " ($ilce)" : '');
$govde = "Yeni teklif / keşif talebi\n\n"
    . "Ad: $ad\nTelefon: $telefon\n"
    . ($ilce !== '' ? "İlçe: $ilce\n" : '')
    . ($email !== '' ? "E-posta: $email\n" : '')
    . ($konu !== '' ? "Konu: $konu\n" : '')
    . "\nMesaj:\n$mesaj\n\n"
    . '— ' . date('d.m.Y H:i') . ', KVKK onayı verildi.';

try {
    posta_gonder($ayar, $konuSatiri, $govde, $email !== '' ? $email : null);
} catch (Throwable $e) {
    flock($fp, LOCK_UN);
    fclose($fp);
    error_log('iletisim.php gönderim hatası: ' . $e->getMessage());
    hata(GENEL_HATA, null, 502);
}

$kayit[] = $simdi;
ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($kayit));
flock($fp, LOCK_UN);
fclose($fp);
cevap(200, ['ok' => true]);

// ---------------------------------------------------------------------------

function baslik_kodla(string $s): string
{
    return '=?UTF-8?B?' . base64_encode($s) . '?=';
}

function posta_gonder(array $ayar, string $konu, string $govde, ?string $yanitAdresi): void
{
    $alici = $ayar['alici'];
    $yol = $ayar['gonderim'] ?? 'smtp';
    $s = $ayar['smtp'] ?? [];
    $gonderen = $s['gonderen'] ?? $alici;
    $gonderenAd = $s['gonderen_ad'] ?? 'Web Formu';

    $basliklar = [
        'Date: ' . date('r'),
        'From: ' . baslik_kodla($gonderenAd) . " <$gonderen>",
        "To: <$alici>",
        'Subject: ' . baslik_kodla($konu),
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . (explode('@', $gonderen)[1] ?? 'localhost') . '>',
    ];
    if ($yanitAdresi) $basliklar[] = "Reply-To: <$yanitAdresi>";
    $kodluGovde = chunk_split(base64_encode($govde), 76, "\r\n");

    if ($yol === 'dosya') {
        $klasor = ($ayar['veri_klasoru'] ?? __DIR__ . '/veri') . '/postalar';
        if (!is_dir($klasor)) mkdir($klasor, 0750, true);
        $ok = file_put_contents($klasor . '/' . date('Ymd_His') . '_' . bin2hex(random_bytes(3)) . '.eml',
            implode("\r\n", $basliklar) . "\r\n\r\n" . $kodluGovde);
        if ($ok === false) throw new RuntimeException('dosyaya yazılamadı');
        return;
    }
    if ($yol === 'mail') {
        // mail() To ve Subject'i kendisi ekler.
        $ek = array_filter($basliklar, fn($b) => !preg_match('/^(To|Subject):/', $b));
        if (!mail($alici, baslik_kodla($konu), $kodluGovde, implode("\r\n", $ek), '-f' . $gonderen)) {
            throw new RuntimeException('mail() başarısız');
        }
        return;
    }
    smtp_gonder($s, $gonderen, $alici, implode("\r\n", $basliklar) . "\r\n\r\n" . $kodluGovde);
}

// Tek dosyalık SMTP istemcisi: SSL (465) veya STARTTLS (587), AUTH LOGIN.
function smtp_gonder(array $s, string $gonderen, string $alici, string $veri): void
{
    $guvenlik = $s['guvenlik'] ?? 'ssl';
    // 'yok' yalnız yerel test içindir (şifresiz bağlantı).
    $adres = ($guvenlik === 'ssl' ? 'ssl://' : 'tcp://') . $s['sunucu'] . ':' . (int)$s['port'];
    $baglam = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $c = @stream_socket_client($adres, $no, $msg, 15, STREAM_CLIENT_CONNECT, $baglam);
    if (!$c) throw new RuntimeException("bağlantı: $msg");
    stream_set_timeout($c, 15);

    $oku = function (int $beklenen) use ($c): void {
        $satir = '';
        while (($l = fgets($c, 1024)) !== false) {
            $satir = $l;
            if (strlen($l) < 4 || $l[3] !== '-') break;
        }
        if ((int)substr($satir, 0, 3) !== $beklenen) throw new RuntimeException('SMTP: ' . trim($satir));
    };
    $yaz = function (string $komut, int $beklenen) use ($c, $oku): void {
        fwrite($c, $komut . "\r\n");
        $oku($beklenen);
    };

    try {
        $oku(220);
        $ev = gethostname() ?: 'localhost';
        $yaz("EHLO $ev", 250);
        if ($guvenlik === 'tls') {
            $yaz('STARTTLS', 220);
            if (!stream_socket_enable_crypto($c, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT)) {
                throw new RuntimeException('STARTTLS başarısız');
            }
            $yaz("EHLO $ev", 250);
        }
        $yaz('AUTH LOGIN', 334);
        $yaz(base64_encode($s['kullanici']), 334);
        $yaz(base64_encode($s['sifre']), 235);
        $yaz("MAIL FROM:<$gonderen>", 250);
        $yaz("RCPT TO:<$alici>", 250);
        $yaz('DATA', 354);
        // Nokta ile başlayan satırlar ikilenir (RFC 5321 4.5.2).
        $yaz(preg_replace('/^\./m', '..', $veri) . "\r\n.", 250);
        $yaz('QUIT', 221);
    } finally {
        fclose($c);
    }
}

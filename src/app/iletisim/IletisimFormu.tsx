"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { firma } from "@/content/firma";

// Sözleşme: moduller/MODULLER.md + moduller/M4-form-seo/DURUM.md (POST JSON → {ok, hata, alan}).
const API = "/api/iletisim.php";

type Durum = { tur: "bos" } | { tur: "gonderiliyor" } | { tur: "basari" } | { tur: "hata"; mesaj: string; alan?: string };

const girdi =
  "mt-1.5 block w-full rounded-xl border border-tas-300 bg-white px-4 py-3 text-gece-900 placeholder:text-tas-500 focus:border-marka-600 focus:ring-2 focus:ring-marka-600/20 focus:outline-none aria-[invalid=true]:border-red-600";

export function IletisimFormu() {
  const [durum, setDurum] = useState<Durum>({ tur: "bos" });

  async function gonder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const veri = {
      ad: String(f.get("ad") ?? "").trim(),
      telefon: String(f.get("telefon") ?? "").trim(),
      ilce: String(f.get("ilce") ?? ""),
      email: String(f.get("email") ?? "").trim(),
      konu: String(f.get("konu") ?? ""),
      mesaj: String(f.get("mesaj") ?? "").trim(),
      kvkk: f.get("kvkk") === "on",
      website: String(f.get("website") ?? ""),
    };
    setDurum({ tur: "gonderiliyor" });
    try {
      const yanit = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(veri),
      });
      const sonuc = (await yanit.json().catch(() => null)) as { ok?: boolean; hata?: string; alan?: string } | null;
      if (yanit.ok && sonuc?.ok) {
        setDurum({ tur: "basari" });
        return;
      }
      // Girilen bilgi korunur: form sıfırlanmaz.
      setDurum({ tur: "hata", mesaj: sonuc?.hata ?? "Mesajınız gönderilemedi. Lütfen tekrar deneyin.", alan: sonuc?.alan });
    } catch {
      setDurum({ tur: "hata", mesaj: "Bağlantı kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin." });
    }
  }

  if (durum.tur === "basari") {
    return (
      <div role="status" className="rounded-kart border border-marka-200 bg-marka-50 p-8">
        <h2 className="text-2xl font-bold">Talebiniz bize ulaştı</h2>
        <p className="mt-3 text-tas-700">
          En kısa sürede sizi arayıp keşif için uygun zamanı birlikte belirleyeceğiz. Acil durumlarda{" "}
          <a href={firma.telefonHref} className="font-semibold text-marka-700 hover:underline">{firma.telefon}</a>{" "}
          numarasından bize ulaşabilirsiniz.
        </p>
      </div>
    );
  }

  const hataliMi = (alan: string) => (durum.tur === "hata" && durum.alan === alan ? true : undefined);

  return (
    <form onSubmit={gonder} className="relative grid gap-5 rounded-kart border border-tas-200 bg-white p-6 shadow-kart md:p-8">
      <h2 className="text-2xl font-bold">Keşif ve teklif talebi</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-medium">
          Adınız soyadınız
          <input name="ad" required minLength={2} maxLength={100} autoComplete="name" className={girdi} aria-invalid={hataliMi("ad")} />
        </label>
        <label className="block font-medium">
          Telefon
          <input name="telefon" type="tel" required inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" pattern="[0-9 +()\-]{10,20}" className={girdi} aria-invalid={hataliMi("telefon")} />
        </label>
        <label className="block font-medium">
          İlçe
          <select name="ilce" defaultValue="" className={girdi} aria-invalid={hataliMi("ilce")}>
            <option value="">Seçin</option>
            {firma.ilceler.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
        <label className="block font-medium">
          E-posta <span className="font-normal text-tas-600">(isteğe bağlı)</span>
          <input name="email" type="email" maxLength={150} autoComplete="email" className={girdi} aria-invalid={hataliMi("email")} />
        </label>
      </div>
      <label className="block font-medium">
        Yapılacak iş
        <textarea name="mesaj" required minLength={10} maxLength={3000} rows={5} placeholder="Örn. 3+1 dairede mutfak ve banyo yenileme, yaklaşık 110 m²" className={girdi} aria-invalid={hataliMi("mesaj")} />
      </label>
      {/* Honeypot: insanlar görmez, botlar doldurur. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Web siteniz
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm text-tas-700">
        <input name="kvkk" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-marka-600" aria-invalid={hataliMi("kvkk")} />
        <span>
          <Link href="/kvkk/" className="font-semibold text-marka-700 hover:underline" target="_blank">KVKK aydınlatma metnini</Link>{" "}
          okudum; bilgilerimin talebime dönüş yapılması için işlenmesini kabul ediyorum.
        </span>
      </label>
      {durum.tur === "hata" && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">{durum.mesaj}</p>
      )}
      <div>
        <Button type="submit" varyant="vurgu" boy="lg" disabled={durum.tur === "gonderiliyor"}>
          {durum.tur === "gonderiliyor" ? "Gönderiliyor…" : "Talebi gönder"}
        </Button>
      </div>
    </form>
  );
}

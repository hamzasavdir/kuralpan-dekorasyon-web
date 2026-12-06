import { Button, Section } from "@/components";

export const metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <Section ton="beyaz" className="min-h-[50vh]">
      <p className="text-sm font-semibold tracking-wider text-marka-600 uppercase">404</p>
      <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Aradığınız sayfa bulunamadı</h1>
      <p className="mt-4 max-w-xl text-lg text-tas-700">Bağlantı değişmiş ya da sayfa kaldırılmış olabilir.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/" varyant="marka">Ana sayfa</Button>
        <Button href="/hizmetler/" varyant="cizgi">Hizmetler</Button>
        <Button href="/iletisim/" varyant="cizgi">İletişim</Button>
      </div>
    </Section>
  );
}

import type { ReactNode } from "react";
import { Breadcrumb } from "./Breadcrumb";

/** Alt sayfa başlığı (h1 + sayfa yolu + kısa giriş). Ana sayfada Hero kullanılır. */
export function SayfaBasligi({
  baslik,
  giris,
  yol,
  children,
}: {
  baslik: ReactNode;
  giris?: ReactNode;
  /** Breadcrumb öğeleri (Ana sayfa hariç). */
  yol?: readonly { ad: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-tas-200 bg-white">
      <div className="kapsayici py-10 md:py-14">
        {yol && <Breadcrumb ogeler={yol} />}
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">{baslik}</h1>
        {giris && <p className="mt-4 max-w-2xl text-lg text-tas-700">{giris}</p>}
        {children}
      </div>
    </section>
  );
}

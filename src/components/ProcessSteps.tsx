import { Reveal } from "./Reveal";

/** Çalışma süreci (ör. content/firma.ts calismaSureci, 4 adım). Masaüstünde yatay, telefonda dikey. */
export function ProcessSteps({ adimlar }: { adimlar: readonly { baslik: string; metin: string }[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {adimlar.map((a, i) => (
        <li key={a.baslik}>
          <Reveal gecikme={i * 0.07} className="h-full">
            <div className="relative h-full rounded-kart border border-tas-200 bg-white p-6 shadow-kart">
              <span className="font-baslik text-sm font-bold tracking-wider text-marka-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-bold">{a.baslik}</h3>
              <p className="mt-2 text-tas-700">{a.metin}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

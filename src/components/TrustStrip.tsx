/**
 * Hero altındaki koyu kayan şerit: kısa maddeler (ör. hizmet kategorileri ya da doğrulanmış güven maddeleri) sürekli kayar.
 * Ekran okuyucu düz listeyi okur; kayan kopya aria-hidden. "Hareketi azalt" açıkken durur.
 */
export function TrustStrip({ maddeler }: { maddeler: readonly string[] }) {
  // Ekranı doldurmak için listeyi çoğalt; iki yarım aynı olmalı ki -50% kayınca dikiş görünmesin.
  const yarim = Array.from({ length: Math.max(2, Math.ceil(8 / maddeler.length)) }, () => maddeler).flat();
  return (
    <div className="overflow-hidden border-y border-white/10 bg-gece-900 py-5 text-white md:py-7">
      <ul className="sr-only">
        {maddeler.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <div aria-hidden className="serit-kay flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {yarim.map((m, i) => (
              <span
                key={`${k}-${i}`}
                className="flex items-center gap-8 pr-8 font-baslik text-xl font-bold tracking-tight whitespace-nowrap uppercase md:gap-12 md:pr-12 md:text-3xl"
              >
                {m}
                <span className="size-2 rounded-full bg-vurgu-500 md:size-2.5" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

import { ShieldCheck } from "lucide-react";

/** Hero altındaki güven şeridi: yalnız doğrulanmış kısa maddeler (ör. content/firma.ts guvenMaddeleri). */
export function TrustStrip({ maddeler }: { maddeler: readonly string[] }) {
  return (
    <div className="border-y border-tas-200 bg-white">
      <ul className="kapsayici grid gap-x-8 gap-y-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
        {maddeler.map((m) => (
          <li key={m} className="flex items-center gap-3 text-[0.95rem] font-medium text-gece-800">
            <ShieldCheck className="size-5 shrink-0 text-marka-600" aria-hidden />
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}

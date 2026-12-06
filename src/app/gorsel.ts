// Ada göre M3 görseli (content/gorseller.ts); yoksa undefined (kart ikonla çıkar).
import type { Gorsel } from "@/components/Resim";
import { gorseller } from "@/content/gorseller";

export const gorsel = (ad: string): Gorsel | undefined => (gorseller as Record<string, Gorsel>)[ad];

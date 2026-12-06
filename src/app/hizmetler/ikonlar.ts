// Görsel yokken hizmet kartlarında gösterilen ikonlar (slug → lucide ikonu).
import {
  Bath, Briefcase, Building, CookingPot, DoorOpen, Droplets, Factory, Fence, Frame, Grid3x3,
  Hammer, Layers, PaintRoller, Paintbrush, PencilRuler, Store, Umbrella, Warehouse, Zap,
  type LucideIcon,
} from "lucide-react";

export const hizmetIkonlari: Record<string, LucideIcon> = {
  "anahtar-teslim-tadilat": Hammer,
  "ic-mekan-tasarimi": PencilRuler,
  "mutfak-yenileme": CookingPot,
  "banyo-yenileme": Bath,
  "boya-badana": PaintRoller,
  "alci-asma-tavan": Layers,
  "zemin-kaplama": Grid3x3,
  "dekoratif-uygulamalar": Frame,
  "kapi-pencere": DoorOpen,
  "elektrik-tesisat": Zap,
  "dis-cephe-mantolama": Building,
  "dis-cephe-boya-kaplama": Paintbrush,
  "cati-tadilati": Umbrella,
  "su-yalitimi": Droplets,
  "balkon-teras": Fence,
  "ofis-tadilati": Briefcase,
  "magaza-eczane-tadilati": Store,
  "fabrika-depo-tadilati": Factory,
  "bina-ortak-alan": Warehouse,
};

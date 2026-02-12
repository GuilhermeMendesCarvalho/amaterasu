// src/data/flavorProfiles.ts
import { Cookie, Heart, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface FlavorProfile {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
  description: string;
  phrase: string;
}

export const FLAVOR_PROFILES: Record<string, FlavorProfile> = {
  CLASSICOS: {
    id: "classicos",
    label: "Clássicos",
    icon: Cookie,
    color: "text-rose-400",
    description:
      "A receita original americana. Crocantes por fora, macios por dentro.",
    phrase: "O sabor da nostalgia em cada mordida.",
  },
  RECHEADOS: {
    id: "recheados",
    label: "Recheados",
    icon: Heart,
    color: "text-rose-500",
    description: "Explosão de sabor. Recheios cremosos que derretem na boca.",
    phrase: "Para quem não se contenta com pouco.",
  },
  ESPECIAIS: {
    id: "especiais",
    label: "Especiais",
    icon: Star,
    color: "text-fuchsia-400",
    description: "Edições limitadas e sabores gourmet exclusivos da Wings.",
    phrase: "Uma experiência gastronômica única.",
  },
};

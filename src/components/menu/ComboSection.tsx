// src/components/menu/ComboSection.tsx
import React from "react";
import ComboCard from "./ComboCard";
import type { Combo } from "../../types/Combo";

interface ComboSectionProps {
  items: Combo[];
  onSelect: (item: Combo) => void;
  title?: string;
  subtitle?: string;
}

const ComboSection: React.FC<ComboSectionProps> = ({
  items,
  onSelect,
  title = "Combos WingsCookies",
  subtitle = "Experiência Completa",
}) => (
  <section className="py-20 bg-neutral-900 relative border-b border-red-900/20 mb-16 animate-fade-in-up">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-red-950/20 via-neutral-950/0 to-neutral-950/0 pointer-events-none"></div>

    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <div className="text-center mb-12">
        <span className="text-amber-600/80 tracking-[0.3em] text-xs uppercase font-medium">
          {subtitle}
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-white mt-3 mb-4">
          {title.toUpperCase()}
        </h2>
        <div className="h-0.5 w-16 bg-red-800 mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <ComboCard key={item.id} item={item} onClick={onSelect} />
        ))}
      </div>
    </div>
  </section>
);

export default ComboSection;

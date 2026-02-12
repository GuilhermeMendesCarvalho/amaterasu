// src/components/menu/ProfileSelector.tsx
import React from "react";
import { FLAVOR_PROFILES } from "../../data/flavorProfiles";

interface ProfileSelectorProps {
  selectedProfile: string | null;
  onSelect: (id: string | null) => void;
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  selectedProfile,
  onSelect,
}) => (
  <section className="bg-stone-900 py-16 border-t border-stone-800 relative z-20">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-10">
        <p className="text-stone-500 text-xs tracking-[0.2em] uppercase mb-2">
          Prefere decidir pelo paladar?
        </p>
        <h3 className="text-stone-200 font-serif text-2xl">
          Escolha pelo seu momento
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {Object.values(FLAVOR_PROFILES).map((profile) => {
          const Icon = profile.icon;
          const isSelected = selectedProfile === profile.id;
          return (
            <button
              key={profile.id}
              onClick={() => onSelect(isSelected ? null : profile.id)}
              className={`
                relative p-6 rounded-lg border transition-all duration-300 flex flex-col items-center gap-3
                ${
                  isSelected
                    ? "bg-stone-800 border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.2)]"
                    : "bg-stone-950 border-stone-800 hover:border-stone-700 hover:bg-stone-900"
                }
              `}
            >
              <Icon
                className={`w-8 h-8 ${profile.color} ${isSelected ? "animate-pulse" : ""}`}
              />
              <span
                className={`text-xs uppercase tracking-widest font-medium ${isSelected ? "text-white" : "text-stone-400"}`}
              >
                {profile.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProfileSelector;

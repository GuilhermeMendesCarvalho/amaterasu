// src/components/menu/ProfileSelector.tsx
import React from 'react';
import { FLAVOR_PROFILES } from '../../data/flavorProfiles';

interface ProfileSelectorProps {
  selectedProfile: string | null;
  onSelect: (id: string | null) => void;
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({ selectedProfile, onSelect }) => (
  <section className="bg-neutral-900 py-16 border-t border-white/5 relative z-20">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-10">
        <p className="text-neutral-500 text-xs tracking-[0.2em] uppercase mb-2">Prefere decidir pelo paladar?</p>
        <h3 className="text-neutral-200 font-serif text-2xl">Escolha pelo seu momento</h3>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.values(FLAVOR_PROFILES).map((profile) => {
          const Icon = profile.icon;
          const isSelected = selectedProfile === profile.id;
          return (
            <button
              key={profile.id}
              onClick={() => onSelect(isSelected ? null : profile.id)}
              className={`
                relative p-6 rounded-lg border transition-all duration-300 flex flex-col items-center gap-3
                ${isSelected 
                  ? 'bg-neutral-800 border-amber-600 shadow-[0_0_20px_rgba(217,119,6,0.2)]' 
                  : 'bg-neutral-950 border-white/5 hover:border-white/20 hover:bg-neutral-800'}
              `}
            >
              <Icon className={`w-8 h-8 ${profile.color} ${isSelected ? 'animate-pulse' : ''}`} />
              <span className={`text-xs uppercase tracking-widest font-medium ${isSelected ? 'text-white' : 'text-neutral-400'}`}>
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
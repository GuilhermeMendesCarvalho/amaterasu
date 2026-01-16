// src/data/flavorProfiles.ts
import { Flame, Wind, ThermometerSun, Layers } from 'lucide-react';
import type { FlavorProfileMap } from '../types/FlavorProfile';

export const FLAVOR_PROFILES: FlavorProfileMap = {
  TEMAKI: {
    id: 'temaki',
    label: 'Temakis',
    icon: Flame,
    color: 'text-purple-500',
    description: 'Cones artesanais de alga crocante recheados até a borda.',
    phrase: 'A experiência clássica do handroll com recheios generosos.'
  },
  FRESCO: {
    id: 'fresco',
    label: 'Fresco',
    icon: Wind,
    color: 'text-cyan-400',
    description: 'Sushis tradicionais: Nigiris, Hossomakis e Uramakis.',
    phrase: 'Leveza, peixe fresco e o sabor autêntico da tradição.'
  },
  HOT: {
    id: 'hot',
    label: 'Hot',
    icon: ThermometerSun,
    color: 'text-orange-500',
    description: 'Crocância, temperatura e conforto.',
    phrase: 'O abraço do sushi frito e maçaricado na temperatura perfeita.'
  },
  COMBINADOS: {
    id: 'combinados',
    label: 'Combinados',
    icon: Layers,
    color: 'text-amber-500',
    description: 'Seleções completas do chef para compartilhar.',
    phrase: 'A melhor forma de degustar o Amaterasu em sua plenitude.'
  }
};
// src/types/FlavorProfile.ts
import type { LucideIcon } from 'lucide-react';

export interface FlavorProfile {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
  description: string;
  phrase: string;
}

export type FlavorProfileMap = {
  [key: string]: FlavorProfile;
};
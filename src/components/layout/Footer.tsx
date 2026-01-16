// src/components/layout/Footer.tsx
import React from 'react';
import { Flame } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="border-t border-neutral-900 py-12 bg-black">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <Flame className="w-8 h-8 text-neutral-800 mx-auto mb-4" />
      <p className="text-neutral-600 text-xs tracking-[0.3em] uppercase">Amaterasu Japanese Cuisine</p>
      <p className="text-neutral-700 text-xs mt-2">© 2024 . Premium Delivery</p>
    </div>
  </footer>
);

export default Footer;
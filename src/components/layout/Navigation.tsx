// src/components/layout/Navigation.tsx
import React from 'react';
import { Flame, ShoppingBag } from 'lucide-react';

interface NavigationProps {
  cartCount: number;
  onOpenCart: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ cartCount, onOpenCart }) => (
  <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/5">
    <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Flame className="text-red-700 fill-red-900/50" size={24} />
        <span className="text-xl font-serif tracking-widest text-neutral-200">AMATERASU</span>
      </div>
      <button 
        onClick={onOpenCart}
        className="relative p-2 hover:bg-white/5 rounded-full transition-colors group"
      >
        <ShoppingBag className="text-neutral-400 group-hover:text-amber-500 transition-colors" size={24} />
        {cartCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-bounce shadow-lg shadow-red-900/50">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </nav>
);

export default Navigation;
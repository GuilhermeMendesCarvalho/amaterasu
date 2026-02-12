// src/components/layout/Navigation.tsx
import React from "react";
import { Cookie, ShoppingBag, MapPin, Bike } from "lucide-react";

interface NavigationProps {
  cartCount: number;
  onOpenCart: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ cartCount, onOpenCart }) => (
  <div className="fixed top-0 w-full z-50">
    {/* Barra de Aviso / Localização */}
    <div className="bg-rose-900 text-rose-100 text-[10px] md:text-xs py-2 px-4 text-center font-medium tracking-wide">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6">
        <span className="flex items-center gap-1.5">
          <MapPin size={12} className="text-rose-400" />
          R. Bernardino Araujo de Souza 338-1, Chácara Peixe (CEP 18900-460)
        </span>
        <span className="hidden md:block w-1 h-1 bg-rose-700 rounded-full"></span>
        <span className="flex items-center gap-1.5">
          <Bike size={12} className="text-rose-400" />
          Entrega até 1,5km • Acima disso: Retirada ou iFood
        </span>
      </div>
    </div>

    {/* Navbar Principal */}
    <nav className="bg-stone-950/80 backdrop-blur-md border-b border-rose-500/10">
      <div className="max-w-6xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cookie className="text-rose-400 fill-rose-400/20" size={24} />
          <span className="text-lg md:text-xl font-serif tracking-widest text-stone-200">
            WINGS <span className="text-rose-400">COOKIES</span>
          </span>
        </div>
        <button
          onClick={onOpenCart}
          className="relative p-2 hover:bg-rose-500/10 rounded-full transition-colors group"
        >
          <ShoppingBag
            className="text-stone-400 group-hover:text-rose-400 transition-colors"
            size={24}
          />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-bounce shadow-lg shadow-rose-900/50">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  </div>
);

export default Navigation;

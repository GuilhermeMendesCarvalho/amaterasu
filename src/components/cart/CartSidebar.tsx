// src/components/cart/CartSidebar.tsx
import React from 'react';
import { ShoppingBag, X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import ImagePlaceholder from '../common/ImagePlaceholder';
import type { CartItem } from '../../types/CartItem';
import { formatPrice } from '../../utils/price';
import { formatCurrency } from '../../utils/currency';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (itemId: number | string, delta: number) => void;
  checkout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cart, updateQuantity, checkout }) => {
  const total = cart.reduce((acc, item) => acc + (formatPrice(item.price) * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md bg-neutral-900 h-full shadow-2xl shadow-black border-l border-white/10 flex flex-col animate-slide-in-right">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-neutral-900">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-amber-500" size={20} />
            <h2 className="text-xl font-serif text-white tracking-wide">Seu Pedido</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-neutral-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 opacity-60">
              <ShoppingBag size={48} className="mb-4 stroke-1" />
              <p className="text-sm tracking-widest uppercase">Seu carrinho está vazio</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 items-start animate-fade-in-up">
                <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 border border-white/10">
                  <ImagePlaceholder type={item.imageType} className="w-full h-full" />
                </div>
                
                <div className="flex-1">
                  <h4 className="text-neutral-200 text-sm font-medium leading-tight mb-1">{item.name}</h4>
                  <p className="text-amber-600 text-sm mb-2">R$ {item.price}</p>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-white/10 rounded bg-black/20">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-white/10 text-neutral-400 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-xs text-neutral-200 font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-white/10 text-neutral-400 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => updateQuantity(item.id, -item.quantity)}
                      className="text-neutral-600 hover:text-red-500 transition-colors text-xs flex items-center gap-1"
                    >
                      <Trash2 size={12} /> Remover
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-neutral-950 border-t border-white/10 space-y-4">
            <div className="flex justify-between items-end mb-2">
              <span className="text-neutral-400 text-sm uppercase tracking-widest">Total</span>
              <span className="text-2xl text-amber-500 font-serif">{formatCurrency(total)}</span>
            </div>
            
            <button 
              onClick={checkout}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded flex items-center justify-center gap-2 font-medium tracking-wide uppercase transition-all shadow-lg hover:shadow-green-900/20 group"
            >
              Finalizar no WhatsApp
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-center text-[10px] text-neutral-600">
              Ao clicar, você será redirecionado para o WhatsApp do restaurante.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
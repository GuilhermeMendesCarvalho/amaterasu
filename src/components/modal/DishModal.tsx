// src/components/modal/DishModal.tsx
import React from 'react';
import { X, Star, Info, Plus } from 'lucide-react';
import ImagePlaceholder from '../common/ImagePlaceholder';
import type { MenuItem } from '../../types/MenuItem';
import type { Combo } from '../../types/Combo';
import type { CartItemBase } from '../../types/CartItem';

interface DishModalProps {
  item: CartItemBase | null;
  onClose: () => void;
  onAdd: (item: CartItemBase) => void;
}

const DishModal: React.FC<DishModalProps> = ({ item, onClose, onAdd }) => {
  if (!item) return null;
  const isCombo = item.category === 'Combo';
  
  // Type guards/helpers to access specific properties
  const ingredients = (item as MenuItem).ingredients || [];
  const items = (item as Combo).items || [];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className={`relative w-full max-w-2xl bg-neutral-900 border ${isCombo ? 'border-amber-700/40' : 'border-red-900/30'} shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-lg overflow-hidden flex flex-col md:flex-row animate-scale-in`}>
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/50 text-white rounded-full hover:bg-red-900/80 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="w-full md:w-1/2 h-64 md:h-auto relative group">
          <ImagePlaceholder type={item.imageType} className="h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-90"></div>
          <div className="absolute bottom-4 left-4">
             {item.tag && (
                <span className={`px-3 py-1 ${isCombo ? 'bg-amber-600/20 border-amber-500/50 text-amber-400' : 'bg-amber-900/40 border-amber-700/30 text-amber-500'} border text-xs tracking-wider uppercase rounded-full backdrop-blur-md`}>
                  {item.tag}
                </span>
             )}
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between bg-neutral-900">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className={`text-2xl font-serif ${isCombo ? 'text-amber-100' : 'text-neutral-100'}`}>{item.name}</h3>
            </div>
            <p className="text-lg text-amber-600 font-light mb-6">R$ {item.price}</p>
            
            <p className="text-neutral-400 leading-relaxed text-sm mb-6 border-l-2 border-red-900/50 pl-4">
              "{item.description}"
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-2 flex items-center gap-2">
                  <Star size={12} className="text-amber-700"/> {isCombo ? 'Itens do Combo' : 'Ingredientes'}
                </h4>
                
                {isCombo ? (
                   <ul className="space-y-2">
                     {items.map((it, i) => (
                       <li key={i} className="text-neutral-300 text-sm flex items-center gap-2">
                         <span className="w-1 h-1 bg-amber-500 rounded-full"></span> {it}
                       </li>
                     ))}
                   </ul>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {ingredients.map((ing, i) => (
                      <span key={i} className="text-xs text-neutral-300 bg-neutral-800 px-2 py-1 rounded border border-neutral-700">
                        {ing}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-2 flex items-center gap-2">
                  <Info size={12} className="text-blue-900"/> Detalhes
                </h4>
                <p className="text-sm text-neutral-400">{item.obs}</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onAdd(item)}
            className={`w-full mt-8 ${isCombo ? 'bg-gradient-to-r from-red-900 to-amber-900 hover:from-red-800 hover:to-amber-800' : 'bg-red-900 hover:bg-red-800'} text-white py-3 rounded text-sm uppercase tracking-widest font-medium transition-all shadow-lg hover:shadow-red-900/30 flex items-center justify-center gap-2`}
          >
            Adicionar ao Pedido <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishModal;
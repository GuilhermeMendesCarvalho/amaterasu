// src/components/dish/ProductModal.tsx
import React, { useState } from 'react';
import { ShoppingBag, PlayCircle } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import QuantityControl from '../ui/QuantityControl';
import ImagePlaceholder from '../common/ImagePlaceholder';
import type { Product } from '../../types/Product';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/currency';
import { formatPrice } from '../../utils/price';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [activeMedia, setActiveMedia] = useState<'main' | 'video' | number>('main');

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(product, qty);
    setQty(1);
    onClose();
  };

  const totalPrice = formatPrice(product.price) * qty;

  return (
    <Modal isOpen={!!product} onClose={onClose} className="max-w-4xl h-[90vh] md:h-auto flex flex-col md:flex-row">
      {/* Coluna Esquerda: Mídia (Galeria/Vídeo) */}
      <div className="w-full md:w-1/2 bg-black relative flex flex-col h-1/2 md:h-auto">
        <div className="flex-1 relative overflow-hidden">
          {activeMedia === 'video' && product.videoUrl ? (
             <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-neutral-500">
               <p className="text-sm">Video Player Placeholder</p>
             </div>
          ) : (
            <ImagePlaceholder 
              type={product.imageType} 
              className="w-full h-full object-cover" 
            />
          )}
        </div>
        
        {/* Thumbnails (Simulado) */}
        <div className="h-20 bg-neutral-950 border-t border-white/5 flex items-center gap-2 px-4 overflow-x-auto">
          <button 
            onClick={() => setActiveMedia('main')}
            className={`w-16 h-12 rounded overflow-hidden border-2 transition-all ${activeMedia === 'main' ? 'border-amber-500 opacity-100' : 'border-transparent opacity-50 hover:opacity-100'}`}
          >
             <ImagePlaceholder type={product.imageType} />
          </button>
          {/* Se houvesse mais imagens na galeria, renderizaríamos aqui */}
          {product.videoUrl && (
            <button 
              onClick={() => setActiveMedia('video')}
              className={`w-16 h-12 rounded bg-neutral-800 flex items-center justify-center border-2 transition-all ${activeMedia === 'video' ? 'border-amber-500 text-amber-500' : 'border-transparent text-neutral-500'}`}
            >
              <PlayCircle size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Coluna Direita: Informações */}
      <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col bg-neutral-900 h-1/2 md:h-auto overflow-y-auto">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
             <span className="px-2 py-1 bg-red-900/30 border border-red-900/50 text-red-400 text-[10px] uppercase tracking-wider rounded">
               {product.category}
             </span>
             {product.tags?.map(tag => (
               <span key={tag} className="px-2 py-1 bg-neutral-800 border border-white/5 text-neutral-400 text-[10px] uppercase tracking-wider rounded">
                 {tag}
               </span>
             ))}
          </div>

          <h2 className="text-3xl md:text-4xl font-serif text-white mb-2 leading-tight">
            {product.name}
          </h2>
          
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-2xl text-amber-500 font-medium">{formatCurrency(formatPrice(product.price))}</span>
            <span className="text-sm text-neutral-500">/ unidade</span>
          </div>

          <p className="text-neutral-300 leading-relaxed font-light mb-8 border-l-2 border-amber-900/50 pl-4">
            {product.description}
          </p>
        </div>

        {/* Rodapé do Modal (Ações) */}
        <div className="pt-6 border-t border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-400 uppercase tracking-widest">Quantidade</span>
            <QuantityControl 
              quantity={qty} 
              onIncrease={() => setQty(q => q + 1)} 
              onDecrease={() => setQty(q => Math.max(1, q - 1))} 
            />
          </div>

          <Button 
            onClick={handleAddToCart}
            className="w-full py-4 text-base"
            icon={<ShoppingBag size={18} />}
          >
            Adicionar • {formatCurrency(totalPrice)}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ProductModal;
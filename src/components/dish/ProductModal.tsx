// src/components/dish/ProductModal.tsx
import React, { useState } from "react";
import { ShoppingBag, PlayCircle } from "lucide-react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import QuantityControl from "../ui/QuantityControl";
import ImagePlaceholder from "../common/ImagePlaceholder";
import type { Product } from "../../types/Product";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/currency";
import { formatPrice } from "../../utils/price";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [activeMedia, setActiveMedia] = useState<"main" | "video">("main");

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(product, qty);
    setQty(1);
    onClose();
  };

  const totalPrice = formatPrice(product.price) * qty;

  return (
    <Modal
      isOpen={!!product}
      onClose={onClose}
      className="max-w-4xl h-[90vh] md:h-auto flex flex-col md:flex-row"
    >
      <div className="w-full md:w-1/2 bg-black relative flex flex-col h-1/2 md:h-auto">
        <div className="flex-1 relative overflow-hidden bg-stone-950">
          {activeMedia === "video" && product.videoUrl ? (
            <div className="w-full h-full flex items-center justify-center">
              <iframe
                width="100%"
                height="100%"
                src={product.videoUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="aspect-video"
              ></iframe>
            </div>
          ) : (
            <ImagePlaceholder
              type={product.imageType}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="h-20 bg-stone-950 border-t border-stone-800 flex items-center gap-2 px-4 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveMedia("main")}
            className={`w-16 h-12 rounded overflow-hidden border-2 transition-all ${activeMedia === "main" ? "border-rose-500 opacity-100" : "border-transparent opacity-50 hover:opacity-100"}`}
          >
            <ImagePlaceholder type={product.imageType} />
          </button>

          {product.videoUrl && (
            <button
              onClick={() => setActiveMedia("video")}
              className={`w-16 h-12 rounded bg-stone-800 flex items-center justify-center border-2 transition-all ${activeMedia === "video" ? "border-rose-500 text-rose-500" : "border-transparent text-stone-500 hover:text-stone-300"}`}
            >
              <PlayCircle size={24} />
            </button>
          )}
        </div>
      </div>

      <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col bg-stone-900 h-1/2 md:h-auto overflow-y-auto">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2 py-1 bg-rose-900/30 border border-rose-500/30 text-rose-300 text-[10px] uppercase tracking-wider rounded">
              {product.category}
            </span>
            {product.tag && (
              <span className="px-2 py-1 bg-stone-800 border border-stone-700 text-stone-400 text-[10px] uppercase tracking-wider rounded">
                {product.tag}
              </span>
            )}
          </div>

          <h2 className="text-3xl md:text-4xl font-serif text-white mb-2 leading-tight">
            {product.name}
          </h2>

          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-2xl text-rose-400 font-medium">
              {formatCurrency(formatPrice(product.price))}
            </span>
            <span className="text-sm text-stone-500">/ unidade</span>
          </div>

          <p className="text-stone-300 leading-relaxed font-light mb-8 border-l-2 border-rose-500/50 pl-4">
            {product.description}
          </p>

          <div className="space-y-4 mb-8">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-stone-500 mb-2">
                Ingredientes
              </h4>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-stone-400 bg-stone-800 px-2 py-1 rounded"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-800 space-y-4 mt-auto">
          <div className="flex items-center justify-between">
            <span className="text-sm text-stone-400 uppercase tracking-widest">
              Quantidade
            </span>
            <QuantityControl
              quantity={qty}
              onIncrease={() => setQty((q) => q + 1)}
              onDecrease={() => setQty((q) => Math.max(1, q - 1))}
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

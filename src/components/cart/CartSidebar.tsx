// src/components/cart/CartSidebar.tsx
import { X, ShoppingBag, ArrowRight, Bike } from "lucide-react";
import ImagePlaceholder from "../common/ImagePlaceholder";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/currency";
import QuantityControl from "../ui/QuantityControl";
import Button from "../ui/Button";

const CartSidebar = () => {
  const {
    cart,
    isCartOpen,
    toggleCart,
    updateQuantity,
    removeItem,
    subtotal,
    deliveryFee,
    totalPrice,
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    const phoneNumber = "5514991159806";
    let message = "*🦁 Novo Pedido WINGS COOKIES* 🦁\n\n";
    cart.forEach((item) => {
      message += `${item.quantity}x ${item.name}\n(R$ ${item.price} un)\n`;
    });
    message += `\nSubtotal: ${formatCurrency(subtotal)}`;
    message += `\nTaxa de Entrega: ${formatCurrency(deliveryFee)}`;
    message += `\n*Total com Entrega: ${formatCurrency(totalPrice)}*`;
    message += "\n\n------------------------------\n";
    message += "📍 Endereço de Entrega:\n(Por favor, envie sua localização)";

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <div className="fixed inset-0 z-200 flex justify-end">
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
        onClick={toggleCart}
      />

      <div className="relative w-full max-w-md bg-stone-950 h-full shadow-2xl border-l border-stone-800 flex flex-col animate-slide-in-right">
        <div className="p-6 border-b border-stone-800 flex items-center justify-between bg-stone-900">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-rose-500" size={20} />
            <h2 className="text-xl font-serif text-white tracking-wide">
              Seu Pedido
            </h2>
          </div>
          <button
            onClick={toggleCart}
            className="p-2 hover:bg-stone-800 rounded-full text-stone-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-stone-600 opacity-60">
              <ShoppingBag size={48} className="mb-4 stroke-1" />
              <p className="text-sm tracking-widest uppercase">
                Seu carrinho está vazio
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 items-start animate-fade-in-up group"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-stone-800">
                  <ImagePlaceholder
                    type={item.imageType}
                    className="w-full h-full"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-stone-200 text-sm font-medium truncate pr-2">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-stone-600 hover:text-rose-500 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <p className="text-rose-400 text-sm mb-3">R$ {item.price}</p>

                  <QuantityControl
                    size="sm"
                    quantity={item.quantity}
                    onIncrease={() => updateQuantity(item.id, 1)}
                    onDecrease={() => updateQuantity(item.id, -1)}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-stone-900 border-t border-stone-800 space-y-3">
            <div className="flex justify-between items-end text-stone-400 text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>

            <div className="flex justify-between items-end text-stone-400 text-sm pb-3 border-b border-stone-800">
              <span className="flex items-center gap-2">
                <Bike size={14} /> Taxa de Entrega
              </span>
              <span>{formatCurrency(deliveryFee)}</span>
            </div>

            <div className="flex justify-between items-end mb-2 pt-1">
              <span className="text-stone-200 text-sm uppercase tracking-widest font-medium">
                Total
              </span>
              <span className="text-2xl text-rose-500 font-serif">
                {formatCurrency(totalPrice)}
              </span>
            </div>

            <Button
              variant="primary"
              onClick={handleCheckout}
              className="w-full"
              icon={<ArrowRight size={18} />}
            >
              Finalizar no WhatsApp
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;

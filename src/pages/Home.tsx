// src/pages/Home.tsx
import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

// Data
import { FLAVOR_PROFILES } from '../data/flavorProfiles';
import { MENU_ITEMS } from '../data/menuItems';
import { COMBOS } from '../data/combos';

// Types
import type { CartItem, CartItemBase } from '../types/CartItem';
import type { MenuItem } from '../types/MenuItem';
import type { Combo } from '../types/Combo';

// Utils
import { formatPrice } from '../utils/price';
import { formatCurrency } from '../utils/currency';

// Components
import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import CartSidebar from '../components/cart/CartSidebar';
import DishModal from '../components/modal/DishModal';
import ProfileSelector from '../components/menu/ProfileSelector';
import CategorySection from '../components/menu/CategorySection';
import ComboSection from '../components/menu/ComboSection';
import ComboCard from '../components/menu/ComboCard';

const Hero = () => (
  <section className="relative h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
    <div className="absolute inset-0 bg-neutral-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-900/20 blur-[120px] rounded-full"></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-900/10 blur-[100px] rounded-full mix-blend-screen"></div>
    </div>

    <div className="relative z-10 space-y-8 max-w-4xl animate-fade-in-up select-none">
      <h2 className="text-amber-600/80 tracking-[0.5em] text-sm uppercase font-medium">
        Japanese Food
      </h2>
      
      <div className="relative">
        <h1 className="text-6xl md:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-b from-neutral-100 to-neutral-600 tracking-tight leading-tight">
          AMATERASU
        </h1>
        <div className="absolute -inset-10 bg-gradient-to-r from-red-500/0 via-red-500/5 to-red-500/0 blur-xl -z-10"></div>
      </div>

      <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-800 to-transparent mx-auto"></div>

      <p className="text-xl md:text-3xl text-neutral-300 font-light italic tracking-wide">
        "O Fogo Negro do Verdadeiro Sushi"
      </p>
    </div>
  </section>
);

const Home = () => {
  const [selectedDish, setSelectedDish] = useState<CartItemBase | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);
  
  // --- LÓGICA DO CARRINHO ---
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item: CartItemBase) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
    setSelectedDish(null);
  };

  const updateQuantity = (itemId: number | string, delta: number) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === itemId) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const checkout = () => {
    if (cart.length === 0) return;

    const phoneNumber = "5514991159806";
    let message = "*🦁 Novo Pedido AMATERASU* 🦁\n\n";

    let total = 0;
    cart.forEach(item => {
      const itemTotal = formatPrice(item.price) * item.quantity;
      total += itemTotal;
      message += `${item.quantity}x ${item.name}\n(R$ ${item.price} un)\n`;
    });

    message += `\n*Total: ${formatCurrency(total)}*`;
    message += "\n\n------------------------------\n";
    message += "Gostaria de confirmar o pedido.";

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // --- LÓGICA DE FILTROS ---
  const activeProfileData = selectedProfile ? FLAVOR_PROFILES[selectedProfile.toUpperCase()] : null;

  const filteredItems = selectedProfile 
    ? MENU_ITEMS.filter(item => Array.isArray(item.profile) ? item.profile.includes(selectedProfile) : item.profile === selectedProfile)
    : MENU_ITEMS;
  
  const filteredCombos = selectedProfile
    ? COMBOS.filter(item => Array.isArray(item.profile) ? item.profile.includes(selectedProfile) : item.profile === selectedProfile)
    : COMBOS;

  // Grouping for main view
  const temakis = filteredItems.filter(i => i.category === 'Temaki');
  const tradicionais = filteredItems.filter(i => i.category === 'Tradicionais');
  const hotRolls = filteredItems.filter(i => i.category === 'Hot');

  const isFilteredView = !!selectedProfile && !!activeProfileData;

  // Helper for type compatibility in event handlers
  const handleSelectDish = (item: MenuItem | Combo) => setSelectedDish(item);

  return (
    <div className="bg-neutral-950 min-h-screen font-sans selection:bg-red-900 selection:text-white">
      <Navigation cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        checkout={checkout}
      />

      <main className="pb-24">
        <Hero />
        
        <div className="h-px w-full bg-gradient-to-r from-black via-red-900/30 to-black"></div>

        <ProfileSelector 
          selectedProfile={selectedProfile} 
          onSelect={setSelectedProfile} 
        />
        
        {isFilteredView ? (
          <div className="max-w-6xl mx-auto px-6 animate-fade-in-up mb-24 mt-8">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/5">
               <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-neutral-600">
                  <span className="text-neutral-500">Início</span>
                  <span className="text-neutral-800">/</span>
                  <span className="text-neutral-500">Momentos</span>
                  <span className="text-neutral-800">/</span>
                  <span className={`${activeProfileData.color} font-medium`}>{activeProfileData.label}</span>
               </div>

               <button 
                 onClick={() => setSelectedProfile(null)}
                 className="flex items-center gap-2 text-xs text-neutral-400 hover:text-amber-500 transition-colors group self-start md:self-auto uppercase tracking-wider"
               >
                 <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
                 Voltar ao cardápio
               </button>
             </div>

             <div className="bg-neutral-900/50 border border-white/10 p-8 rounded-xl text-center mb-12 relative overflow-hidden">
               <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-50 ${activeProfileData.color}`}></div>
               
               <h3 className={`text-3xl font-serif mb-3 ${activeProfileData.color}`}>
                 Momento {activeProfileData.label}
               </h3>
               <p className="text-xl text-neutral-200 font-light italic mb-2">"{activeProfileData.phrase}"</p>
               <p className="text-neutral-500 text-sm">{activeProfileData.description}</p>
             </div>

             {filteredCombos.length > 0 && (
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                  {filteredCombos.map(item => (
                    <ComboCard key={item.id} item={item} onClick={handleSelectDish} />
                  ))}
               </div>
             )}

             {filteredItems.length > 0 && (
                <CategorySection 
                  title={`Pratos ${activeProfileData.label}`} 
                  items={filteredItems} 
                  onSelect={handleSelectDish} 
                />
             )}
          </div>
        ) : (
          <div className="mt-16">
            <div className="max-w-6xl mx-auto px-6 relative z-20">
              <CategorySection title="Temakis" items={temakis} onSelect={handleSelectDish} />
              <CategorySection title="Sushis Tradicionais" items={tradicionais} onSelect={handleSelectDish} />
              <CategorySection title="Hot Rolls" items={hotRolls} onSelect={handleSelectDish} />
            </div>

            <ComboSection items={filteredCombos} onSelect={handleSelectDish} />
          </div>
        )}
      </main>

      <Footer />

      {selectedDish && (
        <DishModal 
          item={selectedDish} 
          onClose={() => setSelectedDish(null)} 
          onAdd={addToCart}
        />
      )}
    </div>
  );
}

export default Home;
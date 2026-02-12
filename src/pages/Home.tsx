// src/pages/Home.tsx
import { useState } from "react";
import { CartProvider, useCart } from "../context/CartContext";

// Dados
import { MENU_ITEMS } from "../data/menuItems";
import { FLAVOR_PROFILES } from "../data/flavorProfiles";

// Tipos
import type { Product } from "../types/Product";

// Componentes
import Navigation from "../components/layout/Navigation";
import Footer from "../components/layout/Footer";
import CartSidebar from "../components/cart/CartSidebar";
import ProductModal from "../components/dish/ProductModal";
import DishCard from "../components/dish/DishCard";
import ProfileSelector from "../components/menu/ProfileSelector";

const HomeContent = () => {
  const { toggleCart, totalItems } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const activeProfileData = selectedProfile
    ? FLAVOR_PROFILES[selectedProfile.toUpperCase()]
    : null;

  // Cast forçado aqui para garantir compatibilidade
  const allItems = MENU_ITEMS as unknown as Product[];

  const filteredItems = selectedProfile
    ? allItems.filter((item) =>
        Array.isArray(item.profile)
          ? item.profile.includes(selectedProfile)
          : item.profile === selectedProfile,
      )
    : allItems;

  const handleProductSelect = (item: Product) => setSelectedProduct(item);

  return (
    <div className="bg-stone-950 min-h-screen font-sans selection:bg-rose-900 selection:text-white">
      <Navigation cartCount={totalItems} onOpenCart={toggleCart} />
      <CartSidebar />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <main className="pb-24">
        {/* Hero Section Wings Cookies */}
        <section className="h-[80vh] flex items-center justify-center relative bg-stone-950 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-rose-900/10 via-stone-950 to-stone-950" />
          <div className="relative z-10 text-center space-y-6">
            <h1 className="text-6xl md:text-9xl font-serif text-stone-100 tracking-tighter">
              WINGS{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-br from-rose-400 to-rose-700">
                COOKIES
              </span>
            </h1>
            <p className="text-stone-500/80 text-xl tracking-[0.2em] uppercase font-medium">
              O Melhor Cookie da Cidade
            </p>
          </div>
        </section>

        <ProfileSelector
          selectedProfile={selectedProfile}
          onSelect={setSelectedProfile}
        />

        <div className="max-w-7xl mx-auto px-6 mt-16 space-y-20">
          {/* Seção de Pratos (Cookies) */}
          <section>
            <div className="flex items-end justify-between mb-8 border-b border-stone-800 pb-4">
              <h2 className="text-3xl font-serif text-white">
                {selectedProfile ? activeProfileData?.label : "Menu Wings"}
              </h2>
              <span className="text-stone-500 text-sm">Sabores Autênticos</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <DishCard
                  key={item.id}
                  item={item}
                  onClick={handleProductSelect}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const Home = () => (
  <CartProvider>
    <HomeContent />
  </CartProvider>
);

export default Home;

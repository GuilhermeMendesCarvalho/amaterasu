// src/data/menuItems.ts
import type { Product } from "../types/Product";

export const MENU_ITEMS: Product[] = [
  {
    id: 1,
    category: "Cookies",
    name: "NYC Cookie",
    description:
      "Inspirado nas padarias de Nova York, esse cookie traz uma massa amanteigada, macia por dentro e levemente crocante por fora, carregada de generosas gotas de chocolate blend que derretem a cada mordida. Clássico, intenso e cheio de personalidade.",
    price: "18,00",
    tag: "Clássico",
    profile: ["classicos"],
    ingredients: ["Massa Amanteigada", "Chocolate Blend", "Baunilha"],
    obs: "Aquecer 10s para o chocolate derreter",
    imageType: "nyc",
    videoUrl: "https://www.youtube.com/embed/IYfl5V18ORw",
  },
  {
    id: 2,
    category: "Cookies Recheados",
    name: "Nutella",
    description:
      "Cookie de massa macia com gotas de chocolate nobre e recheio generoso de Nutella, cremoso e marcante. Um sabor direto, envolvente e perfeito para quem ama chocolate de verdade.",
    price: "18,00",
    tag: "Best Seller",
    profile: ["recheados"],
    ingredients: ["Nutella Pura", "Chocolate Nobre", "Massa Macia"],
    obs: "Recheio muito cremoso",
    imageType: "nutella",
    videoUrl: "https://www.youtube.com/embed/CWvg2NWbH0I",
  },
  {
    id: 3,
    category: "Cookies Recheados",
    name: "Choconinho",
    description:
      "Cookie de massa de chocolate intenso, macio e bem chocolatudo, recheado com brigadeiro de Ninho cremoso. Um sabor que combina conforto, intensidade e aquele gostinho que dá vontade de repetir.",
    price: "17,00",
    tag: "Favorito",
    profile: ["recheados", "especiais"],
    ingredients: ["Massa Chocolate Intenso", "Brigadeiro de Ninho", "Cacau"],
    obs: "Contraste perfeito",
    imageType: "choconinho",
    videoUrl: "https://www.youtube.com/embed/xO4-4Mmn0Es",
  },
  {
    id: 4,
    category: "Especiais",
    name: "Red Velvet",
    description:
      "Massa red velvet aveludada com chocolate branco e recheio cremoso de quatro leites com cream cheese, equilibrando doçura e leve acidez. Um cookie elegante, surpreendente e daqueles que quem prova não se arrepende.",
    price: "20,00",
    tag: "Premium",
    profile: ["especiais"],
    ingredients: [
      "Massa Red Velvet",
      "Chocolate Branco",
      "Quatro Leites com Cream Cheese",
    ],
    obs: "Sabor único",
    imageType: "red_velvet",
    videoUrl: "https://www.youtube.com/embed/wcyT3UEyAKo",
  },
];

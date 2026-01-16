// src/data/combos.ts
import type { Combo } from '../types/Combo';

export const COMBOS: Combo[] = [
  // --- COMBINADOS AMATERASU (MISTOS) ---
  {
    id: 'c_genin',
    category: 'Combo',
    name: 'Combo Genin',
    description: 'O início ideal para sua jornada ninja. Simples e direto.',
    price: '54,90',
    tag: 'Iniciante',
    profile: 'combinados',
    items: [
      '1 Temaki Salmão',
      '4 Hossomakis de Salmão',
      '4 Uramakis Califórnia'
    ],
    obs: '9 Peças • Para Iniciantes',
    imageType: 'combo_starter'
  },
  {
    id: 'c_chunin',
    category: 'Combo',
    name: 'Combo Chunin',
    description: 'Nível intermediário equilibrado entre técnica e sabor.',
    price: '74,90',
    tag: 'Equilibrado',
    profile: 'combinados',
    items: [
      '1 Temaki Salmão + Cream Cheese',
      '2 Nigiris de Salmão',
      '4 Hossomakis de Salmão',
      '4 Uramakis Filadélfia'
    ],
    obs: '11 Peças • Experiência Completa',
    imageType: 'combo_basic'
  },
  {
    id: 'c_jonin',
    category: 'Combo',
    name: 'Combo Jonin',
    description: 'A elite dos sabores. Apenas para quem exige o topo de linha.',
    price: '84,90',
    tag: 'Topo de Linha',
    profile: 'combinados',
    items: [
      '1 Temaki Filadélfia',
      '2 Nigiris de Salmão',
      '4 Hossomakis de Salmão',
      '6 Uramakis Filadélfia'
    ],
    obs: '13 Peças • Premium Selection',
    imageType: 'combo_medium'
  },

  // --- COMBINADOS SÓ DE TEMAKI ---
  {
    id: 'c_sharingan',
    category: 'Combo',
    name: 'Combo Sharingan',
    description: 'Visão aguçada para os amantes de cone.',
    price: '89,90',
    tag: 'Só Temaki',
    profile: 'combinados',
    items: [
      '2 Temakis Salmão',
      '1 Temaki Califórnia'
    ],
    obs: '3 Temakis Grandes',
    imageType: 'combo_temaki_1'
  },
  {
    id: 'c_mangekyou',
    category: 'Combo',
    name: 'Combo Mangekyou',
    description: 'Poder visual e sabor intenso com Cream Cheese.',
    price: '92,90',
    tag: 'Só Temaki',
    profile: 'combinados',
    items: [
      '2 Temakis Salmão + Cream Cheese',
      '1 Temaki Filadélfia'
    ],
    obs: '3 Temakis Grandes',
    imageType: 'combo_temaki_2'
  },
  {
    id: 'c_tsukuyomi',
    category: 'Combo',
    name: 'Combo Tsukuyomi',
    description: 'Uma ilusão de sabor premium que se torna realidade.',
    price: '94,90',
    tag: 'Premium',
    profile: 'combinados',
    items: [
      '2 Temakis Filadélfia',
      '1 Temaki Salmão Grelhado'
    ],
    obs: '3 Temakis Grandes',
    imageType: 'combo_temaki_3'
  }
];
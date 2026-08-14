import { MenuItem } from '@/types';

export const menuCategories = ['Starters', 'Main Course', 'Dessert'] as const;

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 'starter-1',
    category: 'Starters',
    name: 'Smoked Scallop',
    description: 'Green mango · coconut · kaffir lime',
    price: 'Rp 165K',
    image: '/images/smoked-scallop.png',
  },
  {
    id: 'starter-2',
    category: 'Starters',
    name: 'Crispy Cassava',
    description: 'Fermented chili · aged coconut · herbs',
    price: 'Rp 95K',
    image: '/images/philosophy.png',
  },
  {
    id: 'starter-3',
    category: 'Starters',
    name: 'Forest Mushroom',
    description: 'Black garlic · torch ginger · coconut broth',
    price: 'Rp 125K',
    image: '/images/philosophy.png',
  },

  // Main Course
  {
    id: 'main-1',
    category: 'Main Course',
    name: 'Rendang Noir',
    description: 'Slow-cooked beef · smoked coconut · andaliman',
    price: 'Rp 285K',
    image: '/images/rendang-noir.png',
    isSignature: true,
  },
  {
    id: 'main-2',
    category: 'Main Course',
    name: 'Charred Grouper',
    description: 'Young turmeric · tamarind · coastal herbs',
    price: 'Rp 265K',
    image: '/images/rendang-noir.png',
  },
  {
    id: 'main-3',
    category: 'Main Course',
    name: 'Ember Duck',
    description: 'Fermented black rice · shallot · tamarind glaze',
    price: 'Rp 275K',
    image: '/images/rendang-noir.png',
  },
  {
    id: 'main-4',
    category: 'Main Course',
    name: 'Fire-Roasted Eggplant',
    description: 'Coconut cream · sambal matah · toasted spices',
    price: 'Rp 185K',
    image: '/images/philosophy.png',
  },
  {
    id: 'main-5',
    category: 'Main Course',
    name: 'Sumatran Lamb',
    description: 'Smoked spice jus · cassava · mountain herbs',
    price: 'Rp 295K',
    image: '/images/rendang-noir.png',
  },

  // Dessert
  {
    id: 'dessert-1',
    category: 'Dessert',
    name: 'Coconut Smoke',
    description: 'Young coconut · palm sugar · cacao',
    price: 'Rp 125K',
    image: '/images/philosophy.png',
  },
  {
    id: 'dessert-2',
    category: 'Dessert',
    name: 'Pandan & Rice',
    description: 'Pandan custard · black rice · coconut sorbet',
    price: 'Rp 115K',
    image: '/images/philosophy.png',
  },
  {
    id: 'dessert-3',
    category: 'Dessert',
    name: 'Java Cacao',
    description: 'Dark chocolate · fermented cacao · sea salt',
    price: 'Rp 135K',
    image: '/images/philosophy.png',
  },
];

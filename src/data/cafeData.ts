export type MenuCategory =
  | 'All'
  | 'Shakes & Coffee'
  | 'Burgers & Subs'
  | 'Pizza & Pasta'
  | 'Snacks & Desserts';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  image: string;
  diet: 'Veg' | 'Non-Veg';
  prepNote: string;
  tag?: string;
}

export interface ShowcaseItemSpec {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  description: string;
  notes: string[];
  accentLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  isCroppedHero?: boolean;
  aspectClass: string;
  category: string;
}

export const HERO_STOREFRONT_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-30_at_19.30.44_f73b3929.jpeg';

export const INSTAGRAM_URL = 'https://www.instagram.com/verano.ixg/';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Cafe+Verano+Datta+Krupa+Shukrawar+Peth+Rd+1st+Gate+Tilakwadi+Belagavi+Karnataka+590006';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Shakes & Coffee',
  'Burgers & Subs',
  'Pizza & Pasta',
  'Snacks & Desserts',
];

export const TENDER_COCONUT_SHELL_IMAGE =
  '/src/assets/images/tender_coconut_shell_shake_1798640357904.jpg';
export const KOREAN_BUN_EDITORIAL_IMAGE =
  '/src/assets/images/korean_bun_editorial_1798640359932.jpg';
export const PINK_PASTA_EDITORIAL_IMAGE =
  '/src/assets/images/pink_pasta_editorial_1798640358187.jpg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'tender-coconut-shake',
    name: 'Tender Coconut Shake',
    price: 160,
    category: 'Shakes & Coffee',
    description:
      'Served chilled inside a fresh green tender coconut shell, topped with silky coconut malai and toasted flakes.',
    image: TENDER_COCONUT_SHELL_IMAGE,
    diet: 'Veg',
    prepNote: 'Fresh shell serve',
    tag: 'House Special',
  },
  {
    id: 'chicken-butter-garlic-sub',
    name: 'Chicken Butter Garlic Sub',
    price: 170,
    category: 'Burgers & Subs',
    description:
      'Juicy chicken tossed in rich butter garlic sauce and herbs in a freshly toasted artisan sub.',
    image: '/src/assets/images/chicken_butter_garlic_sub_1798639347456.jpg',
    diet: 'Non-Veg',
    prepNote: 'Toasted to order',
    tag: 'Bestseller',
  },
  {
    id: 'korean-bun',
    name: 'Korean Cream Cheese Bun',
    price: 150,
    category: 'Snacks & Desserts',
    description:
      'Freshly baked golden brioche bun sliced open and loaded with warm savory garlic cream cheese and herbs.',
    image: KOREAN_BUN_EDITORIAL_IMAGE,
    diet: 'Veg',
    prepNote: 'Baked warm',
    tag: 'Signature Bake',
  },
  {
    id: 'veg-pink-sauce-pasta',
    name: 'Veg Pink Sauce Pasta',
    price: 150,
    category: 'Pizza & Pasta',
    description:
      'Creamy, tangy tomato-alfredo fusion penne finished with shaved parmesan, blistered tomatoes, and fresh basil.',
    image: PINK_PASTA_EDITORIAL_IMAGE,
    diet: 'Veg',
    prepNote: 'Served hot',
    tag: 'Crowd Favorite',
  },
  {
    id: 'bbq-chicken-pizza',
    name: 'Barbeque Chicken Pizza',
    price: 268,
    category: 'Pizza & Pasta',
    description:
      'Wood-fired style blistered crust loaded with smoky BBQ chicken, red onion, and mozzarella.',
    image: '/src/assets/images/bbq_chicken_pizza_1798639349603.jpg',
    diet: 'Non-Veg',
    prepNote: '8-inch stone-baked',
  },
  {
    id: 'kitkat-overload-shake',
    name: 'KitKat Overload Shake',
    price: 208,
    category: 'Shakes & Coffee',
    description:
      'Thick chocolate shake blended with crunchy KitKat wafers, ganache drizzle, and whipped cream.',
    image: '/src/assets/images/kitkat_overload_shake_1798639348769.jpg',
    diet: 'Veg',
    prepNote: 'Extra thick',
  },
];

export const SHOWCASE_ITEMS: ShowcaseItemSpec[] = [
  {
    id: 'coconut-shake',
    name: 'Tender Coconut Shake',
    subtitle: 'Fresh Shell Signature',
    price: 160,
    image: TENDER_COCONUT_SHELL_IMAGE,
    description:
      'Hollowed fresh green tender coconut filled to the brim with creamy chilled shake, silky malai ribbons, and toasted coconut.',
    notes: ['Real tender coconut shell', 'Fresh malai crown', 'Natural chilled serve'],
    accentLabel: '01. Chilled Craft',
  },
  {
    id: 'korean-bun',
    name: 'Korean Cream Cheese Bun',
    subtitle: 'Oven-Warm Brioche Bake',
    price: 150,
    image: KOREAN_BUN_EDITORIAL_IMAGE,
    description:
      'Golden-brown brioche scored and brushed with roasted garlic-herb butter, overflowing with velvety melted cream cheese.',
    notes: ['Golden brioche crust', 'Warm garlic cream cheese', 'Fresh chopped herbs'],
    accentLabel: '02. Artisan Bake',
  },
  {
    id: 'pink-pasta',
    name: 'Pink Sauce Pasta',
    subtitle: 'Twilight Comfort Plate',
    price: 150,
    image: PINK_PASTA_EDITORIAL_IMAGE,
    description:
      'Al dente penne cloaked in slow-simmered tomato and roasted garlic alfredo rose sauce, crowned with shaved parmesan and basil.',
    notes: ['Tomato-alfredo rose', 'Shaved parmesan', 'Fresh garden basil'],
    accentLabel: '03. Evening Kitchen',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-exterior',
    title: 'Under the Starlights',
    caption: 'Our glowing twilight patio on Shukrawar Peth Rd, Tilakwadi.',
    image: HERO_STOREFRONT_IMAGE,
    isCroppedHero: true,
    aspectClass: 'aspect-[4/5]',
    category: 'Ambiance',
  },
  {
    id: 'gallery-coconut',
    title: 'Fresh Coconut Shell Ritual',
    caption: 'Chilled tender coconut shake served right inside the green shell with malai.',
    image: TENDER_COCONUT_SHELL_IMAGE,
    aspectClass: 'aspect-[4/3]',
    category: 'Shakes',
  },
  {
    id: 'gallery-korean-bun',
    title: 'Fresh Out of the Oven',
    caption: 'Golden garlic-butter Korean cream cheese buns every evening.',
    image: KOREAN_BUN_EDITORIAL_IMAGE,
    aspectClass: 'aspect-[4/5]',
    category: 'Bakery',
  },
  {
    id: 'gallery-pizza',
    title: 'Smoky Wood-Fired Evenings',
    caption: 'Barbeque Chicken Pizza crafted for sharing at dusk.',
    image: '/src/assets/images/bbq_chicken_pizza_1798639349603.jpg',
    aspectClass: 'aspect-[4/3]',
    category: 'Kitchen',
  },
  {
    id: 'gallery-pasta',
    title: 'Candlelit Pink Sauce Penne',
    caption: 'Rich tomato-alfredo warmth under the string lights.',
    image: PINK_PASTA_EDITORIAL_IMAGE,
    aspectClass: 'aspect-[4/3]',
    category: 'Kitchen',
  },
  {
    id: 'gallery-kitkat',
    title: 'KitKat Overload',
    caption: 'Thick chocolate indulgence poured generously for late-night sweet cravings.',
    image: '/src/assets/images/kitkat_overload_shake_1798639348769.jpg',
    aspectClass: 'aspect-[4/5]',
    category: 'Desserts',
  },
  {
    id: 'gallery-sub',
    title: 'Butter Garlic Perfection',
    caption: 'Warm toasted chicken sub drizzled with herb butter garlic glaze.',
    image: '/src/assets/images/chicken_butter_garlic_sub_1798639347456.jpg',
    aspectClass: 'aspect-[4/3]',
    category: 'Savory',
  },
];

export const CAFE_INFO = {
  name: 'Café Verano',
  tagline: 'Eat | Sip | Repeat',
  instagramHandle: '@verano.ixg',
  address:
    'Shop G-4, Datta Krupa, Besides AK Sports Complex, Shukrawar Peth Rd, 1st Gate, Tilakwadi, Belagavi, Karnataka 590006',
  landmark: 'Near BSC Mall · Opp. Niyaz',
  hours: 'Mon – Sun: 11:00 AM – 11:00 PM',
  features: [
    'Outdoor Starlight Seating',
    'Dine-in & Takeaway',
    'Free Street Parking',
    'Family & Group Friendly',
  ],
};

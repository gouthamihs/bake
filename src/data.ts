import { Product, Review, GalleryItem, AppSettings } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'chocolate-truffle-dream-cup',
    name: 'Chocolate Truffle Dream Cup',
    category: 'Dessert Cup',
    description: 'Smooth chocolate mousse with rich chocolate cake layers topped with chocolate shavings.',
    price: 69,
    ingredients: 'Premium Belgian Dark Chocolate Mousse, Moist Chocolate Sponge Layers, Whipped Cocoa Cream, Swiss Chocolate Shavings',
    isEggless: true,
    isAvailable: true,
    rating: 0,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: 'choco-vanilla-delight',
    name: 'Choco Vanilla Delight',
    category: 'Dessert Cup',
    description: 'Layers of moist chocolate cake and silky vanilla cream swirled with chocolate delight.',
    price: 39,
    ingredients: 'Madagascar Vanilla Bean Custard, Rich Chocolate Sponge Cake, Chocolate Sauce Drizzle, White Chocolate Swirls',
    isEggless: true,
    isAvailable: true,
    rating: 0,
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: 'chocolate-truffle-dream-bowl',
    name: 'Chocolate Truffle Dream Bowl',
    category: 'Dessert Bowl',
    description: 'Rich chocolate mousse with chocolate cake layers topped with chocolate shavings and cocoa dust.',
    price: 159,
    ingredients: 'Belgian Dark Chocolate Mousse, Luxury Chocolate Cake Sponge, Shaved Swiss Chocolate, Premium Dark Cocoa Powder Dust',
    isEggless: true,
    isAvailable: true,
    rating: 0,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  }
];

export const INITIAL_REVIEWS: Review[] = [];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    caption: 'Velvety Chocolate Truffle Cups prepared fresh daily.',
    category: 'cups'
  },
  {
    id: 'g2',
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=600&q=80',
    caption: 'Fudgy Choco Vanilla Delights fresh from the cold bar.',
    category: 'cups'
  },
  {
    id: 'g3',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    caption: 'Our decadent Chocolate Truffle Dream Bowl collection.',
    category: 'cakes'
  },
  {
    id: 'g4',
    image: 'https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&w=600&q=80',
    caption: 'Elegant packaging crafted to keep your treats fresh and beautiful.',
    category: 'packaging'
  }
];

export const INITIAL_SETTINGS: AppSettings = {
  whatsappNumber: '919876543210',
  swiggyLink: 'https://www.swiggy.com',
  zomatoLink: 'https://www.zomato.com',
  instagramLink: 'https://www.instagram.com/moonlitbakes',
  facebookLink: 'https://www.facebook.com/moonlitbakes',
  email: 'order@moonlitbakes.com',
  phone: '+91 98765 43210',
  address: 'B-402, Moonlit Horizon Residency, Sector 15, HSR Layout, Bengaluru, Karnataka 560102',
  workingHours: '11:00 AM - 10:00 PM (Everyday)',
  deliveryType: 'flat',
  flatCharge: 30,
  distanceUnder3kmCharge: 20,
  distanceOver3kmCharge: 40,
  enableFreeDelivery: true,
  freeDeliveryMinAmount: 499
};

export const CATEGORIES = [
  'Dessert Cup',
  'Dessert Bowl'
];

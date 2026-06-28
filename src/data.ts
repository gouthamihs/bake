import { Product, Review, GalleryItem, AppSettings } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Chocolate Truffle Dream Cup',
    category: 'Dessert Cups',
    description: 'Delectable layers of moist dark chocolate sponge and smooth, rich Belgian chocolate ganache, served in an elegant dessert cup.',
    price: 118,
    ingredients: 'Dark Chocolate, Fresh Cream, Wheat Flour, Sugar, Butter, Cocoa Powder',
    isEggless: true,
    isAvailable: true,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: '2',
    name: 'Oreo Cheesecake Cup',
    category: 'Cheesecake',
    description: 'Creamy cold-set cheesecake blended with crushed Oreo cookies, on a buttery biscuit base, topped with whole Oreos.',
    price: 139,
    ingredients: 'Cream Cheese, Oreos, Fresh Cream, Butter, Sugar, Vanilla Extract',
    isEggless: true,
    isAvailable: true,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: '3',
    name: 'Lotus Biscoff Cup',
    category: 'Dessert Cups',
    description: 'An irresistible layered treat with premium Lotus Biscoff spread, whipped white chocolate mousse, and crunchy Biscoff biscuit crumbs.',
    price: 149,
    ingredients: 'Lotus Biscoff Spread & Biscuits, White Chocolate, Fresh Cream, Cream Cheese, Butter',
    isEggless: true,
    isAvailable: true,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: '4',
    name: 'Fudge Brownie Jar',
    category: 'Brownies',
    description: 'Rich, dense, and ultra-fudgy chocolate brownie blocks drenched in luxury milk chocolate sauce, packed beautifully in a glass jar.',
    price: 129,
    ingredients: 'Belgian Cocoa, Chocolate Chips, Butter, Condensed Milk, Wheat Flour',
    isEggless: true,
    isAvailable: true,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: '5',
    name: 'Red Velvet Mousse Cup',
    category: 'Dessert Cups',
    description: 'Vibrant and velvety red velvet cake layers alternating with premium vanilla cream cheese frosting and sweet white chocolate flakes.',
    price: 125,
    ingredients: 'Cream Cheese, Butter, Wheat Flour, Cocoa Powder, Organic Beet Coloring, Sugar',
    isEggless: true,
    isAvailable: true,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: '6',
    name: 'Classic Chocolate Chip Cookie',
    category: 'Cookies',
    description: 'Crisp on the edges, soft and chewy in the center, loaded with generous chunks of Belgian dark and milk chocolate.',
    price: 85,
    ingredients: 'Unsalted Butter, Brown Sugar, Belgian Chocolate Chips, Wheat Flour, Vanilla',
    isEggless: true,
    isAvailable: true,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
    isBestSeller: false
  },
  {
    id: '7',
    name: 'Nutella Stuffed Brownie',
    category: 'Brownies',
    description: 'A luxurious chocolate brownie stuffed with a generous core of creamy Nutella and toasted hazelnuts.',
    price: 145,
    ingredients: 'Nutella, Hazelnuts, Cocoa Powder, Butter, Sugar, Wheat Flour',
    isEggless: true,
    isAvailable: true,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80',
    isBestSeller: false
  },
  {
    id: '8',
    name: 'Red Velvet Rose Cake',
    category: 'Cakes',
    description: 'A miniature luxury cake featuring classic red velvet sponge layered with smooth premium frosting, designed like a beautiful rose.',
    price: 499,
    ingredients: 'Wheat Flour, Sugar, Cocoa Powder, Cream Cheese Frosting, Butter',
    isEggless: true,
    isAvailable: true,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=600&q=80',
    isBestSeller: true
  },
  {
    id: '9',
    name: 'Assorted Macaron Box',
    category: 'Seasonal Specials',
    description: 'A selection of 4 exquisite French macarons in Salted Caramel, Pistachio, Dark Chocolate, and Raspberry flavors.',
    price: 240,
    ingredients: 'Almond Flour, Powdered Sugar, Cream, Fruit Puree, Natural Colors',
    isEggless: false,
    isAvailable: true,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80',
    isBestSeller: false
  },
  {
    id: '10',
    name: 'Triple Chocolate Pastry',
    category: 'Pastries',
    description: 'Indulgent layers of white, milk, and dark chocolate mousse resting on a flourless chocolate cake base.',
    price: 110,
    ingredients: 'Dark Chocolate, Milk Chocolate, White Chocolate, Cream, Butter, Sugar',
    isEggless: true,
    isAvailable: true,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1571115177098-24ec4209350a?auto=format&fit=crop&w=600&q=80',
    isBestSeller: false
  },
  {
    id: '11',
    name: 'Signature Vanilla Cupcake',
    category: 'Cupcakes',
    description: 'Light and airy vanilla cake topped with a perfectly piped swirl of Madagascar vanilla buttercream and edible gold leaf.',
    price: 79,
    ingredients: 'Wheat Flour, Vanilla Beans, Butter, Sugar, Milk, Gold Leaf',
    isEggless: true,
    isAvailable: true,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=600&q=80',
    isBestSeller: false
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Ananya Sharma',
    rating: 5,
    comment: 'The Chocolate Truffle Dream Cup is absolute heaven! Perfectly balanced sweetness and incredibly rich texture. Highly recommend!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    date: '2026-06-15'
  },
  {
    id: '2',
    name: 'Rahul Verma',
    rating: 5,
    comment: 'Moonlit Bakes is my absolute favorite. The Lotus Biscoff Cups are legendary. The packaging is premium and delivery is always on time!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    date: '2026-06-20'
  },
  {
    id: '3',
    name: 'Sneha Patel',
    rating: 5,
    comment: 'Being vegetarian, I love that they have so many 100% eggless options. The Oreo Cheesecake Cup is creamy, crunchy, and absolutely delicious.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    date: '2026-06-25'
  },
  {
    id: '4',
    name: 'Vikram Malhotra',
    rating: 5,
    comment: 'Super fast ordering process on WhatsApp. The Fudge Brownie Jar was rich, soft, and so chocolatey. Will definitely order again!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    date: '2026-06-27'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    caption: 'Velvety Chocolate Truffle Cups prepared fresh daily.',
    category: 'cups'
  },
  {
    id: 'g2',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    caption: 'Fudgy Brownies straight out of the baking oven.',
    category: 'brownies'
  },
  {
    id: 'g3',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
    caption: 'Chewy cookies loaded with rich premium chocolate chips.',
    category: 'cookies'
  },
  {
    id: 'g4',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=600&q=80',
    caption: 'Custom designer celebration cakes crafted with passion.',
    category: 'cakes'
  },
  {
    id: 'g5',
    image: 'https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&w=600&q=80',
    caption: 'Elegant packaging crafted to keep your treats fresh and beautiful.',
    category: 'packaging'
  },
  {
    id: 'g6',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
    caption: 'Whisking premium Belgian cocoa powder with organic butter.',
    category: 'bts'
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
  workingHours: '11:00 AM - 10:00 PM (Everyday)'
};

export const CATEGORIES = [
  'Dessert Cups',
  'Brownies',
  'Cookies',
  'Pastries',
  'Cakes',
  'Cupcakes',
  'Cheesecake',
  'Seasonal Specials'
];

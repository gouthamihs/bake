export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  ingredients: string;
  isEggless: boolean;
  isAvailable: boolean;
  rating: number;
  image: string;
  isBestSeller?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  caption: string;
  category: 'cups' | 'brownies' | 'cookies' | 'cakes' | 'packaging' | 'bts';
}

export interface AppSettings {
  whatsappNumber: string;
  swiggyLink: string;
  zomatoLink: string;
  instagramLink: string;
  facebookLink: string;
  email: string;
  phone: string;
  address: string;
  workingHours: string;
}

export type ActivePage = 'home' | 'menu' | 'admin';

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  ingredients: string;
  isEggless: boolean;
  isAvailable: boolean;
  rating: number; // dynamically computed
  image: string;
  isBestSeller?: boolean;
}

export interface Review {
  id: string;
  productId: string; // Associated product ID
  name: string;
  rating: number; // 1-5
  comment: string;
  avatar?: string;
  photo?: string; // Optional user-uploaded image (data URL)
  date: string;
  isHidden?: boolean; // Admin hide toggle
  isApproved?: boolean; // Optional approval status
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
  mapsLink?: string;
  workingHours: string;
  
  // Custom Delivery Settings
  deliveryType: 'flat' | 'distance' | 'free_all';
  flatCharge: number;
  distanceUnder3kmCharge: number;
  distanceOver3kmCharge: number;
  enableFreeDelivery: boolean;
  freeDeliveryMinAmount: number;
}

export interface OrderDetails {
  customerName: string;
  phone: string;
  deliveryAddress: string;
  landmark: string;
  pincode: string;
  distanceOption?: 'under3' | 'over3';
  specialInstructions?: string;
}

export type ActivePage = 'home' | 'menu' | 'product-detail' | 'order-summary';

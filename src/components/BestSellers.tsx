import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Heart, MessageSquareCode, Plus, Minus, CheckCircle, Leaf } from 'lucide-react';
import { Product, AppSettings, Review } from '../types';
import ProductCard from './ProductCard';

interface BestSellersProps {
  products: Product[];
  reviews: Review[];
  settings: AppSettings;
  onProductClick: (product: Product) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onOrderNow: (product: Product, quantity: number) => void;
}

export default function BestSellers({
  products,
  reviews,
  settings,
  onProductClick,
  wishlist,
  toggleWishlist,
  onAddToCart,
  onOrderNow
}: BestSellersProps) {
  // Local quantity state per product ID
  const [quantities, setQuantities] = useState<{ [id: string]: number }>({});

  const bestSellers = products.filter(p => p.isBestSeller);

  const getQuantity = (id: string) => quantities[id] || 1;

  const handleIncrement = (id: string) => {
    setQuantities(prev => ({ ...prev, [id]: getQuantity(id) + 1 }));
  };

  const handleDecrement = (id: string) => {
    const current = getQuantity(id);
    if (current > 1) {
      setQuantities(prev => ({ ...prev, [id]: current - 1 }));
    }
  };

  const handleDirectWhatsApp = (product: Product) => {
    const qty = getQuantity(product.id);
    const totalPrice = product.price * qty;
    
    const message = `Hi Moonlit Bakes,\n\nI'd like to place an order!\n\n*Product:* ${product.name}\n*Quantity:* ${qty}\n*Price:* ₹${product.price} each (Total: ₹${totalPrice})\n\n*Name:*\n*Address:*\n\nPlease confirm my order. Thank you!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="py-20 bg-[#FFF5EA] dark:bg-[#1C1209]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-16 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            Customer Favorites
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            Our Moonlit Best Sellers
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm">
            Our most popular, highly recommended gourmet treats hand-selected for your luxury experience.
          </p>
        </div>

        {/* Best Sellers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              reviews={reviews}
              onAddToCart={onAddToCart}
              onOrderNow={onOrderNow}
              onViewDetails={(id) => onProductClick(product)}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

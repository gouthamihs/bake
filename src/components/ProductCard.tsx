import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Plus, Minus, Star, ShoppingBag, Eye } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  reviews: Review[];
  onAddToCart: (product: Product, qty: number) => void;
  onOrderNow: (product: Product, qty: number) => void;
  onViewDetails: (productId: string) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
}

export default function ProductCard({
  product,
  reviews,
  onAddToCart,
  onOrderNow,
  onViewDetails,
  wishlist,
  toggleWishlist
}: ProductCardProps) {
  const [qty, setQty] = useState(1);

  // Filter reviews for this product that are not hidden
  const productReviews = reviews.filter(r => r.productId === product.id && !r.isHidden);
  
  // Calculate average rating
  const totalReviews = productReviews.length;
  const averageRating = totalReviews > 0
    ? Number((productReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1))
    : 0;

  const handleIncrement = () => setQty(prev => prev + 1);
  const handleDecrement = () => setQty(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <motion.div
      layout
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="bg-brand-card dark:bg-[#1C1209] rounded-3xl overflow-hidden border border-[#F7E7D3]/60 dark:border-stone-800 shadow-[0_4px_12px_rgba(90,58,34,0.04)] hover:shadow-[0_8px_24px_rgba(90,58,34,0.08)] transition-all flex flex-col group h-full text-left"
    >
      {/* Product Image Wrapper */}
      <div 
        onClick={() => onViewDetails(product.id)}
        className="h-52 overflow-hidden relative cursor-pointer group-hover:opacity-95 transition-opacity"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Dynamic Overlays / Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isEggless && (
            <div className="bg-emerald-600/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
              {/* Indian Veg Icon Dot */}
              <div className="w-2.5 h-2.5 border border-white flex items-center justify-center shrink-0">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <span>Eggless</span>
            </div>
          )}
          {!product.isAvailable && (
            <span className="bg-red-600/95 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">
              Sold Out
            </span>
          )}
        </div>

        {/* Floating Quick view overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-white/90 text-brand-text px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md">
            <Eye size={14} />
            View Dessert Details
          </span>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Category & Dynamic Rating row */}
          <div className="flex justify-between items-center mb-1 text-[10px] uppercase font-bold tracking-widest text-brand-accent">
            <span>{product.category}</span>
            <span className="flex items-center gap-1 text-amber-500 font-sans">
              {totalReviews > 0 ? (
                <>
                  <Star size={11} className="fill-amber-500" />
                  <span>{averageRating} ({totalReviews} {totalReviews === 1 ? 'Review' : 'Reviews'})</span>
                </>
              ) : (
                <span className="text-brand-text/50 dark:text-amber-100/50 normal-case tracking-normal">⭐ No ratings yet</span>
              )}
            </span>
          </div>

          {/* Title & Short Desc */}
          <h3 
            onClick={() => onViewDetails(product.id)}
            className="font-serif text-lg font-bold text-brand-text dark:text-amber-50 hover:text-brand-accent transition-colors cursor-pointer line-clamp-1 leading-tight"
          >
            {product.name}
          </h3>
          <p className="font-sans text-xs text-brand-text/70 dark:text-amber-100/70 mt-2 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price, Quantity & Add to Cart Controls */}
        <div className="space-y-4 pt-4 border-t border-[#F7E7D3]/40 dark:border-stone-800/60">
          <div className="flex justify-between items-center">
            <span className="font-sans text-xl font-extrabold text-brand-primary dark:text-brand-accent">
              ₹{product.price}
            </span>

            {/* Quantity Controls */}
            {product.isAvailable && (
              <div className="flex items-center border border-brand-primary/10 dark:border-stone-800 bg-[#FFF9F2] dark:bg-stone-900 rounded-lg overflow-hidden scale-90">
                <button
                  onClick={handleDecrement}
                  className="px-2 py-1 hover:bg-[#F7E7D3]/40 text-brand-text dark:text-amber-100 transition-colors"
                >
                  <Minus size={11} />
                </button>
                <span className="px-3 py-1 font-mono text-xs font-bold text-brand-primary dark:text-brand-accent">
                  {qty}
                </span>
                <button
                  onClick={handleIncrement}
                  className="px-2 py-1 hover:bg-[#F7E7D3]/40 text-brand-text dark:text-amber-100 transition-colors"
                >
                  <Plus size={11} />
                </button>
              </div>
            )}
          </div>

          {/* Quick Buttons Grid */}
          <div className="grid grid-cols-2 gap-2 text-center">
            <button
              onClick={() => {
                onAddToCart(product, qty);
                setQty(1);
              }}
              disabled={!product.isAvailable}
              className="bg-white dark:bg-stone-950 hover:bg-[#F7E7D3]/30 disabled:opacity-40 disabled:hover:bg-white text-brand-text dark:text-amber-100 border border-[#F7E7D3] dark:border-stone-800 py-2.5 rounded-xl font-sans text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1"
            >
              <ShoppingBag size={11} />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={() => {
                onOrderNow(product, qty);
                setQty(1);
              }}
              disabled={!product.isAvailable}
              className="bg-brand-primary hover:bg-brand-accent text-white py-2.5 rounded-xl font-sans text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

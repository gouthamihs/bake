import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Leaf, Heart, Plus, Minus, Star, ShieldCheck } from 'lucide-react';
import { Product, AppSettings } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  settings: AppSettings;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export default function ProductModal({
  product,
  onClose,
  settings,
  wishlist,
  toggleWishlist,
  onAddToCart
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isFavorite = wishlist.includes(product.id);

  const handleWhatsAppOrder = () => {
    const totalPrice = product.price * quantity;
    const message = `Hi Moonlit Bakes,\n\nI'd like to place an order from your beautiful website!\n\n*Product:* ${product.name}\n*Quantity:* ${quantity}\n*Price:* ₹${product.price} each (Total: ₹${totalPrice})\n\n*Name:*\n*Address:*\n\nPlease confirm my order. Thank you!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#3B2A20]/75 dark:bg-black/85 backdrop-blur-sm"
        />

        {/* Modal content box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-[#FFF9F2] dark:bg-[#120B06] rounded-3xl overflow-hidden shadow-2xl border border-brand-secondary/80 dark:border-stone-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-[#FFF9F2]/80 hover:bg-[#FFF9F2] dark:bg-stone-900/80 dark:hover:bg-stone-900 text-brand-text dark:text-amber-100 p-2 rounded-full shadow-md z-20 transition-all duration-300 active:scale-90 cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Left Column: Product Image */}
          <div className="relative h-64 md:h-full min-h-[300px] md:min-h-[450px] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Soft dark shadow gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            
            <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
              {product.isEggless && (
                <span className="bg-emerald-600/95 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
                  <Leaf size={12} className="fill-white" />
                  <span>Eggless</span>
                </span>
              )}
              {product.isBestSeller && (
                <span className="bg-brand-accent/95 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                  Customer Favorite
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Details & Ordering */}
          <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6 text-left">
            <div>
              {/* Category */}
              <span className="text-xs font-bold text-brand-accent dark:text-amber-300 font-sans uppercase tracking-widest block mb-1">
                {product.category}
              </span>

              {/* Title & Price */}
              <div className="flex justify-between items-start gap-4">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-text dark:text-amber-50 leading-tight">
                  {product.name}
                </h3>
                <span className="font-sans text-2xl font-extrabold text-brand-primary dark:text-brand-accent shrink-0 mt-1">
                  ₹{product.price}
                </span>
              </div>

              {/* Star Ratings & Availability */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'fill-amber-500' : ''}
                    />
                  ))}
                  <span className="font-sans text-xs font-bold text-brand-text/70 dark:text-amber-100/70 ml-1 mt-0.5">
                    {product.rating.toFixed(1)}
                  </span>
                </div>
                
                <span className="text-xs text-brand-text/30 dark:text-amber-100/30">|</span>
                
                <span className={`text-xs font-semibold uppercase tracking-wider font-sans ${
                  product.isAvailable ? 'text-emerald-600' : 'text-red-500'
                }`}>
                  {product.isAvailable ? '● Baker Active (In Stock)' : '○ Temporarily Sold Out'}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-brand-secondary/40 dark:border-stone-800/60 my-5" />

              {/* Description */}
              <div className="space-y-4 font-sans text-xs sm:text-sm text-brand-text/80 dark:text-amber-100/80 leading-relaxed">
                <div>
                  <h4 className="font-serif font-bold text-brand-text dark:text-amber-100 text-sm sm:text-base mb-1">The Baker's Description</h4>
                  <p>{product.description}</p>
                </div>

                {/* Ingredients & Allergens */}
                <div className="bg-[#FFF5EA]/60 dark:bg-stone-900/40 border border-brand-secondary/50 dark:border-stone-800/80 p-4 rounded-xl space-y-1 mt-4">
                  <h4 className="font-serif font-semibold text-brand-primary dark:text-brand-accent text-xs tracking-wider uppercase">Key Ingredients</h4>
                  <p className="text-xs italic text-brand-text/70 dark:text-amber-100/70">
                    {product.ingredients}
                  </p>
                </div>
              </div>
            </div>

            {/* Ordering and Cart section */}
            <div className="space-y-4 pt-4 border-t border-brand-secondary/40 dark:border-stone-800/60">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-600" />
                  <span className="text-xs font-medium text-brand-text/60 dark:text-amber-100/60 font-sans">
                    Guaranteed Fresh & Sanitized
                  </span>
                </div>

                {/* Quantity selector */}
                <div className="flex items-center border border-brand-primary/20 dark:border-stone-700 bg-[#FFF9F2] dark:bg-stone-900 rounded-xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                    className="px-3.5 py-2 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-2 font-mono text-sm font-bold text-brand-primary dark:text-brand-accent">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-2 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Order Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  disabled={!product.isAvailable}
                  className="bg-[#FFF9F2] dark:bg-[#1C1209] hover:bg-brand-secondary dark:hover:bg-[#2A1D13] disabled:bg-stone-100 disabled:text-stone-400 text-brand-primary dark:text-amber-100 border border-brand-primary/20 hover:border-brand-accent py-4 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  Add To Order Cart
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  disabled={!product.isAvailable}
                  className="bg-brand-primary hover:bg-brand-accent disabled:bg-stone-300 disabled:text-stone-500 text-white py-4 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  <span>WhatsApp Buy</span>
                </button>
              </div>

              {/* Wishlist and Back to Menu triggers */}
              <div className="flex justify-between items-center text-xs text-brand-text/60 dark:text-amber-100/60 font-sans pt-1">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="flex items-center gap-1.5 hover:text-brand-accent transition-colors cursor-pointer"
                >
                  <Heart size={14} className={isFavorite ? 'fill-rose-600 text-rose-600' : ''} />
                  <span>{isFavorite ? 'In Wishlist' : 'Add to Wishlist'}</span>
                </button>
                
                <button
                  onClick={onClose}
                  className="hover:underline hover:text-brand-accent transition-colors cursor-pointer"
                >
                  Back to Dessert Menu
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Heart, MessageSquareCode, Plus, Minus, CheckCircle, Leaf } from 'lucide-react';
import { Product, AppSettings } from '../types';

interface BestSellersProps {
  products: Product[];
  settings: AppSettings;
  onProductClick: (product: Product) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function BestSellers({
  products,
  settings,
  onProductClick,
  wishlist,
  toggleWishlist,
  onAddToCart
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
          {bestSellers.map((product, idx) => {
            const isFavorite = wishlist.includes(product.id);
            const qty = getQuantity(product.id);

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-brand-card dark:bg-[#120B06] rounded-3xl overflow-hidden border border-brand-secondary hover:border-brand-accent dark:border-stone-800 transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col group relative"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => onProductClick(product)}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Overlay background for image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Eggless/Veg Badge */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    {product.isEggless && (
                      <span className="bg-emerald-600/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase flex items-center gap-1 shadow-sm">
                        <Leaf size={10} className="fill-white" />
                        <span>Eggless</span>
                      </span>
                    )}
                    <span className="bg-brand-accent/90 backdrop-blur-sm text-[#FFF9F2] px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase shadow-sm">
                      Best Seller
                    </span>
                  </div>

                  {/* Favorite Toggle Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className="absolute top-4 right-4 bg-white/80 hover:bg-white text-rose-600 p-2.5 rounded-full shadow-md backdrop-blur-sm active:scale-95 transition-all duration-300 z-10"
                    aria-label="Add to Wishlist"
                  >
                    <Heart size={16} className={isFavorite ? 'fill-rose-600' : ''} />
                  </button>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  {/* Rating, Name & Price */}
                  <div>
                    <div className="flex justify-between items-start">
                      <button
                        onClick={() => onProductClick(product)}
                        className="text-left font-serif text-xl font-bold text-brand-text dark:text-amber-50 hover:text-brand-accent transition-colors duration-300"
                      >
                        {product.name}
                      </button>
                      <span className="font-sans text-xl font-bold text-brand-primary dark:text-brand-accent ml-2 shrink-0">
                        ₹{product.price}
                      </span>
                    </div>

                    {/* Star ratings */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="flex text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < Math.floor(product.rating) ? 'fill-amber-500' : ''}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-brand-text/60 dark:text-amber-100/60 mt-0.5">
                        {product.rating.toFixed(1)} (Based on reviews)
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-brand-text/70 dark:text-amber-100/70 mt-3 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* Actions & Quantity Selector */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold text-brand-text/60 dark:text-amber-100/60 font-sans">
                        Select Quantity
                      </span>
                      
                      {/* Plus/Minus quantity container */}
                      <div className="flex items-center border border-brand-primary/20 dark:border-stone-700 bg-[#FFF9F2] dark:bg-stone-900 rounded-lg overflow-hidden">
                        <button
                          onClick={() => handleDecrement(product.id)}
                          className="px-2.5 py-1 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100 transition-colors"
                          aria-label="Decrease Quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 py-1 font-mono text-sm font-semibold text-brand-primary dark:text-brand-accent">
                          {qty}
                        </span>
                        <button
                          onClick={() => handleIncrement(product.id)}
                          className="px-2.5 py-1 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100 transition-colors"
                          aria-label="Increase Quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {/* Add to Cart button */}
                      <button
                        onClick={() => {
                          onAddToCart(product, qty);
                          // Reset qty back to 1
                          setQuantities(prev => ({ ...prev, [product.id]: 1 }));
                        }}
                        className="bg-[#FFF9F2] dark:bg-[#2A1D13] hover:bg-brand-secondary dark:hover:bg-[#3B2A20] text-brand-primary dark:text-amber-100 border border-brand-primary/30 py-2.5 rounded-xl font-sans text-xs font-semibold tracking-wider transition-all duration-300 hover:shadow-sm active:scale-95 cursor-pointer"
                      >
                        Add to Order
                      </button>

                      {/* WhatsApp Direct */}
                      <button
                        onClick={() => handleDirectWhatsApp(product)}
                        className="bg-brand-primary hover:bg-brand-accent text-white py-2.5 rounded-xl font-sans text-xs font-semibold tracking-wider transition-all duration-300 hover:shadow-md flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
                      >
                        <span>WhatsApp Buy</span>
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

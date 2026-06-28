import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Leaf, Star, HelpCircle, Heart, Plus, Minus, Send, CheckCircle2 } from 'lucide-react';
import { Product, AppSettings } from '../types';
import { CATEGORIES } from '../data';

interface MenuViewProps {
  products: Product[];
  settings: AppSettings;
  onProductClick: (product: Product) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty: number) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function MenuView({
  products,
  settings,
  onProductClick,
  wishlist,
  toggleWishlist,
  onAddToCart,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery
}: MenuViewProps) {
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceRange, setPriceRange] = useState<number>(600);
  const [quantities, setQuantities] = useState<{ [id: string]: number }>({});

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

  const handleWhatsAppOrder = (product: Product) => {
    const qty = getQuantity(product.id);
    const totalPrice = product.price * qty;
    
    const message = `Hi Moonlit Bakes,\n\nI'd like to place an order!\n\n*Product:* ${product.name}\n*Quantity:* ${qty}\n*Price:* ₹${product.price} each (Total: ₹${totalPrice})\n\n*Name:*\n*Address:*\n\nPlease confirm my order. Thank you!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesIngredients = product.ingredients.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCategory && !matchesIngredients) {
          return false;
        }
      }
      // Eggless filter
      if (egglessOnly && !product.isEggless) {
        return false;
      }
      // Availability filter
      if (inStockOnly && !product.isAvailable) {
        return false;
      }
      // Price filter
      if (product.price > priceRange) {
        return false;
      }
      return true;
    });
  }, [products, selectedCategory, searchQuery, egglessOnly, inStockOnly, priceRange]);

  return (
    <section className="py-24 bg-[#FFF9F2] dark:bg-[#120B06] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page title */}
        <div className="space-y-3 mb-12 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-xs font-bold uppercase tracking-widest">
            Handcrafted Menu
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-brand-text dark:text-amber-50">
            The Moonlit Confectionery
          </h1>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm mt-3">
            Search desserts, filter by chocolate density, check availability, and purchase immediately using WhatsApp.
          </p>
        </div>

        {/* Master layout split: Filters on left (desktop), items on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: Filters */}
          <div className="lg:col-span-3 space-y-8 bg-brand-card dark:bg-[#1C1209] p-6 rounded-2xl border border-brand-secondary dark:border-stone-800 shadow-sm">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brand-secondary/40 dark:border-stone-800 pb-3">
              <span className="font-serif text-lg font-bold text-brand-text dark:text-amber-50 flex items-center gap-1.5">
                <SlidersHorizontal size={16} className="text-brand-accent" />
                <span>Filters</span>
              </span>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setEgglessOnly(false);
                  setInStockOnly(false);
                  setPriceRange(600);
                }}
                className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-accent hover:underline cursor-pointer"
              >
                Reset All
              </button>
            </div>

            {/* Live Search */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans block">
                Instant Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Biscoff, Cheesecake"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-[#FFF9F2] dark:bg-stone-900 border border-brand-primary/15 dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-sm dark:text-white"
                />
                <Search size={14} className="absolute left-3 top-3.5 text-brand-text/40 dark:text-amber-100/40" />
              </div>
            </div>

            {/* Category selection */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans block">
                Categories
              </label>
              <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg text-left whitespace-nowrap transition-colors cursor-pointer w-full ${
                    selectedCategory === 'All'
                      ? 'bg-brand-primary text-white'
                      : 'bg-[#FFF9F2] dark:bg-stone-900 text-brand-text dark:text-amber-100/80 hover:bg-brand-secondary/40'
                  }`}
                >
                  All Categories ({products.length})
                </button>
                {CATEGORIES.map(cat => {
                  const count = products.filter(p => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg text-left whitespace-nowrap transition-colors cursor-pointer w-full ${
                        selectedCategory === cat
                          ? 'bg-brand-primary text-white'
                          : 'bg-[#FFF9F2] dark:bg-stone-900 text-brand-text dark:text-amber-100/80 hover:bg-brand-secondary/40'
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Toggle checkboxes */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans block">
                Dietary & Status
              </label>
              
              <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-brand-text/80 dark:text-amber-100/80 font-sans">
                <input
                  type="checkbox"
                  checked={egglessOnly}
                  onChange={(e) => setEgglessOnly(e.target.checked)}
                  className="h-4 w-4 text-brand-primary border-brand-primary/20 rounded focus:ring-brand-accent"
                />
                <Leaf size={12} className="text-emerald-600 shrink-0" />
                <span>100% Eggless Only</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-brand-text/80 dark:text-amber-100/80 font-sans">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 text-brand-primary border-brand-primary/20 rounded focus:ring-brand-accent"
                />
                <span>In Stock & Ready Only</span>
              </label>
            </div>

            {/* Slider for Price Range */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-brand-text/80 dark:text-amber-100/80 font-sans">
                <span>Max Price</span>
                <span className="text-brand-primary dark:text-brand-accent">₹{priceRange}</span>
              </div>
              <input
                type="range"
                min={70}
                max={600}
                step={10}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
              <div className="flex justify-between text-[10px] text-brand-text/40 dark:text-amber-100/40 font-semibold font-sans">
                <span>₹70</span>
                <span>₹600</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Product Catalog Grid */}
          <div className="lg:col-span-9 space-y-6">
            
            <div className="flex justify-between items-center border-b border-brand-secondary/30 dark:border-stone-800 pb-3 text-xs font-semibold text-brand-text/60 dark:text-amber-100/60 font-sans">
              <span>Showing {filteredProducts.length} premium baking items</span>
              <span>Sorted by Popularity</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-brand-card dark:bg-[#1C1209] rounded-2xl p-12 text-center space-y-4 border border-brand-secondary/40 dark:border-stone-800/60">
                <SlidersHorizontal size={40} className="mx-auto text-brand-accent/50" />
                <h3 className="font-serif text-xl font-bold text-brand-text dark:text-amber-50">No Desserts Match Filters</h3>
                <p className="font-sans text-xs sm:text-sm text-brand-text/60 dark:text-amber-100/60 max-w-sm mx-auto">
                  Try adjusting your price range, searching for a different keyword, or resetting category selections to find items.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                    setEgglessOnly(false);
                    setInStockOnly(false);
                    setPriceRange(600);
                  }}
                  className="bg-brand-primary text-white text-xs font-semibold px-4 py-2 rounded-xl uppercase tracking-wider"
                >
                  Reset Active Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isFavorite = wishlist.includes(product.id);
                  const qty = getQuantity(product.id);

                  return (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="bg-brand-card dark:bg-[#120B06] rounded-2xl overflow-hidden border border-brand-secondary/60 hover:border-brand-accent dark:border-stone-800 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col group relative"
                    >
                      {/* Image block */}
                      <div className="h-52 overflow-hidden relative cursor-pointer" onClick={() => onProductClick(product)}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Veg badge overlay */}
                        <div className="absolute top-3 left-3 flex gap-1.5">
                          {product.isEggless && (
                            <span className="bg-emerald-600/95 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-0.5">
                              <Leaf size={8} className="fill-white" />
                              <span>Eggless</span>
                            </span>
                          )}
                          {!product.isAvailable && (
                            <span className="bg-red-600/90 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                              Sold Out
                            </span>
                          )}
                        </div>

                        {/* Favorite button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product.id);
                          }}
                          className="absolute top-3 right-3 bg-white/90 p-2 rounded-full text-rose-600 shadow-md backdrop-blur-sm hover:bg-white active:scale-95 transition-all z-10"
                        >
                          <Heart size={14} className={isFavorite ? 'fill-rose-600' : ''} />
                        </button>
                      </div>

                      {/* Content block */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h3
                              onClick={() => onProductClick(product)}
                              className="font-serif text-base sm:text-lg font-bold text-brand-text dark:text-amber-50 hover:text-brand-accent transition-colors duration-300 cursor-pointer line-clamp-1"
                            >
                              {product.name}
                            </h3>
                            <span className="font-sans text-base font-extrabold text-brand-primary dark:text-brand-accent shrink-0">
                              ₹{product.price}
                            </span>
                          </div>

                          <p className="font-sans text-xs text-brand-text/70 dark:text-amber-100/75 mt-2 line-clamp-2 leading-relaxed">
                            {product.description}
                          </p>
                        </div>

                        {/* Quantity and WhatsApp direct buttons */}
                        <div className="space-y-3 pt-1 border-t border-brand-secondary/30 dark:border-stone-800/40">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold text-brand-text/50 dark:text-amber-100/50 uppercase tracking-widest">
                              Quantity
                            </span>

                            {/* Quantity buttons */}
                            <div className="flex items-center border border-brand-primary/10 dark:border-stone-800 bg-[#FFF9F2] dark:bg-stone-900 rounded-md overflow-hidden shrink-0">
                              <button
                                onClick={() => handleDecrement(product.id)}
                                className="px-2 py-0.5 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="px-2.5 py-0.5 font-mono text-xs font-bold text-brand-primary dark:text-brand-accent">
                                {qty}
                              </span>
                              <button
                                onClick={() => handleIncrement(product.id)}
                                className="px-2 py-0.5 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100"
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              onClick={() => {
                                onAddToCart(product, qty);
                                setQuantities(prev => ({ ...prev, [product.id]: 1 }));
                              }}
                              disabled={!product.isAvailable}
                              className="bg-[#FFFBF7] dark:bg-[#1A110B] hover:bg-brand-secondary/40 disabled:bg-stone-100 disabled:text-stone-400 border border-brand-primary/20 py-2 rounded-lg font-sans text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-brand-text dark:text-amber-100"
                            >
                              Add to Order
                            </button>
                            <button
                              onClick={() => handleWhatsAppOrder(product)}
                              disabled={!product.isAvailable}
                              className="bg-brand-primary hover:bg-brand-accent disabled:bg-stone-300 text-[#FFF9F2] py-2 rounded-lg font-sans text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <span>WhatsApp</span>
                            </button>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

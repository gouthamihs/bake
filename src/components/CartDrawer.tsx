import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, Send, CreditCard, Heart } from 'lucide-react';
import { Product, AppSettings } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: { [productId: string]: number };
  products: Product[];
  onUpdateCartQty: (productId: string, qty: number) => void;
  onRemoveFromCart: (productId: string) => void;
  settings: AppSettings;
  onProceedToCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  products,
  onUpdateCartQty,
  onRemoveFromCart,
  settings,
  onProceedToCheckout
}: CartDrawerProps) {
  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find(p => p.id === id);
      return { product, qty };
    })
    .filter((item): item is { product: Product; qty: number } => !!item.product);

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  // Dynamic delivery helper for drawer display
  const grandTotal = subtotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#3B2A20]/60 dark:bg-black/80 backdrop-blur-sm"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            {/* Sliding Drawer Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
              className="w-screen max-w-md bg-[#FFF9F2] dark:bg-[#120B06] border-l border-brand-secondary/80 dark:border-stone-800 shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-brand-secondary/40 dark:border-stone-800/60 flex items-center justify-between text-left">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag size={22} className="text-brand-primary dark:text-brand-accent" />
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-text dark:text-amber-50">
                      Your Dessert Box
                    </h3>
                    <p className="text-[10px] sm:text-xs text-brand-text/50 dark:text-amber-100/50 mt-0.5">
                      Add treats to your box for a single WhatsApp order.
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 hover:bg-brand-secondary/40 dark:hover:bg-stone-900 rounded-full text-brand-text dark:text-amber-100 transition-colors cursor-pointer"
                  aria-label="Close cart drawer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="bg-[#FFF5EA] dark:bg-[#1C1209] p-5 rounded-full text-brand-accent">
                      <ShoppingBag size={36} className="opacity-80" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-brand-text dark:text-amber-100">
                        Your Dessert Box is Empty
                      </h4>
                      <p className="font-sans text-xs text-brand-text/60 dark:text-amber-100/60 max-w-xs mx-auto mt-1">
                        Browse our delicious premium cakes, cookies, and layered mousse cups to add treats to your box.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="bg-brand-primary text-[#FFF9F2] text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-brand-accent transition-all cursor-pointer shadow-sm active:scale-95"
                    >
                      Explore Menu
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map(({ product, qty }) => (
                      <div
                        key={product.id}
                        className="bg-brand-card dark:bg-[#1C1209] p-4 rounded-2xl border border-brand-secondary/40 dark:border-stone-800/80 flex gap-4 text-left relative"
                      >
                        {/* Image */}
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl shadow-sm shrink-0"
                          referrerPolicy="no-referrer"
                        />

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-bold text-brand-accent dark:text-amber-300 font-sans uppercase">
                              {product.category}
                            </span>
                            <h4 className="font-serif text-sm sm:text-base font-bold text-brand-text dark:text-amber-100 leading-tight">
                              {product.name}
                            </h4>
                            <p className="font-sans text-xs font-bold text-brand-primary dark:text-brand-accent mt-1">
                              ₹{product.price} each
                            </p>
                          </div>

                          {/* Item Quantity Controls */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-brand-primary/10 dark:border-stone-800 bg-[#FFF9F2] dark:bg-stone-900 rounded-lg overflow-hidden scale-90">
                              <button
                                onClick={() => qty > 1 && onUpdateCartQty(product.id, qty - 1)}
                                className="px-2 py-0.5 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="px-2.5 py-0.5 font-mono text-xs font-bold text-brand-primary dark:text-brand-accent">
                                {qty}
                              </span>
                              <button
                                onClick={() => onUpdateCartQty(product.id, qty + 1)}
                                className="px-2 py-0.5 hover:bg-brand-secondary/40 text-brand-text dark:text-amber-100"
                                aria-label="Increase quantity"
                              >
                                <Plus size={11} />
                              </button>
                            </div>

                            {/* Total price for individual item */}
                            <span className="font-sans text-sm font-bold text-brand-text dark:text-amber-50">
                              ₹{product.price * qty}
                            </span>
                          </div>
                        </div>

                        {/* Remove item button */}
                        <button
                          onClick={() => onRemoveFromCart(product.id)}
                          className="absolute top-3 right-3 text-brand-text/30 dark:text-amber-100/30 hover:text-red-500 transition-colors cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer summary */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-brand-secondary/40 dark:border-stone-800/60 space-y-4 bg-[#FFFBF7] dark:bg-stone-950/20 text-left">
                  {/* Delivery Charges Highlight box */}
                  <div className="bg-amber-50 dark:bg-[#20150d] border border-brand-accent/30 dark:border-brand-accent/20 rounded-xl p-3 flex gap-2 text-[11px] sm:text-xs leading-relaxed text-brand-text dark:text-amber-100/90 font-sans">
                    <span className="text-sm shrink-0">📍</span>
                    <div>
                      <p className="font-bold font-serif text-brand-primary dark:text-brand-accent">Delivery Charges</p>
                      <p className="text-brand-text/70 dark:text-amber-100/70">
                        Delivery charges will be shared on WhatsApp based on your delivery location.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 font-sans text-xs sm:text-sm text-brand-text/80 dark:text-amber-100/80">
                    <div className="flex justify-between">
                      <span>Bake subtotal:</span>
                      <span className="font-medium text-brand-text dark:text-amber-50">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Packaging:</span>
                      <span className="text-emerald-600 font-semibold uppercase text-[10px] tracking-wider mt-0.5">★ Complimentary Luxe Wrap</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery charge:</span>
                      <span className="text-brand-primary dark:text-brand-accent font-semibold text-[11px] text-right">
                        Will be shared on WhatsApp after confirming your delivery location.
                      </span>
                    </div>
                    <div className="h-px bg-brand-secondary/30 dark:border-stone-800/60 my-2" />
                    <div className="flex justify-between items-center text-base font-bold text-brand-text dark:text-amber-50">
                      <span>Total Sum:</span>
                      <span className="text-brand-primary dark:text-brand-accent font-extrabold text-xl font-sans">₹{grandTotal}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={onProceedToCheckout}
                      className="w-full bg-brand-primary hover:bg-brand-accent text-white font-sans text-xs font-bold uppercase tracking-wider py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                    >
                      <CreditCard size={14} />
                      <span>Proceed to Checkout</span>
                    </button>
                    
                    <button
                      onClick={onClose}
                      className="w-full text-center text-xs font-semibold text-brand-text/60 dark:text-amber-100/60 hover:underline py-1 block cursor-pointer"
                    >
                      Continue Browsing Menu
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

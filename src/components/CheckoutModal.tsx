import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Phone, MapPin, Milestone, Keyboard, ArrowRight, ShoppingBag, ClipboardList } from 'lucide-react';
import { AppSettings, OrderDetails, Product } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  subtotal: number;
  settings: AppSettings;
  cart: { [productId: string]: number };
  products: Product[];
  onProceedToSummary: (details: OrderDetails, finalDeliveryCharge: number) => void;
  initialDetails?: OrderDetails;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  subtotal,
  settings,
  cart,
  products,
  onProceedToSummary,
  initialDetails
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState(initialDetails?.customerName || '');
  const [phone, setPhone] = useState(initialDetails?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(initialDetails?.deliveryAddress || '');
  const [landmark, setLandmark] = useState(initialDetails?.landmark || '');
  const [pincode, setPincode] = useState(initialDetails?.pincode || '');
  const [specialInstructions, setSpecialInstructions] = useState(initialDetails?.specialInstructions || '');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find(p => p.id === id);
      return { product, qty };
    })
    .filter((item): item is { product: Product; qty: number } => !!item.product && item.qty > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!customerName.trim()) return setError('Please enter your name.');
    if (!phone.trim()) return setError('Please enter your phone number.');
    if (phone.trim().length < 10) return setError('Please enter a valid 10-digit phone number.');
    if (!deliveryAddress.trim()) return setError('Please enter your delivery address.');
    if (!pincode.trim()) return setError('Please enter your area pincode.');
    if (pincode.trim().length !== 6 || isNaN(Number(pincode))) return setError('Please enter a valid 6-digit pincode.');

    const details: OrderDetails = {
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      landmark: landmark.trim(),
      pincode: pincode.trim(),
      specialInstructions: specialInstructions.trim()
    };

    // Delivery charge is always 0 for Grand Total calculations, but noted as shared on WhatsApp
    onProceedToSummary(details, 0);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#3B2A20]/75 dark:bg-black/85 backdrop-blur-sm"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-[#FFF9F2] dark:bg-[#120B06] rounded-3xl overflow-hidden shadow-2xl border border-[#F7E7D3] dark:border-stone-800 w-full max-w-xl relative z-10 text-left max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#F7E7D3]/60 dark:border-stone-800/60 flex justify-between items-center bg-[#FFFBF7] dark:bg-stone-950/25">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-brand-accent" />
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-text dark:text-amber-50">
                  Premium Checkout
                </h3>
                <p className="text-[10px] text-brand-text/50 dark:text-amber-100/50 mt-0.5">
                  Confirm your details for the artisanal WhatsApp dispatch.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#F7E7D3]/40 dark:hover:bg-stone-900 rounded-full text-brand-text dark:text-amber-100 cursor-pointer animate-none"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form Scrollable Body */}
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
            {error && (
              <div className="bg-red-50 dark:bg-red-950/10 text-red-700 dark:text-red-400 p-3 rounded-xl text-xs font-semibold">
                ⚠️ {error}
              </div>
            )}

            {/* Delivery Charge Info Box */}
            <div className="bg-amber-50 dark:bg-[#20150d] border border-brand-accent/30 dark:border-brand-accent/20 rounded-2xl p-4 flex gap-3 text-brand-text dark:text-amber-100/90 text-xs sm:text-sm">
              <span className="text-base shrink-0">📍</span>
              <div>
                <h4 className="font-serif font-bold text-brand-primary dark:text-brand-accent">Delivery Charges</h4>
                <p className="mt-0.5 text-brand-text/80 dark:text-amber-100/70 leading-relaxed font-sans">
                  Delivery charges will be shared on WhatsApp based on your delivery location.
                </p>
              </div>
            </div>

            {/* Products Ordered Section */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-brand-text/70 dark:text-amber-100/70 uppercase tracking-wider font-sans flex items-center gap-1.5">
                <ClipboardList size={14} className="text-brand-accent" />
                Products Ordered
              </h4>
              <div className="border border-[#F7E7D3] dark:border-stone-800/80 rounded-2xl divide-y divide-[#F7E7D3]/40 dark:divide-stone-800 bg-white dark:bg-stone-950 overflow-hidden max-h-36 overflow-y-auto">
                {cartItems.map(({ product, qty }) => (
                  <div key={product.id} className="p-3 flex justify-between items-center text-xs text-brand-text dark:text-amber-50">
                    <div className="flex items-center gap-2">
                      <img src={product.image} alt="" className="w-8 h-8 object-cover rounded-md" referrerPolicy="no-referrer" />
                      <div>
                        <p className="font-bold">{product.name}</p>
                        <p className="text-[10px] text-stone-400">₹{product.price} each</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono">×{qty}</p>
                      <p className="font-bold text-brand-primary dark:text-brand-accent">₹{product.price * qty}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-text/70 dark:text-amber-100/70 uppercase tracking-wider font-sans block">
                Customer Name
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-brand-accent">
                  <User size={15} />
                </span>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-text/70 dark:text-amber-100/70 uppercase tracking-wider font-sans block">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-brand-accent">
                  <Phone size={15} />
                </span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="Enter 10-digit phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white"
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-text/70 dark:text-amber-100/70 uppercase tracking-wider font-sans block">
                Delivery Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-brand-accent">
                  <MapPin size={15} />
                </span>
                <textarea
                  required
                  rows={2}
                  placeholder="Street name, apartment, block, house number..."
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white resize-none"
                />
              </div>
            </div>

            {/* Landmark & Pincode Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-text/70 dark:text-amber-100/70 uppercase tracking-wider font-sans block">
                  Landmark
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-brand-accent">
                    <Milestone size={14} />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Near Post Office"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-text/70 dark:text-amber-100/70 uppercase tracking-wider font-sans block">
                  Pincode
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-brand-accent">
                    <Keyboard size={14} />
                  </span>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="6-digit pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-9 pr-3 py-2 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Special Instructions */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-text/70 dark:text-amber-100/70 uppercase tracking-wider font-sans block">
                Special Instructions <span className="text-[10px] lowercase text-brand-text/40">(Optional)</span>
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Please call before delivery, customized tag instructions..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full px-4 py-2 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white resize-none"
              />
            </div>

            {/* Financial Calculator / Live Breakdown */}
            <div className="bg-white dark:bg-stone-950 p-4 rounded-xl border border-[#F7E7D3]/70 dark:border-stone-800 space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between text-brand-text/75 dark:text-amber-100/75 font-sans">
                <span>Product Total:</span>
                <span className="font-bold">₹{subtotal}</span>
              </div>

              <div className="flex justify-between items-start text-brand-text/75 dark:text-amber-100/75 font-sans">
                <span>Delivery Charges:</span>
                <span className="text-right font-bold text-brand-primary dark:text-brand-accent text-[11px] leading-tight">
                  Will be shared on WhatsApp
                </span>
              </div>

              <div className="h-px bg-[#F7E7D3]/40 dark:border-stone-800/40 my-1" />

              <div className="flex justify-between items-center text-sm sm:text-base font-extrabold text-brand-text dark:text-amber-50 font-serif">
                <span>Grand Total:</span>
                <span className="text-brand-primary dark:text-brand-accent text-lg">₹{subtotal}</span>
              </div>
            </div>
          </form>

          {/* Footer controls */}
          <div className="p-6 border-t border-[#F7E7D3]/60 dark:border-stone-800/60 bg-[#FFFBF7] dark:bg-stone-950/20 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-white dark:bg-stone-950 hover:bg-[#F7E7D3]/10 text-brand-text dark:text-amber-100 border border-[#F7E7D3] dark:border-stone-800 py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-center cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 bg-brand-primary hover:bg-brand-accent text-white py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-all"
            >
              <span>Review Order</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

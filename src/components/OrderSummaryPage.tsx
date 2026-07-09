import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, Send, Check, MapPin, User, Phone, ClipboardList, Package, Info } from 'lucide-react';
import { Product, AppSettings, OrderDetails } from '../types';

interface OrderSummaryPageProps {
  orderDetails: OrderDetails | null;
  deliveryCharge: number;
  cart: { [productId: string]: number };
  products: Product[];
  settings: AppSettings;
  onConfirmOrder: () => void;
  onBackToCheckout: () => void;
}

export default function OrderSummaryPage({
  orderDetails,
  deliveryCharge,
  cart,
  products,
  settings,
  onConfirmOrder,
  onBackToCheckout
}: OrderSummaryPageProps) {
  if (!orderDetails) return null;

  // Compile product lists from cart
  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find(p => p.id === id);
      return { product, qty };
    })
    .filter((item): item is { product: Product; qty: number } => !!item.product && item.qty > 0);

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const handleFinalConfirm = () => {
    // Generate the exact requested WhatsApp message format
    let message = `Hi Moonlit Bakes,\n\nI'd like to place an order.\n\nOrder Details\n`;
    
    cartItems.forEach((item) => {
      message += `${item.product.name} ×${item.qty}\n`;
    });

    message += `\nProduct Total\n₹${subtotal}\n\n`;
    message += `Delivery Charges\nWill be shared after confirming my delivery location.\n\n`;
    message += `Customer Name\n${orderDetails.customerName}\n\n`;
    message += `Phone Number\n${orderDetails.phone}\n\n`;
    message += `Delivery Address\n${orderDetails.deliveryAddress}\n\n`;
    
    if (orderDetails.landmark) {
      message += `Landmark\n${orderDetails.landmark}\n\n`;
    }
    
    message += `Pincode\n${orderDetails.pincode}\n\n`;
    
    if (orderDetails.specialInstructions) {
      message += `Special Instructions\n${orderDetails.specialInstructions}\n\n`;
    }

    message += `Please confirm my order.`;

    const encodedMessage = encodeURIComponent(message);
    
    // Perform WhatsApp redirect
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encodedMessage}`, '_blank');
    
    // Call parent handler to clear cart
    onConfirmOrder();
  };

  return (
    <section className="py-24 bg-[#FFF9F2] dark:bg-[#120B06] min-h-screen text-left">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Progress Tracker */}
        <div className="mb-8 flex items-center justify-between text-xs font-semibold text-brand-text/40 font-sans tracking-wider uppercase">
          <span className="flex items-center gap-1.5 text-emerald-600">
            <Check size={14} /> 1. Dessert Box
          </span>
          <div className="h-px bg-[#F7E7D3] dark:bg-stone-800 flex-1 mx-4" />
          <span className="flex items-center gap-1.5 text-emerald-600">
            <Check size={14} /> 2. Details Form
          </span>
          <div className="h-px bg-[#F7E7D3] dark:bg-stone-800 flex-1 mx-4" />
          <span className="text-brand-accent font-bold">3. Review & Confirm</span>
        </div>

        {/* Card Frame */}
        <div className="bg-brand-card dark:bg-[#1C1209] border border-[#F7E7D3] dark:border-stone-800 shadow-xl rounded-3xl overflow-hidden">
          
          {/* Top Banner */}
          <div className="p-6 sm:p-8 bg-brand-primary text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold">Review Your Gourmet Order</h1>
              <p className="text-xs text-white/70 font-sans mt-1">Please confirm your items and delivery address below before sending to WhatsApp.</p>
            </div>
            <div className="bg-[#FFF5EA]/10 border border-white/20 p-2.5 rounded-2xl self-start sm:self-auto shrink-0 flex items-center gap-2">
              <Package size={20} className="text-brand-accent" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider font-bold block text-white/50">Box Total</span>
                <span className="text-sm font-bold block leading-none mt-0.5">₹{subtotal}</span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Delivery Charge Highlight Box */}
            <div className="bg-amber-50 dark:bg-[#20150d] border border-brand-accent/30 dark:border-brand-accent/20 rounded-2xl p-4 flex gap-3 text-brand-text dark:text-amber-100/90 text-xs sm:text-sm">
              <span className="text-base shrink-0">📍</span>
              <div>
                <h4 className="font-serif font-bold text-brand-primary dark:text-brand-accent">Delivery Charges</h4>
                <p className="mt-0.5 text-brand-text/80 dark:text-amber-100/70 leading-relaxed font-sans">
                  Delivery charges will be shared on WhatsApp based on your delivery location.
                </p>
              </div>
            </div>

            {/* 1. Products list details */}
            <div className="space-y-3">
              <h3 className="font-serif text-sm font-bold text-brand-primary dark:text-brand-accent uppercase tracking-wider flex items-center gap-2">
                <ClipboardList size={16} />
                Selected Delicacies ({cartItems.length})
              </h3>
              
              <div className="border border-[#F7E7D3] dark:border-stone-800/80 rounded-2xl divide-y divide-[#F7E7D3]/40 dark:divide-stone-800 bg-white dark:bg-stone-950 overflow-hidden">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="p-4 flex items-center justify-between text-xs sm:text-sm gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-10 h-10 object-cover rounded-lg border border-[#F7E7D3]/50"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-sans font-bold text-brand-text dark:text-amber-50">
                          {item.product.name}
                        </h4>
                        <span className="text-[11px] text-brand-text/50 dark:text-amber-100/50 block mt-0.5">
                          ₹{item.product.price} each
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right shrink-0">
                      <span className="font-semibold text-brand-text dark:text-amber-50 font-mono">
                        Qty: {item.qty}
                      </span>
                      <span className="block font-bold text-brand-primary dark:text-brand-accent font-sans mt-0.5">
                        ₹{item.product.price * item.qty}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Customer details */}
            <div className="space-y-3">
              <h3 className="font-serif text-sm font-bold text-brand-primary dark:text-brand-accent uppercase tracking-wider flex items-center gap-2">
                <User size={16} />
                Delivery Information
              </h3>
              
              <div className="border border-[#F7E7D3] dark:border-stone-800/80 rounded-2xl bg-white dark:bg-stone-950 p-5 space-y-4 text-xs sm:text-sm">
                
                {/* Details layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-brand-text/40 dark:text-amber-100/40 uppercase tracking-widest font-sans block">
                      Customer Name
                    </span>
                    <span className="font-sans font-bold text-brand-text dark:text-amber-50 flex items-center gap-1.5">
                      <User size={14} className="text-brand-accent shrink-0" />
                      {orderDetails.customerName}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-brand-text/40 dark:text-amber-100/40 uppercase tracking-widest font-sans block">
                      Contact Phone
                    </span>
                    <span className="font-sans font-bold text-brand-text dark:text-amber-50 flex items-center gap-1.5">
                      <Phone size={14} className="text-brand-accent shrink-0" />
                      {orderDetails.phone}
                    </span>
                  </div>

                  <div className="sm:col-span-2 space-y-1 border-t border-[#F7E7D3]/40 dark:border-stone-800/60 pt-3">
                    <span className="text-[10px] font-bold text-brand-text/40 dark:text-amber-100/40 uppercase tracking-widest font-sans block">
                      Delivery Location Address
                    </span>
                    <span className="font-sans text-brand-text/90 dark:text-amber-100/90 flex items-start gap-1.5 leading-relaxed">
                      <MapPin size={14} className="text-brand-accent shrink-0 mt-0.5" />
                      <div>
                        {orderDetails.deliveryAddress}
                        <div className="text-[11px] text-brand-text/60 dark:text-amber-100/60 mt-1 font-sans">
                          {orderDetails.landmark && <span className="mr-3">📍 Landmark: {orderDetails.landmark}</span>}
                          <span>📮 Pincode: {orderDetails.pincode}</span>
                        </div>
                      </div>
                    </span>
                  </div>

                  {orderDetails.specialInstructions && (
                    <div className="sm:col-span-2 space-y-1 border-t border-[#F7E7D3]/40 dark:border-stone-800/60 pt-3 bg-amber-50/40 dark:bg-stone-900/40 p-3 rounded-xl">
                      <span className="text-[10px] font-bold text-brand-text/40 dark:text-amber-100/40 uppercase tracking-widest font-sans block">
                        Chef Special Instructions
                      </span>
                      <p className="font-sans italic text-xs text-brand-text/80 dark:text-amber-100/80">
                        "{orderDetails.specialInstructions}"
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* 3. Final Breakdown Receipts */}
            <div className="border-t border-[#F7E7D3]/40 dark:border-stone-800/60 pt-6 space-y-3">
              <h3 className="font-serif text-sm font-bold text-brand-primary dark:text-brand-accent uppercase tracking-wider flex items-center gap-2">
                <Info size={16} />
                Pricing Breakdown
              </h3>

              <div className="bg-white dark:bg-stone-950 p-5 rounded-2xl border border-[#F7E7D3]/70 dark:border-stone-800/80 space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between text-brand-text/80 dark:text-amber-100/85 font-sans">
                  <span>Product Total (Cost of Desserts):</span>
                  <span className="font-bold">₹{subtotal}</span>
                </div>
                
                <div className="flex justify-between items-center text-brand-text/80 dark:text-amber-100/85 font-sans">
                  <span>Premium Packing Box:</span>
                  <span className="text-emerald-600 font-bold uppercase text-[9px] tracking-wider">★ Complimentary luxe wrap</span>
                </div>

                <div className="flex justify-between text-brand-text/80 dark:text-amber-100/85 font-sans">
                  <span>Delivery Charges:</span>
                  <span className="font-bold text-brand-primary dark:text-brand-accent text-right">
                    Will be shared on WhatsApp after confirming your location.
                  </span>
                </div>

                <div className="h-px bg-[#F7E7D3]/50 dark:border-stone-800/60 my-2" />

                <div className="flex justify-between items-center text-sm sm:text-base font-extrabold text-brand-text dark:text-amber-50 font-serif">
                  <span>Grand Total:</span>
                  <span className="text-brand-primary dark:text-brand-accent text-xl font-sans font-extrabold">₹{subtotal}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Checkout Controls */}
          <div className="p-6 sm:p-8 border-t border-[#F7E7D3]/60 dark:border-stone-800/60 bg-[#FFFBF7] dark:bg-stone-950/20 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <button
              onClick={onBackToCheckout}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-text/60 hover:text-brand-primary cursor-pointer py-2 px-4 transition-colors font-sans"
            >
              <ArrowLeft size={14} />
              <span>Go Back & Edit</span>
            </button>
            
            <button
              onClick={handleFinalConfirm}
              className="w-full sm:w-auto bg-brand-primary hover:bg-brand-accent text-white py-4 px-8 rounded-xl font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all active:scale-95 shrink-0"
            >
              <Send size={14} />
              <span>Confirm Order & Dispatch to WhatsApp</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

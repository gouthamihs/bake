import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { ActivePage, AppSettings } from '../types';

interface HeroProps {
  setActivePage: (page: ActivePage) => void;
  settings: AppSettings;
}

export default function Hero({ setActivePage, settings }: HeroProps) {
  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent("Hi Moonlit Bakes, I'd like to explore custom dessert options and place an order!");
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="relative min-h-screen pt-24 bg-gradient-to-b from-[#FFF5EA] to-[#FFF9F2] dark:from-[#21160E] dark:to-[#120B06] flex items-center overflow-hidden">
      {/* Decorative Gold Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-brand-accent/5 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-primary/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#F7E7D3] dark:bg-[#3B2A20] text-brand-primary dark:text-brand-secondary px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              <Sparkles size={14} className="text-brand-accent" />
              <span>100% Eggless Options Available</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-brand-text dark:text-amber-50 leading-tight"
            >
              Freshly Baked <br />
              <span className="text-brand-primary dark:text-brand-accent italic">Happiness</span> <br />
              Delivered to Your Door
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-brand-text/80 dark:text-amber-100/80 max-w-xl font-sans"
            >
              Moonlit Bakes crafts premium, artisanal desserts with the finest local ingredients. 
              Indulge in our exquisite dessert cups, fudgy brownies, and custom cakes made fresh daily, just for you.
            </motion.p>

            {/* Delivery Key Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
            >
              <div className="flex items-center gap-2.5 text-brand-text dark:text-amber-100 font-sans text-sm font-medium">
                <CheckCircle2 size={18} className="text-brand-accent" />
                <span>Handcrafted with Love</span>
              </div>
              <div className="flex items-center gap-2.5 text-brand-text dark:text-amber-100 font-sans text-sm font-medium">
                <CheckCircle2 size={18} className="text-brand-accent" />
                <span>Made Fresh Everyday</span>
              </div>
              <div className="flex items-center gap-2.5 text-brand-text dark:text-amber-100 font-sans text-sm font-medium">
                <CheckCircle2 size={18} className="text-brand-accent" />
                <span>Order via WhatsApp & Delivery Services</span>
              </div>
              <div className="flex items-center gap-2.5 text-brand-text dark:text-amber-100 font-sans text-sm font-medium">
                <CheckCircle2 size={18} className="text-brand-accent" />
                <span>Premium Hygienic Kitchen</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => setActivePage('menu')}
                className="bg-brand-primary hover:bg-brand-accent text-[#FFF9F2] px-8 py-4 rounded-full font-sans text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group active:scale-95 cursor-pointer"
              >
                <span>View Dessert Menu</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={handleWhatsAppOrder}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-sans text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <span>Order on WhatsApp</span>
              </button>
            </motion.div>
          </div>

          {/* Graphical/Image Section */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Main Circle Ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[400px] md:h-[400px] rounded-full border-2 border-brand-accent/20 flex items-center justify-center bg-[#FFF5EA]/40 dark:bg-[#1C1209]/40 backdrop-blur-sm"
            >
              {/* Primary Premium Hero Image */}
              <div className="w-[90%] h-[90%] rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-[#3B2A20]">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
                  alt="Delicious chocolate truffle cup"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating dessert overlay 1 */}
              <motion.div
                className="absolute -top-6 -right-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#FFF9F2] dark:border-stone-800 shadow-lg animate-float"
              >
                <img
                  src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=200&q=80"
                  alt="Lotus Biscoff Cup"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Floating dessert overlay 2 */}
              <motion.div
                className="absolute -bottom-6 -left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#FFF9F2] dark:border-stone-800 shadow-lg animate-float-delayed"
              >
                <img
                  src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=200&q=80"
                  alt="Brownie"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Luxury stamp */}
              <div className="absolute bottom-2 -right-2 bg-brand-accent text-[#FFF9F2] px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest shadow-md flex items-center gap-1">
                <span>Handmade</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}

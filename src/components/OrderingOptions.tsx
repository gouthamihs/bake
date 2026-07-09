import React from 'react';
import { motion } from 'motion/react';
import { Send, ShoppingBag, ExternalLink } from 'lucide-react';
import { AppSettings } from '../types';

interface OrderingOptionsProps {
  settings: AppSettings;
}

export default function OrderingOptions({ settings }: OrderingOptionsProps) {
  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hi Moonlit Bakes, I'd like to place an order from your beautiful website!");
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section className="py-24 bg-[#FFF9F2] dark:bg-[#120B06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-16 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            Order Channels
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            Order Your Favorite Desserts
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm">
            Enjoy seamless convenience. Order directly with us via WhatsApp for customized party treats, or find us on your favorite food delivery apps.
          </p>
        </div>

        {/* Three Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group bg-brand-card dark:bg-[#1C1209] p-8 rounded-3xl border border-brand-secondary hover:border-emerald-500/50 dark:border-stone-800 transition-all duration-300 shadow-sm hover:shadow-xl text-center flex flex-col justify-between"
          >
            <div className="space-y-5">
              {/* Icon */}
              <div className="mx-auto bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center border border-emerald-200/50 shadow-inner group-hover:scale-105 transition-transform duration-300">
                <Send size={28} className="fill-emerald-100 dark:fill-transparent" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-brand-text dark:text-amber-50">
                  Direct WhatsApp
                </h3>
                <p className="font-sans text-xs sm:text-sm text-brand-text/75 dark:text-amber-100/70 leading-relaxed">
                  Place your order directly with us. Ideal for custom party bulk orders, specific eggless customization, and getting personalized baking care.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-semibold uppercase tracking-wider py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <span>Order on WhatsApp</span>
                <ExternalLink size={14} />
              </button>
            </div>
          </motion.div>

          {/* Card 2: Swiggy */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group bg-brand-card dark:bg-[#1C1209] p-8 rounded-3xl border border-brand-secondary hover:border-orange-500/50 dark:border-stone-800 transition-all duration-300 shadow-sm hover:shadow-xl text-center flex flex-col justify-between"
          >
            <div className="space-y-5">
              {/* Icon */}
              <div className="mx-auto bg-orange-100 dark:bg-orange-950/40 text-orange-600 w-16 h-16 rounded-full flex items-center justify-center border border-orange-200/50 shadow-inner group-hover:scale-105 transition-transform duration-300">
                <ShoppingBag size={28} />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-brand-text dark:text-amber-50">
                  Swiggy Delivery
                </h3>
                <p className="font-sans text-xs sm:text-sm text-brand-text/75 dark:text-amber-100/70 leading-relaxed">
                  Craving instant sugar satisfaction? Order on Swiggy and get your favorite moonlit cupcakes and dessert jars delivered hot or cold in under 30 minutes.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={settings.swiggyLink}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-sans text-xs font-semibold uppercase tracking-wider py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Order on Swiggy</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>

          {/* Card 3: Zomato */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group bg-brand-card dark:bg-[#1C1209] p-8 rounded-3xl border border-brand-secondary hover:border-red-500/50 dark:border-stone-800 transition-all duration-300 shadow-sm hover:shadow-xl text-center flex flex-col justify-between"
          >
            <div className="space-y-5">
              {/* Icon */}
              <div className="mx-auto bg-red-100 dark:bg-red-950/40 text-red-600 w-16 h-16 rounded-full flex items-center justify-center border border-red-200/50 shadow-inner group-hover:scale-105 transition-transform duration-300">
                <ShoppingBag size={28} />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-brand-text dark:text-amber-50">
                  Zomato Delivery
                </h3>
                <p className="font-sans text-xs sm:text-sm text-brand-text/75 dark:text-amber-100/70 leading-relaxed">
                  Find our active cloud store on Zomato. Read ratings, look at real photos, and enjoy discounts and super fast contactless delivery to your home.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={settings.zomatoLink}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center bg-red-600 hover:bg-red-700 text-white font-sans text-xs font-semibold uppercase tracking-wider py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Order on Zomato</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { ChefHat, ShoppingBag, ShieldCheck, Truck, Sparkles, Flame, Coins, Heart } from 'lucide-react';

const WHY_US_ITEMS = [
  {
    icon: Flame,
    title: 'Fresh Ingredients',
    description: 'We use high-grade Belgian couverture chocolate, pure butter, and organic vanilla pods.'
  },
  {
    icon: Heart,
    title: 'Homemade with Love',
    description: 'Baked in small batches by passionate chefs, maintaining the comfort of home baking.'
  },
  {
    icon: Sparkles,
    title: 'Premium Quality',
    description: 'Aesthetic designs and rich textures crafted to match luxury dessert boutique standards.'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Prompt hand-delivery across Bangalore to make sure your desserts arrive perfectly intact.'
  },
  {
    icon: Coins,
    title: 'Affordable Luxury',
    description: 'High-end gourmet flavor experiences priced fairly so you can celebrate life daily.'
  },
  {
    icon: ShoppingBag,
    title: 'Safe & Chic Packaging',
    description: 'Sealed premium dessert cups and elegant grease-proof boxes ideal for gifting.'
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Kitchen',
    description: 'Strict cleanliness guidelines, sanitized workstations, and contact-free packaging.'
  },
  {
    icon: ChefHat,
    title: 'Made Daily',
    description: 'We do not stock pre-baked items. Your order is baked fresh from scratch on order.'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-[#FFF5EA] dark:bg-[#1C1209]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-16 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            The Moonlit Promise
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            Why Choose Moonlit Bakes?
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm">
            We are committed to delivering exceptional flavor, pristine hygiene, and aesthetic bliss in every single bite.
          </p>
        </div>

        {/* Why Us Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_US_ITEMS.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-brand-card dark:bg-[#120B06] rounded-2xl p-6 border border-brand-secondary hover:border-brand-accent dark:border-stone-800 transition-all duration-300 shadow-sm hover:shadow-lg text-left"
              >
                {/* Icon Container with gold accent */}
                <div className="bg-[#FFF9F2] dark:bg-[#1C1209] text-brand-primary dark:text-brand-accent w-12 h-12 rounded-xl flex items-center justify-center border border-brand-primary/10 shadow-inner group-hover:bg-brand-primary group-hover:text-[#FFF9F2] transition-colors duration-300">
                  <IconComponent size={24} className="transition-transform group-hover:rotate-12" />
                </div>

                <h3 className="font-serif text-lg font-bold text-brand-text dark:text-amber-100 mt-5 group-hover:text-brand-primary transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-brand-text/75 dark:text-amber-100/70 mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

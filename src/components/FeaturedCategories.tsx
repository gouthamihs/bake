import React from 'react';
import { motion } from 'motion/react';
import { Layers, Cookie, Sparkles, Croissant, Cake, CakeSlice, GlassWater, Percent } from 'lucide-react';
import { ActivePage } from '../types';

interface FeaturedCategoriesProps {
  setActivePage: (page: ActivePage) => void;
  setSelectedCategory: (category: string) => void;
}

const CATEGORY_ITEMS = [
  {
    name: 'Dessert Cups',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80',
    icon: Layers,
    description: 'Perfect layers of joy'
  },
  {
    name: 'Brownies',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80',
    icon: Cookie,
    description: 'Fudgy and chocolatey'
  },
  {
    name: 'Cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=400&q=80',
    icon: Cookie,
    description: 'Crisp on the outside'
  },
  {
    name: 'Pastries',
    image: 'https://images.unsplash.com/photo-1571115177098-24ec4209350a?auto=format&fit=crop&w=400&q=80',
    icon: Croissant,
    description: 'Flaky melt-in-the-mouth'
  },
  {
    name: 'Cakes',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=400&q=80',
    icon: Cake,
    description: 'Elegant custom bakes'
  },
  {
    name: 'Cupcakes',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=400&q=80',
    icon: CakeSlice,
    description: 'Frosted little delights'
  },
  {
    name: 'Cheesecake',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=400&q=80',
    icon: GlassWater,
    description: 'Rich cold-set creaminess'
  },
  {
    name: 'Seasonal Specials',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=400&q=80',
    icon: Sparkles,
    description: 'Limited edition treats'
  }
];

export default function FeaturedCategories({
  setActivePage,
  setSelectedCategory
}: FeaturedCategoriesProps) {
  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setActivePage('menu');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-[#FFF9F2] dark:bg-[#120B06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-12 max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            Artisanal Selection
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            Explore Our Categories
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm">
            Handcrafted with organic ingredients and baked fresh daily. Select any category to view full options.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {CATEGORY_ITEMS.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => handleCategoryClick(item.name)}
                className="group cursor-pointer bg-brand-card dark:bg-[#1C1209] rounded-2xl overflow-hidden p-4 border border-brand-secondary hover:border-brand-accent dark:border-stone-800 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 relative"
              >
                {/* Image Container with zoom */}
                <div className="w-full h-32 sm:h-40 rounded-xl overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-primary/10 group-hover:bg-transparent transition-colors duration-300" />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-2.5 right-2.5 bg-[#FFF9F2]/90 dark:bg-[#120B06]/90 p-2 rounded-full text-brand-primary dark:text-brand-accent shadow-md transition-all duration-300 group-hover:bg-brand-primary group-hover:text-white">
                    <IconComponent size={16} />
                  </div>
                </div>

                {/* Text Content */}
                <div className="mt-4 text-left">
                  <h3 className="font-serif text-base sm:text-lg font-bold text-brand-text dark:text-amber-100 transition-colors duration-300 group-hover:text-brand-accent">
                    {item.name}
                  </h3>
                  <p className="font-sans text-[11px] sm:text-xs text-brand-text/60 dark:text-amber-100/60 mt-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

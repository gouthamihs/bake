import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Heart } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryProps {
  galleryItems: GalleryItem[];
}

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'cups', label: 'Dessert Cups' },
  { id: 'brownies', label: 'Brownies' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'cakes', label: 'Cakes' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'bts', label: 'Behind the Scenes' }
];

export default function Gallery({ galleryItems }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredItems = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeTab);

  return (
    <section className="py-24 bg-[#FFF5EA] dark:bg-[#1C1209]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-12 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            Aesthetic Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            Our Moonlit Gallery
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm">
            Glance at our beautiful bakes, luxury packaging, and organic baking process. Handcrafted with precision.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full font-sans text-xs font-semibold tracking-wider transition-all duration-300 active:scale-95 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-brand-card dark:bg-[#120B06] text-brand-text dark:text-amber-100/80 hover:bg-brand-secondary border border-brand-secondary/50 dark:border-stone-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry/Pinterest-Style Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid bg-brand-card dark:bg-[#120B06] rounded-2xl overflow-hidden border border-brand-secondary dark:border-stone-800 shadow-sm relative group cursor-pointer"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Image */}
                <div className="overflow-hidden relative w-full">
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-brand-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
                  
                  {/* Floating Icon details */}
                  <div className="absolute top-4 right-4 bg-white/95 text-brand-primary p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                    <Eye size={16} />
                  </div>

                  {/* Caption & category text slides up on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 text-left text-white z-10">
                    <span className="text-[9px] font-sans font-bold bg-brand-accent text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {item.category.toUpperCase()}
                    </span>
                    <p className="font-serif text-sm font-bold text-white mt-2 leading-snug">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

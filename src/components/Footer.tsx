import React from 'react';
import { Send, Instagram, Facebook, Heart, Shield } from 'lucide-react';
import { ActivePage, AppSettings } from '../types';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  settings: AppSettings;
}

export default function Footer({ setActivePage, settings }: FooterProps) {
  const handleNavClick = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#FFF5EA] dark:bg-[#120B06] border-t border-brand-secondary/80 dark:border-stone-900 pt-16 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-4 space-y-5">
            <span
              onClick={() => handleNavClick('home')}
              className="text-3xl font-serif font-bold tracking-wider text-brand-primary dark:text-brand-accent cursor-pointer"
            >
              Moonlit<span className="text-brand-accent font-serif">Bakes</span>
            </span>
            <p className="font-sans text-xs sm:text-sm text-brand-text/75 dark:text-amber-100/70 leading-relaxed">
              We craft premium, artisanal, 100% eggless gourmet desserts, pastries, and custom celebration cakes in Bengaluru. Bringing sweetness to your doorstep.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href={settings.instagramLink}
                target="_blank"
                rel="noreferrer"
                className="bg-brand-primary hover:bg-brand-accent text-white p-2.5 rounded-full transition-all duration-300 hover:scale-105"
                aria-label="Instagram Link"
              >
                <Instagram size={16} />
              </a>
              <a
                href={settings.facebookLink}
                target="_blank"
                rel="noreferrer"
                className="bg-brand-primary hover:bg-brand-accent text-white p-2.5 rounded-full transition-all duration-300 hover:scale-105"
                aria-label="Facebook Link"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-brand-primary dark:text-brand-accent">
              Quick Navigation
            </h4>
            <div className="flex flex-col gap-2 font-sans text-xs sm:text-sm text-brand-text/80 dark:text-amber-100/80">
              <button onClick={() => handleNavClick('home')} className="hover:text-brand-accent transition-colors text-left">
                Home Page
              </button>
              <button onClick={() => handleNavClick('menu')} className="hover:text-brand-accent transition-colors text-left">
                Explore Dessert Menu
              </button>
              <button onClick={() => handleNavClick('home', 'about')} className="hover:text-brand-accent transition-colors text-left">
                Our Bakery Story
              </button>
              <button onClick={() => handleNavClick('home', 'why-choose-us')} className="hover:text-brand-accent transition-colors text-left">
                Why Choose Us
              </button>
              <button onClick={() => handleNavClick('home', 'reviews')} className="hover:text-brand-accent transition-colors text-left">
                Customer Reviews
              </button>
              <button onClick={() => handleNavClick('home', 'contact')} className="hover:text-brand-accent transition-colors text-left">
                Contact & Address
              </button>
            </div>
          </div>

          {/* Column 3: Partner Channels */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-bold text-brand-primary dark:text-brand-accent">
              Order Channels
            </h4>
            <div className="flex flex-col gap-2.5 font-sans text-xs sm:text-sm text-brand-text/80 dark:text-amber-100/80">
              <button
                onClick={() => {
                  const text = encodeURIComponent("Hi Moonlit Bakes!");
                  window.open(`https://wa.me/${settings.whatsappNumber}?text=${text}`, '_blank');
                }}
                className="hover:text-brand-accent text-left"
              >
                Direct WhatsApp
              </button>
              <a href={settings.swiggyLink} target="_blank" rel="noreferrer" className="hover:text-brand-accent">
                Swiggy Confectionery
              </a>
              <a href={settings.zomatoLink} target="_blank" rel="noreferrer" className="hover:text-brand-accent">
                Zomato Cloud Kitchen
              </a>
            </div>
          </div>

          {/* Column 4: Kitchen Address */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-brand-primary dark:text-brand-accent">
              Reach Our Chef
            </h4>
            <p className="font-sans text-xs text-brand-text/75 dark:text-amber-100/70 leading-relaxed">
              <strong>HSR Kitchen:</strong> {settings.address}
            </p>
            <p className="font-sans text-xs text-brand-text/75 dark:text-amber-100/70">
              <strong>Phone:</strong> {settings.phone} <br />
              <strong>Email:</strong> {settings.email}
            </p>
          </div>

        </div>

        {/* Copyright notice */}
        <div className="mt-12 pt-8 border-t border-brand-secondary/40 dark:border-stone-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="font-sans text-xs text-brand-text/60 dark:text-amber-100/50 flex items-center gap-1">
            <span>© {new Date().getFullYear()} Moonlit Bakes. All rights reserved. Crafted with</span>
            <Heart size={10} className="text-red-500 fill-red-500 inline-block animate-pulse" />
            <span>in Bengaluru.</span>
          </p>
          
          <button
            onClick={() => handleNavClick('admin')}
            className="flex items-center gap-1 text-[11px] font-sans font-semibold text-brand-text/50 dark:text-amber-100/40 hover:text-brand-accent transition-colors cursor-pointer"
          >
            <Shield size={12} />
            <span>Admin Area</span>
          </button>
        </div>

      </div>
    </footer>
  );
}

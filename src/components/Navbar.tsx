import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Search, Moon, Sun, ShieldAlert } from 'lucide-react';
import { ActivePage } from '../types';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

export default function Navbar({
  activePage,
  setActivePage,
  cartCount,
  onOpenCart,
  searchQuery,
  setSearchQuery,
  isDarkMode,
  setIsDarkMode
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF9F2]/90 dark:bg-[#1A110B]/95 backdrop-blur-md shadow-md py-3'
          : 'bg-[#FFF9F2]/40 dark:bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center cursor-pointer group"
          >
            <span className="text-2xl font-serif font-bold tracking-wider text-brand-primary dark:text-brand-secondary transition-colors duration-300">
              Moonlit<span className="text-brand-accent ml-1 font-serif">Bakes</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick('home')}
              className={`font-sans text-sm font-medium transition-colors duration-300 ${
                activePage === 'home'
                  ? 'text-brand-accent font-semibold'
                  : 'text-brand-text/80 dark:text-amber-100 hover:text-brand-primary'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('menu')}
              className={`font-sans text-sm font-medium transition-colors duration-300 ${
                activePage === 'menu'
                  ? 'text-brand-accent font-semibold'
                  : 'text-brand-text/80 dark:text-amber-100 hover:text-brand-primary'
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => handleNavClick('home', 'about')}
              className="font-sans text-sm font-medium text-brand-text/80 dark:text-amber-100 hover:text-brand-primary transition-colors duration-300"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('home', 'why-choose-us')}
              className="font-sans text-sm font-medium text-brand-text/80 dark:text-amber-100 hover:text-brand-primary transition-colors duration-300"
            >
              Why Us
            </button>
            <button
              onClick={() => handleNavClick('home', 'reviews')}
              className="font-sans text-sm font-medium text-brand-text/80 dark:text-amber-100 hover:text-brand-primary transition-colors duration-300"
            >
              Reviews
            </button>
            <button
              onClick={() => handleNavClick('home', 'contact')}
              className="font-sans text-sm font-medium text-brand-text/80 dark:text-amber-100 hover:text-brand-primary transition-colors duration-300"
            >
              Contact
            </button>
            <button
              onClick={() => handleNavClick('admin')}
              className={`font-sans text-sm font-medium flex items-center gap-1 transition-colors duration-300 ${
                activePage === 'admin'
                  ? 'text-brand-accent font-semibold'
                  : 'text-brand-text/80 dark:text-amber-100 hover:text-brand-primary'
              }`}
            >
              <ShieldAlert size={15} />
              Admin
            </button>
          </div>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Search Bar Inline Toggle */}
            <div className="relative flex items-center">
              {showSearchInput && (
                <input
                  type="text"
                  placeholder="Search desserts..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activePage !== 'menu') {
                      setActivePage('menu');
                    }
                  }}
                  className="mr-2 px-3 py-1 text-sm bg-brand-card dark:bg-[#2A1D13] border border-brand-primary/20 rounded-full focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                />
              )}
              <button
                onClick={() => {
                  setShowSearchInput(!showSearchInput);
                  if (!showSearchInput) {
                    if (activePage !== 'menu') {
                      setActivePage('menu');
                    }
                  }
                }}
                className="text-brand-text dark:text-amber-100 hover:text-brand-accent transition-colors duration-300"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-brand-text dark:text-amber-100 hover:text-brand-accent transition-colors duration-300 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-brand-text dark:text-amber-100 hover:text-brand-accent transition-colors duration-300 cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary dark:bg-brand-accent text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Order Now CTA */}
            <button
              onClick={() => handleNavClick('menu')}
              className="bg-brand-primary hover:bg-brand-accent text-[#FFF9F2] px-6 py-2 rounded-full font-sans text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Right Icons & Menu Buttons */}
          <div className="flex lg:hidden items-center space-x-4">
            {/* Search Icon */}
            <button
              onClick={() => handleNavClick('menu')}
              className="text-brand-text dark:text-amber-100"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-brand-text dark:text-amber-100"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-brand-text dark:text-amber-100"
              aria-label="Open Cart"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary dark:bg-brand-accent text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Toggle Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-text dark:text-amber-100"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF9F2] dark:bg-[#1A110B] border-t border-brand-primary/10 transition-all duration-300 shadow-xl px-4 py-6 space-y-4">
          <button
            onClick={() => handleNavClick('home')}
            className="block w-full text-left px-4 py-2 text-base font-medium text-brand-text dark:text-amber-100 hover:bg-brand-secondary/30 rounded-md"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('menu')}
            className="block w-full text-left px-4 py-2 text-base font-medium text-brand-text dark:text-amber-100 hover:bg-brand-secondary/30 rounded-md"
          >
            Menu
          </button>
          <button
            onClick={() => handleNavClick('home', 'about')}
            className="block w-full text-left px-4 py-2 text-base font-medium text-brand-text dark:text-amber-100 hover:bg-brand-secondary/30 rounded-md"
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('home', 'why-choose-us')}
            className="block w-full text-left px-4 py-2 text-base font-medium text-brand-text dark:text-amber-100 hover:bg-brand-secondary/30 rounded-md"
          >
            Why Choose Us
          </button>
          <button
            onClick={() => handleNavClick('home', 'reviews')}
            className="block w-full text-left px-4 py-2 text-base font-medium text-brand-text dark:text-amber-100 hover:bg-brand-secondary/30 rounded-md"
          >
            Reviews
          </button>
          <button
            onClick={() => handleNavClick('home', 'contact')}
            className="block w-full text-left px-4 py-2 text-base font-medium text-brand-text dark:text-amber-100 hover:bg-brand-secondary/30 rounded-md"
          >
            Contact
          </button>
          <button
            onClick={() => handleNavClick('admin')}
            className="block w-full text-left px-4 py-2 text-base font-medium text-brand-text dark:text-amber-100 hover:bg-brand-secondary/30 rounded-md flex items-center gap-1"
          >
            <ShieldAlert size={16} />
            Admin Dashboard
          </button>
          <div className="pt-4 border-t border-brand-primary/10">
            <button
              onClick={() => handleNavClick('menu')}
              className="w-full text-center bg-brand-primary hover:bg-brand-accent text-white px-6 py-3 rounded-full font-sans text-sm font-semibold shadow-md"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

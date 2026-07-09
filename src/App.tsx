import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, Send, Moon, Sun, ShoppingBag, Sparkles } from 'lucide-react';

import { Product, Review, GalleryItem, AppSettings, ActivePage, OrderDetails } from './types';
import {
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_GALLERY,
  INITIAL_SETTINGS
} from './data';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCategories from './components/FeaturedCategories';
import BestSellers from './components/BestSellers';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import OrderingOptions from './components/OrderingOptions';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import MenuView from './components/MenuView';
import CheckoutModal from './components/CheckoutModal';
import OrderSummaryPage from './components/OrderSummaryPage';
import ProductDetailPage from './components/ProductDetailPage';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Core App states synchronised with localStorage
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('moonlit_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('moonlit_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('moonlit_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  // User Interactive States
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutDetails, setCheckoutDetails] = useState<OrderDetails | null>(null);
  const [deliveryCharge, setDeliveryCharge] = useState<number>(0);

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('moonlit_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState<{ [productId: string]: number }>(() => {
    const saved = localStorage.getItem('moonlit_cart');
    return saved ? JSON.parse(saved) : {};
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('moonlit_theme');
    return saved === 'dark';
  });

  // Ensure the app starts with the canonical INITIAL_PRODUCTS (poster items)
  // and overwrite any previously saved products in localStorage so the
  // menu only shows the three poster items.
  // Products are static for the MVP and not persisted to localStorage.

  useEffect(() => {
    localStorage.setItem('moonlit_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('moonlit_gallery', JSON.stringify(galleryItems));
  }, [galleryItems]);

  useEffect(() => {
    localStorage.setItem('moonlit_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('moonlit_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('moonlit_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('moonlit_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Loading animation trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Monitor scroll for Back-To-Top button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const current = prev[product.id] || 0;
      return { ...prev, [product.id]: current + quantity };
    });
    // Trigger success confirmation on the active button or floating trigger
  };

  const handleOrderNow = (product: Product, quantity: number) => {
    const totalPrice = product.price * quantity;
    const message = `Hi Moonlit Bakes!\n\nI'd like to place an order:\n- Product: ${product.name}\n- Quantity: ${quantity}\n- Price (each): ₹${product.price}\n- Selected variant: \n- Customer note: \n\nTotal: ₹${totalPrice}\n\nName:\nPhone:\nAddress:\n`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encoded}`, '_blank');
  };

  const handleCheckoutComplete = (details: OrderDetails, charge: number) => {
    setCheckoutDetails(details);
    setDeliveryCharge(charge);
    setIsCheckoutOpen(false);
    setActivePage('order-summary');
    scrollToTop();
  };

  const handleOrderFinished = () => {
    setCart({});
    setCheckoutDetails(null);
    setDeliveryCharge(0);
    setActivePage('home');
    scrollToTop();
  };

  const handleAddReview = (newReview: Review) => {
    setReviews(prev => [newReview, ...prev]);
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    setCart(prev => ({ ...prev, [productId]: qty }));
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFloatingWhatsApp = () => {
    const text = encodeURIComponent("Hi Moonlit Bakes! I would love to place a premium dessert order with you today.");
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${text}`, '_blank');
  };

  // Cart count calculator
  const totalCartCount = (Object.values(cart) as number[]).reduce((sum, val) => sum + val, 0);

  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const prod = products.find(p => p.id === id);
    const itemPrice = prod ? prod.price : 0;
    const itemQty = Number(qty);
    return sum + (itemPrice * itemQty);
  }, 0);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#FFF9F2] dark:bg-[#120B06] z-50 flex flex-col justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4 text-center"
        >
          {/* Custom pulsing loading graphic */}
          <div className="relative flex items-center justify-center">
            <div className="absolute h-16 w-16 rounded-full border-4 border-brand-accent/30 animate-ping" />
            <div className="h-12 w-12 rounded-full border-2 border-brand-primary flex items-center justify-center text-brand-accent animate-spin duration-3000">
              🧁
            </div>
          </div>
          
          <h2 className="font-serif text-3xl font-extrabold text-brand-primary dark:text-brand-accent tracking-wider">
            Moonlit<span className="font-sans font-normal text-brand-text dark:text-amber-50">Bakes</span>
          </h2>
          
          <p className="font-sans text-[10px] tracking-widest uppercase font-semibold text-brand-text/50 dark:text-amber-100/50">
            Artisanal Confectioneries • Handcrafted Daily
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#FFF9F2] dark:bg-[#120B06] text-brand-text dark:text-amber-50/90 transition-colors duration-300">
      
      {/* Sticky Premium Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      {/* Main Pages router switch */}
      <main className="transition-all duration-300">
        {activePage === 'home' && (
          <div>
            <Hero setActivePage={setActivePage} settings={settings} />
            <FeaturedCategories setActivePage={setActivePage} setSelectedCategory={setSelectedCategory} />
            <BestSellers
              products={products}
              reviews={reviews}
              settings={settings}
              onProductClick={(product) => {
                setSelectedProductId(product.id);
                setActivePage('product-detail');
                scrollToTop();
              }}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              onAddToCart={handleAddToCart}
              onOrderNow={handleOrderNow}
            />
            <About />
            <WhyChooseUs />
            <Reviews reviews={reviews} />
            <Gallery galleryItems={galleryItems} />
            <OrderingOptions settings={settings} />
            <FAQ />
            <Contact settings={settings} />
          </div>
        )}

        {activePage === 'menu' && (
          <MenuView
            products={products}
            reviews={reviews}
            settings={settings}
            onProductClick={(product) => {
              setSelectedProductId(product.id);
              setActivePage('product-detail');
              scrollToTop();
            }}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            onAddToCart={handleAddToCart}
            onOrderNow={handleOrderNow}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {activePage === 'product-detail' && (
          <ProductDetailPage
            product={products.find(p => p.id === selectedProductId) || products[0]}
            reviews={reviews}
            onAddReview={handleAddReview}
            onAddToCart={handleAddToCart}
            onOrderNow={handleOrderNow}
            onBackToMenu={() => {
              setActivePage('menu');
              scrollToTop();
            }}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
          />
        )}

        {activePage === 'order-summary' && checkoutDetails && (
          <OrderSummaryPage
            orderDetails={checkoutDetails}
            deliveryCharge={deliveryCharge}
            cart={cart}
            products={products}
            settings={settings}
            onConfirmOrder={handleOrderFinished}
            onBackToCheckout={() => {
              setIsCheckoutOpen(true);
              setActivePage('menu');
            }}
          />
        )}

        {/* Admin removed for MVP - admin UI disabled */}
      </main>

      {/* Master Footer */}
      {activePage !== 'order-summary' && <Footer setActivePage={setActivePage} settings={settings} />}

      {/* Floating interactive controls (Sticky Order WhatsApp, Back to Top) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Floating WhatsApp button */}
        <motion.button
          onClick={handleFloatingWhatsApp}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center focus:outline-none transition-all duration-300 cursor-pointer border border-emerald-500/50"
          aria-label="Chat on WhatsApp"
        >
          <Send size={22} className="fill-white rotate-[-30deg] translate-x-[-1px] translate-y-[1px]" />
        </motion.button>

        {/* Back to top scroll button */}
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-primary hover:bg-brand-accent text-white p-4 rounded-full shadow-2xl flex items-center justify-center focus:outline-none transition-all duration-300 border border-brand-accent cursor-pointer"
            aria-label="Back to top"
          >
            <ChevronUp size={22} />
          </motion.button>
        )}
      </div>

      {/* Slide-in Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={products}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        settings={settings}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Product Information Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        settings={settings}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Premium Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        subtotal={subtotal}
        settings={settings}
        cart={cart}
        products={products}
        onProceedToSummary={handleCheckoutComplete}
      />

    </div>
  );
}

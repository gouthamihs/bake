import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Trash2, Edit3, Save, Phone, Link, MessageSquare, Image as ImageIcon, Sparkles, Check, CheckCircle, RefreshCw, X, Leaf, Star } from 'lucide-react';
import { Product, Review, GalleryItem, AppSettings } from '../types';
import { CATEGORIES } from '../data';

interface AdminDashboardProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  galleryItems: GalleryItem[];
  setGalleryItems: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  onClose: () => void;
}

type TabType = 'products' | 'channels' | 'reviews' | 'gallery';

export default function AdminDashboard({
  products,
  setProducts,
  reviews,
  setReviews,
  galleryItems,
  setGalleryItems,
  settings,
  setSettings,
  onClose
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('products');
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Editing forms state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    category: CATEGORIES[0],
    description: '',
    price: 0,
    ingredients: '',
    isEggless: true,
    isAvailable: true,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    isBestSeller: false
  });
  const [showAddProduct, setShowAddProduct] = useState(false);

  // General Settings form state
  const [settingsForm, setSettingsForm] = useState<AppSettings>({ ...settings });

  // Reviews form state
  const [reviewForm, setReviewForm] = useState<Partial<Review>>({
    name: '',
    rating: 5,
    comment: '',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80'
  });
  const [showAddReview, setShowAddReview] = useState(false);

  // Gallery form state
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryItem>>({
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    caption: '',
    category: 'cups'
  });
  const [showAddGallery, setShowAddGallery] = useState(false);

  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // --- PRODUCTS HANDLERS ---
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProductId) {
      // Edit
      setProducts(prev => prev.map(p => p.id === editingProductId ? { ...p, ...productForm } as Product : p));
      setEditingProductId(null);
      triggerSuccess('Product updated successfully!');
    } else {
      // Add
      const newId = String(Date.now());
      setProducts(prev => [...prev, { id: newId, ...productForm } as Product]);
      setShowAddProduct(false);
      triggerSuccess('New dessert added successfully!');
    }
    // Reset product form
    setProductForm({
      name: '',
      category: CATEGORIES[0],
      description: '',
      price: 0,
      ingredients: '',
      isEggless: true,
      isAvailable: true,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
      isBestSeller: false
    });
  };

  const handleEditProductClick = (p: Product) => {
    setEditingProductId(p.id);
    setProductForm(p);
    setShowAddProduct(true);
    // Scroll form to view
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
      triggerSuccess('Product deleted.');
    }
  };

  const handleToggleAvailability = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isAvailable: !p.isAvailable } : p));
    triggerSuccess('Availability updated!');
  };

  const handleToggleBestSeller = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isBestSeller: !p.isBestSeller } : p));
    triggerSuccess('Bestseller status updated!');
  };

  // --- SETTINGS HANDLERS ---
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(settingsForm);
    triggerSuccess('Baking channels & links saved!');
  };

  // --- REVIEWS HANDLERS ---
  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = String(Date.now());
    const newReview: Review = {
      id: newId,
      name: reviewForm.name || 'Gourmet Patron',
      rating: Number(reviewForm.rating || 5),
      comment: reviewForm.comment || '',
      avatar: reviewForm.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newReview, ...prev]);
    setShowAddReview(false);
    setReviewForm({ name: '', rating: 5, comment: '', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80' });
    triggerSuccess('Review added successfully!');
  };

  const handleDeleteReview = (id: string) => {
    if (window.confirm('Delete this review?')) {
      setReviews(prev => prev.filter(r => r.id !== id));
      triggerSuccess('Review deleted.');
    }
  };

  // --- GALLERY HANDLERS ---
  const handleSaveGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = String(Date.now());
    const newItem: GalleryItem = {
      id: newId,
      image: galleryForm.image || '',
      caption: galleryForm.caption || 'Fresh batch ready',
      category: galleryForm.category || 'cups'
    };
    setGalleryItems(prev => [newItem, ...prev]);
    setShowAddGallery(false);
    setGalleryForm({ image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80', caption: '', category: 'cups' });
    triggerSuccess('New gallery photo added!');
  };

  const handleDeleteGalleryItem = (id: string) => {
    if (window.confirm('Delete this photo from gallery?')) {
      setGalleryItems(prev => prev.filter(g => g.id !== id));
      triggerSuccess('Photo deleted.');
    }
  };

  return (
    <section className="py-24 bg-[#FFF9F2] dark:bg-[#120B06] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success Alert */}
        {successMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-brand-primary dark:bg-brand-accent text-[#FFF9F2] px-6 py-4 rounded-2xl shadow-2xl border border-brand-accent flex items-center gap-3 animate-bounce">
            <CheckCircle size={20} className="text-[#FFF9F2]" />
            <span className="font-sans text-sm font-semibold">{successMessage}</span>
          </div>
        )}

        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-brand-secondary/80 dark:border-stone-900 pb-8 mb-12">
          <div>
            <span className="text-brand-accent font-sans text-xs font-bold uppercase tracking-widest">
              Backoffice Control Panel
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50 mt-1">
              Moonlit Bakes Management
            </h1>
            <p className="text-xs sm:text-sm text-brand-text/60 dark:text-amber-100/60 mt-1">
              Directly customize products, adjust prices, edit availability toggles, manage reviews, and change WhatsApp/Swiggy order options.
            </p>
          </div>

          <button
            onClick={onClose}
            className="bg-brand-primary hover:bg-brand-accent text-[#FFF9F2] px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer shrink-0 active:scale-95"
          >
            ← Exit Admin Area
          </button>
        </div>

        {/* Dashboard Tabs Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column Sidebar tabs */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-none border-b lg:border-b-0 lg:border-r border-brand-secondary/60 dark:border-stone-900/60 pr-0 lg:pr-6">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-left transition-all duration-300 w-full whitespace-nowrap cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-brand-card dark:bg-[#1C1209] text-brand-text dark:text-amber-100 hover:bg-brand-secondary/40'
              }`}
            >
              🍰 Products List ({products.length})
            </button>
            <button
              onClick={() => {
                setActiveTab('channels');
                setSettingsForm({ ...settings });
              }}
              className={`px-4 py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-left transition-all duration-300 w-full whitespace-nowrap cursor-pointer ${
                activeTab === 'channels'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-brand-card dark:bg-[#1C1209] text-brand-text dark:text-amber-100 hover:bg-brand-secondary/40'
              }`}
            >
              📞 Order Channels & Links
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-left transition-all duration-300 w-full whitespace-nowrap cursor-pointer ${
                activeTab === 'reviews'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-brand-card dark:bg-[#1C1209] text-brand-text dark:text-amber-100 hover:bg-brand-secondary/40'
              }`}
            >
              ⭐ Customer Reviews ({reviews.length})
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-4 py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-left transition-all duration-300 w-full whitespace-nowrap cursor-pointer ${
                activeTab === 'gallery'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-brand-card dark:bg-[#1C1209] text-brand-text dark:text-amber-100 hover:bg-brand-secondary/40'
              }`}
            >
              📸 Media Gallery ({galleryItems.length})
            </button>
          </div>

          {/* Right Column Workspace */}
          <div className="lg:col-span-9 bg-brand-card dark:bg-[#1C1209] rounded-3xl p-6 sm:p-8 border border-brand-secondary/60 dark:border-stone-900 shadow-md">
            
            {/* ----------------- TAB: PRODUCTS ----------------- */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-brand-secondary/40 dark:border-stone-800/60 pb-4">
                  <h3 className="font-serif text-xl font-bold text-brand-text dark:text-amber-50">
                    Dessert & Cakes Catalog
                  </h3>
                  <button
                    onClick={() => {
                      setEditingProductId(null);
                      setShowAddProduct(!showAddProduct);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 active:scale-95 cursor-pointer"
                  >
                    {showAddProduct ? <X size={14} /> : <Plus size={14} />}
                    <span>{showAddProduct ? 'Cancel Form' : 'Add Dessert'}</span>
                  </button>
                </div>

                {/* Add/Edit Product form overlay */}
                {showAddProduct && (
                  <form onSubmit={handleSaveProduct} className="bg-[#FFF9F2] dark:bg-stone-950 p-6 rounded-2xl border border-brand-accent/20 dark:border-stone-900 space-y-4 shadow-inner">
                    <h4 className="font-serif text-lg font-bold text-brand-primary dark:text-brand-accent">
                      {editingProductId ? '✏️ Edit Dessert Item' : '✨ Add New Premium Item'}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Product Name *</label>
                        <input
                          type="text"
                          required
                          value={productForm.name}
                          onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                          placeholder="e.g. Lotus Biscoff Dream Cup"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Category *</label>
                        <select
                          value={productForm.category}
                          onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                        >
                          {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Price (INR ₹) *</label>
                        <input
                          type="number"
                          required
                          min={0}
                          value={productForm.price}
                          onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Rating (1 to 5) *</label>
                        <input
                          type="number"
                          required
                          min={1}
                          max={5}
                          step={0.1}
                          value={productForm.rating}
                          onChange={(e) => setProductForm({ ...productForm, rating: Number(e.target.value) })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Image URL *</label>
                        <input
                          type="text"
                          required
                          value={productForm.image}
                          onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Short Description *</label>
                      <textarea
                        required
                        rows={2}
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white resize-none"
                        placeholder="Delicate layers of chocolate..."
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Ingredients (Allergens) *</label>
                      <input
                        type="text"
                        required
                        value={productForm.ingredients}
                        onChange={(e) => setProductForm({ ...productForm, ingredients: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                        placeholder="Wheat flour, cream cheese, Belgian cocoa..."
                      />
                    </div>

                    <div className="flex flex-wrap gap-6 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100">
                        <input
                          type="checkbox"
                          checked={productForm.isEggless}
                          onChange={(e) => setProductForm({ ...productForm, isEggless: e.target.checked })}
                          className="h-4 w-4 text-brand-primary border-brand-primary/20 rounded focus:ring-brand-accent"
                        />
                        <Leaf size={14} className="text-emerald-600 inline shrink-0" />
                        <span>100% Eggless Option</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100">
                        <input
                          type="checkbox"
                          checked={productForm.isAvailable}
                          onChange={(e) => setProductForm({ ...productForm, isAvailable: e.target.checked })}
                          className="h-4 w-4 text-brand-primary border-brand-primary/20 rounded focus:ring-brand-accent"
                        />
                        <span>Currently Available (In stock)</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100">
                        <input
                          type="checkbox"
                          checked={productForm.isBestSeller}
                          onChange={(e) => setProductForm({ ...productForm, isBestSeller: e.target.checked })}
                          className="h-4 w-4 text-brand-primary border-brand-primary/20 rounded focus:ring-brand-accent"
                        />
                        <span>Promote as Best Seller</span>
                      </label>
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddProduct(false);
                          setEditingProductId(null);
                        }}
                        className="bg-stone-200 dark:bg-stone-800 text-brand-text dark:text-amber-100 px-4 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-brand-primary hover:bg-brand-accent text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <Save size={14} />
                        <span>{editingProductId ? 'Update Item' : 'Publish Dessert'}</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* Products Table */}
                <div className="overflow-x-auto border border-brand-secondary/40 dark:border-stone-800 rounded-2xl bg-[#FFF9F2] dark:bg-stone-950/40">
                  <table className="w-full text-left font-sans text-xs sm:text-sm">
                    <thead className="bg-[#FFF5EA] dark:bg-stone-900 border-b border-brand-secondary/40 dark:border-stone-800 text-brand-primary dark:text-brand-accent font-bold uppercase tracking-wider text-[11px]">
                      <tr>
                        <th className="p-4">Dessert Name</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4 text-center">Eggless</th>
                        <th className="p-4 text-center">Available</th>
                        <th className="p-4 text-center">Bestseller</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-secondary/30 dark:divide-stone-800/60">
                      {products.map(p => (
                        <tr key={p.id} className="hover:bg-brand-secondary/10 dark:hover:bg-stone-900/30">
                          <td className="p-4 font-serif font-bold text-brand-text dark:text-amber-100 flex items-center gap-3">
                            <img src={p.image} alt="" className="w-9 h-9 object-cover rounded-md shadow-sm shrink-0" />
                            <span>{p.name}</span>
                          </td>
                          <td className="p-4 text-brand-text/75 dark:text-amber-100/75 font-medium">{p.category}</td>
                          <td className="p-4 font-bold text-brand-primary dark:text-brand-accent">₹{p.price}</td>
                          <td className="p-4 text-center">
                            <span className={p.isEggless ? 'text-emerald-600 font-bold' : 'text-stone-400'}>
                              {p.isEggless ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleToggleAvailability(p.id)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                                p.isAvailable ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                              }`}
                            >
                              {p.isAvailable ? 'In Stock' : 'Out'}
                            </button>
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleToggleBestSeller(p.id)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                                p.isBestSeller ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-stone-100 text-stone-500 dark:bg-stone-900 dark:text-stone-400'
                              }`}
                            >
                              {p.isBestSeller ? 'Favorite' : 'Normal'}
                            </button>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleEditProductClick(p)}
                                className="p-1.5 bg-brand-secondary/40 hover:bg-brand-secondary text-brand-text rounded-md transition-colors cursor-pointer"
                                aria-label="Edit product"
                              >
                                <Edit3 size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="p-1.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-md transition-colors cursor-pointer"
                                aria-label="Delete product"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ----------------- TAB: CHANNELS ----------------- */}
            {activeTab === 'channels' && (
              <form onSubmit={handleSaveSettings} className="space-y-6">
                <div className="border-b border-brand-secondary/40 dark:border-stone-800/60 pb-4">
                  <h3 className="font-serif text-xl font-bold text-brand-text dark:text-amber-50">
                    Order Delivery Channels & Links
                  </h3>
                  <p className="text-xs text-brand-text/50 dark:text-amber-100/50 mt-1">
                    Directly modify contact numbers, addresses, working hours, and third-party links (Swiggy, Zomato, Instagram).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 flex items-center gap-1">
                      <Phone size={13} className="text-brand-accent" />
                      <span>WhatsApp Phone ID (No spaces, with Country Code) *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsForm.whatsappNumber}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                      placeholder="e.g. 919876543210"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 flex items-center gap-1">
                      <Phone size={13} className="text-brand-accent" />
                      <span>Support Hotline Phone *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 flex items-center gap-1">
                      <Link size={13} className="text-brand-accent" />
                      <span>Swiggy Delivery Link *</span>
                    </label>
                    <input
                      type="url"
                      required
                      value={settingsForm.swiggyLink}
                      onChange={(e) => setSettingsForm({ ...settingsForm, swiggyLink: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 flex items-center gap-1">
                      <Link size={13} className="text-brand-accent" />
                      <span>Zomato Delivery Link *</span>
                    </label>
                    <input
                      type="url"
                      required
                      value={settingsForm.zomatoLink}
                      onChange={(e) => setSettingsForm({ ...settingsForm, zomatoLink: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 flex items-center gap-1">
                      <Link size={13} className="text-brand-accent" />
                      <span>Instagram Page URL *</span>
                    </label>
                    <input
                      type="url"
                      required
                      value={settingsForm.instagramLink}
                      onChange={(e) => setSettingsForm({ ...settingsForm, instagramLink: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 flex items-center gap-1">
                      <Link size={13} className="text-brand-accent" />
                      <span>Facebook Page URL *</span>
                    </label>
                    <input
                      type="url"
                      required
                      value={settingsForm.facebookLink}
                      onChange={(e) => setSettingsForm({ ...settingsForm, facebookLink: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 font-sans">Support Email Address *</label>
                    <input
                      type="email"
                      required
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 font-sans">Kitchen Operating Hours *</label>
                    <input
                      type="text"
                      required
                      value={settingsForm.workingHours}
                      onChange={(e) => setSettingsForm({ ...settingsForm, workingHours: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase text-brand-text/80 dark:text-amber-100 font-sans">Cloud Kitchen GPS Address *</label>
                  <textarea
                    required
                    rows={2}
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full px-3 py-2.5 bg-[#FFF9F2] dark:bg-stone-950 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm dark:text-white resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="bg-brand-primary hover:bg-brand-accent text-white px-6 py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <Save size={14} />
                    <span>Save Order Configurations</span>
                  </button>
                </div>
              </form>
            )}

            {/* ----------------- TAB: REVIEWS ----------------- */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-brand-secondary/40 dark:border-stone-800/60 pb-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-brand-text dark:text-amber-50">
                      User Testimonials
                    </h3>
                    <p className="text-xs text-brand-text/50 dark:text-amber-100/50 mt-1">
                      Moderate real reviews or inject high-end customer feedbacks with direct photo displays.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddReview(!showAddReview)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                  >
                    {showAddReview ? <X size={14} /> : <Plus size={14} />}
                    <span>{showAddReview ? 'Cancel' : 'Inject Review'}</span>
                  </button>
                </div>

                {showAddReview && (
                  <form onSubmit={handleSaveReview} className="bg-[#FFF9F2] dark:bg-stone-950 p-6 rounded-2xl border border-brand-accent/20 dark:border-stone-900 space-y-4 shadow-inner">
                    <h4 className="font-serif text-lg font-bold text-brand-primary dark:text-brand-accent">Add Review Feedback</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Customer Name</label>
                        <input
                          type="text"
                          required
                          value={reviewForm.name}
                          onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none dark:text-white"
                          placeholder="e.g. Priyah Nair"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Star Rating (1 to 5)</label>
                        <select
                          value={reviewForm.rating}
                          onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none dark:text-white"
                        >
                          <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                          <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                          <option value="3">⭐⭐⭐ (3 Stars)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Avatar Image URL</label>
                        <input
                          type="text"
                          required
                          value={reviewForm.avatar}
                          onChange={(e) => setReviewForm({ ...reviewForm, avatar: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none dark:text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Avatar Quick Select</label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setReviewForm({ ...reviewForm, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80' })}
                            className="bg-stone-200 dark:bg-stone-800 p-1 text-[10px] rounded hover:bg-brand-secondary font-semibold"
                          >
                            Woman
                          </button>
                          <button
                            type="button"
                            onClick={() => setReviewForm({ ...reviewForm, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80' })}
                            className="bg-stone-200 dark:bg-stone-800 p-1 text-[10px] rounded hover:bg-brand-secondary font-semibold"
                          >
                            Man 1
                          </button>
                          <button
                            type="button"
                            onClick={() => setReviewForm({ ...reviewForm, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80' })}
                            className="bg-stone-200 dark:bg-stone-800 p-1 text-[10px] rounded hover:bg-brand-secondary font-semibold"
                          >
                            Man 2
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Customer Comment *</label>
                      <textarea
                        required
                        rows={3}
                        value={reviewForm.comment}
                        onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none dark:text-white resize-none"
                        placeholder="They have the softest cheesecakes in Bengaluru..."
                      />
                    </div>

                    <div className="flex gap-2 justify-end">
                      <button
                        type="submit"
                        className="bg-brand-primary text-white px-5 py-2 rounded-xl text-xs font-bold uppercase transition-all duration-300 cursor-pointer shadow-md"
                      >
                        Insert Review
                      </button>
                    </div>
                  </form>
                )}

                {/* List reviews */}
                <div className="space-y-3">
                  {reviews.map(r => (
                    <div key={r.id} className="p-4 bg-[#FFF9F2] dark:bg-stone-950/40 rounded-2xl border border-brand-secondary/40 dark:border-stone-900 flex justify-between items-start gap-4">
                      <div className="flex gap-3 text-left">
                        <img src={r.avatar} alt="" className="w-10 h-10 object-cover rounded-full shadow-sm shrink-0" />
                        <div>
                          <p className="font-serif font-bold text-brand-text dark:text-amber-50 text-sm">
                            {r.name} <span className="font-sans text-[10px] font-normal text-stone-400 ml-2">{r.date}</span>
                          </p>
                          <div className="flex text-amber-400 my-1">
                            {Array.from({ length: r.rating }).map((_, idx) => (
                              <Star key={idx} size={11} className="fill-amber-400" />
                            ))}
                          </div>
                          <p className="font-sans text-xs text-brand-text/75 dark:text-amber-100/75 italic leading-relaxed mt-1">
                            "{r.comment}"
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteReview(r.id)}
                        className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-md transition-colors cursor-pointer"
                        aria-label="Delete review"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ----------------- TAB: GALLERY ----------------- */}
            {activeTab === 'gallery' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-brand-secondary/40 dark:border-stone-800/60 pb-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-brand-text dark:text-amber-50">
                      Portfolio media
                    </h3>
                    <p className="text-xs text-brand-text/50 dark:text-amber-100/50 mt-1">
                      Manage visual items displaying on the Pinterest-style homepage gallery grid.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddGallery(!showAddGallery)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                  >
                    {showAddGallery ? <X size={14} /> : <Plus size={14} />}
                    <span>{showAddGallery ? 'Cancel' : 'Upload Photo'}</span>
                  </button>
                </div>

                {showAddGallery && (
                  <form onSubmit={handleSaveGalleryItem} className="bg-[#FFF9F2] dark:bg-stone-950 p-6 rounded-2xl border border-brand-accent/20 dark:border-stone-900 space-y-4 shadow-inner">
                    <h4 className="font-serif text-lg font-bold text-brand-primary dark:text-brand-accent">Add Portfolio Media</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Image URL *</label>
                        <input
                          type="text"
                          required
                          value={galleryForm.image}
                          onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none dark:text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Category Category *</label>
                        <select
                          value={galleryForm.category}
                          onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as any })}
                          className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none dark:text-white"
                        >
                          <option value="cups">Cups & Jars</option>
                          <option value="brownies">Brownies</option>
                          <option value="cookies">Cookies</option>
                          <option value="cakes">Cakes</option>
                          <option value="packaging">Packaging</option>
                          <option value="bts">Behind The Scenes</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-text/80 dark:text-amber-100 font-sans uppercase">Caption / Detail Description *</label>
                      <input
                        type="text"
                        required
                        value={galleryForm.caption}
                        onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-brand-card dark:bg-stone-900 border border-brand-primary/10 rounded-xl focus:outline-none dark:text-white"
                        placeholder="e.g. Baking fresh batch of red velvet..."
                      />
                    </div>

                    <div className="flex gap-2 justify-end">
                      <button
                        type="submit"
                        className="bg-brand-primary text-white px-5 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer"
                      >
                        Publish Photo
                      </button>
                    </div>
                  </form>
                )}

                {/* Grid items list */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {galleryItems.map(g => (
                    <div key={g.id} className="relative group rounded-xl overflow-hidden shadow border border-brand-secondary/40 dark:border-stone-900 h-32 bg-stone-100">
                      <img src={g.image} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <button
                          onClick={() => handleDeleteGalleryItem(g.id)}
                          className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-full shadow-lg transition-transform active:scale-90"
                          aria-label="Delete image"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="absolute bottom-2 left-2 bg-brand-primary/80 px-2 py-0.5 rounded text-[9px] font-sans text-white uppercase tracking-wider">
                        {g.category}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

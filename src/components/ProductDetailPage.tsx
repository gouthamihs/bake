import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Plus, Minus, Star, Heart, ArrowLeft, Camera, Send, Calendar, CheckCircle2, User } from 'lucide-react';
import { Product, Review, AppSettings } from '../types';

interface ProductDetailPageProps {
  product: Product;
  reviews: Review[];
  onAddReview: (review: Review) => void;
  onAddToCart: (product: Product, qty: number) => void;
  onOrderNow: (product: Product, qty: number) => void;
  onBackToMenu: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
}

export default function ProductDetailPage({
  product,
  reviews,
  onAddReview,
  onAddToCart,
  onOrderNow,
  onBackToMenu,
  wishlist,
  toggleWishlist
}: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const isFavorite = wishlist.includes(product.id);

  // Filter reviews for this product (and make sure hidden reviews are omitted)
  const productReviews = reviews.filter(r => r.productId === product.id && !r.isHidden);
  
  // Calculate average rating
  const totalReviews = productReviews.length;
  const averageRating = totalReviews > 0
    ? Number((productReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1))
    : 0;

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  // Photo upload handler
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    setIsSubmitting(true);

    const newReview: Review = {
      id: `review-${Date.now()}`,
      productId: product.id,
      name: name.trim(),
      rating,
      comment: comment.trim(),
      photo,
      date: new Date().toISOString().split('T')[0],
      isHidden: false
    };

    // Simulate small latency for premium feels
    setTimeout(() => {
      onAddReview(newReview);
      setName('');
      setRating(5);
      setComment('');
      setPhoto(undefined);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 600);
  };

  return (
    <section className="py-24 bg-[#FFF9F2] dark:bg-[#120B06] min-h-screen text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-brand-accent hover:underline mb-8 cursor-pointer group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Dessert Menu</span>
        </button>

        {/* Product details Master Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Product image with high contrast frame */}
          <div className="relative rounded-3xl overflow-hidden border border-[#F7E7D3] dark:border-stone-800 shadow-xl bg-[#FFF5EA] dark:bg-[#1C1209]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto aspect-[4/3] sm:aspect-video md:aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
            
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-4 right-4 bg-white/95 dark:bg-stone-900/95 p-3 rounded-full shadow-lg text-rose-500 hover:text-rose-600 active:scale-95 transition-all cursor-pointer z-10 border border-brand-secondary/35"
              aria-label="Add to wishlist"
            >
              <Heart size={18} className={isFavorite ? 'fill-rose-500' : ''} />
            </button>

            {/* Overlays / Badge badges */}
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
              {product.isEggless && (
                <span className="bg-emerald-600/95 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span>100% Eggless</span>
                </span>
              )}
              {product.isAvailable ? (
                <span className="bg-[#5A3A22]/95 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm">
                  Available Today
                </span>
              ) : (
                <span className="bg-red-600/95 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm">
                  Sold Out
                </span>
              )}
            </div>
          </div>

          {/* RIGHT: Meta Details, Selector, Add-to-Cart */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-brand-accent dark:text-amber-300 font-sans uppercase tracking-widest block mb-2">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text dark:text-amber-50 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4">
                <span className="font-sans text-3xl font-extrabold text-brand-primary dark:text-brand-accent">
                  ₹{product.price}
                </span>

                <span className="text-[#F7E7D3]/80 dark:text-stone-800 text-lg">|</span>

                {/* Rating display */}
                <div className="flex items-center gap-1.5 text-amber-500 font-sans">
                  {totalReviews > 0 ? (
                    <>
                      <Star size={16} className="fill-amber-500" />
                      <span className="text-sm font-bold text-brand-text dark:text-amber-100">
                        {averageRating} <span className="text-brand-text/50 dark:text-amber-100/50">({totalReviews} {totalReviews === 1 ? 'review' : 'reviews'})</span>
                      </span>
                    </>
                  ) : (
                    <span className="text-sm font-semibold text-brand-text/60 dark:text-amber-100/60">
                      ⭐ No ratings yet • Be the first customer to review this product.
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="font-sans text-sm sm:text-base text-brand-text/80 dark:text-amber-100/80 leading-relaxed">
              {product.description}
            </p>

            {/* Ingredients Section */}
            <div className="bg-[#FFF5EA] dark:bg-[#1C1209] p-5 rounded-2xl border border-[#F7E7D3] dark:border-stone-800/80 space-y-1.5">
              <h3 className="font-serif font-bold text-brand-primary dark:text-brand-accent text-sm tracking-wider uppercase">
                Artisanal Key Ingredients
              </h3>
              <p className="font-sans text-xs italic text-brand-text/70 dark:text-amber-100/70 leading-relaxed">
                {product.ingredients}
              </p>
            </div>

            {/* Quantity and Order Row */}
            <div className="pt-4 border-t border-[#F7E7D3]/40 dark:border-stone-800/60 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-brand-text/50 dark:text-amber-100/50 uppercase tracking-widest font-sans">
                  Select Quantity
                </span>

                {product.isAvailable && (
                  <div className="flex items-center border border-brand-primary/20 dark:border-stone-700 bg-white dark:bg-stone-900 rounded-xl overflow-hidden shadow-sm">
                    <button
                      onClick={handleDecrement}
                      className="px-4 py-2.5 hover:bg-[#F7E7D3]/40 text-brand-text dark:text-amber-100 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-5 py-2.5 font-mono text-sm font-bold text-brand-primary dark:text-brand-accent">
                      {quantity}
                    </span>
                    <button
                      onClick={handleIncrement}
                      className="px-4 py-2.5 hover:bg-[#F7E7D3]/40 text-brand-text dark:text-amber-100 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Order Buttons Grid */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    setQuantity(1);
                  }}
                  disabled={!product.isAvailable}
                  className="w-full bg-white dark:bg-stone-950 hover:bg-[#F7E7D3]/20 disabled:opacity-40 text-brand-text dark:text-amber-100 border border-[#F7E7D3] dark:border-stone-800 py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  Add To Cart
                </button>
                <button
                  onClick={() => {
                    onOrderNow(product, quantity);
                    setQuantity(1);
                  }}
                  disabled={!product.isAvailable}
                  className="w-full bg-brand-primary hover:bg-brand-accent disabled:bg-stone-300 text-white py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  Order Now
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Divider */}
        <div className="h-px bg-[#F7E7D3]/40 dark:border-stone-800/60 my-16" />

        {/* REVIEWS SEGMENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Reviews List Column (7/12) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-brand-text dark:text-amber-50">
              Customer Reviews
            </h2>

            {productReviews.length === 0 ? (
              <div className="bg-[#FFF5EA]/50 dark:bg-stone-950/20 border border-dashed border-[#F7E7D3] dark:border-stone-800/80 rounded-2xl p-8 text-center space-y-2">
                <span className="text-2xl">⭐</span>
                <h4 className="font-serif font-bold text-brand-text dark:text-amber-100 text-base">No ratings yet</h4>
                <p className="font-sans text-xs sm:text-sm text-brand-text/60 dark:text-amber-100/60 max-w-sm mx-auto">
                  Be the first customer to review this premium dessert. Share your baking experience with our chefs!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-brand-card dark:bg-[#1C1209] p-5 rounded-2xl border border-[#F7E7D3]/60 dark:border-stone-800/80 space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        {rev.avatar ? (
                          <img
                            src={rev.avatar}
                            alt={rev.name}
                            className="w-10 h-10 rounded-full object-cover border border-[#F7E7D3]"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#F7E7D3] dark:bg-stone-800 text-brand-primary dark:text-brand-accent flex items-center justify-center">
                            <User size={16} />
                          </div>
                        )}
                        <div>
                          <h4 className="font-sans font-bold text-brand-text dark:text-amber-50 text-sm leading-tight">
                            {rev.name}
                          </h4>
                          <span className="font-sans text-[10px] text-brand-text/50 dark:text-amber-100/50 flex items-center gap-1">
                            <Calendar size={10} />
                            {rev.date}
                          </span>
                        </div>
                      </div>

                      {/* Score Stars */}
                      <div className="flex gap-0.5 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < rev.rating ? 'fill-amber-500' : ''}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-brand-text/85 dark:text-amber-100/80 leading-relaxed">
                      {rev.comment}
                    </p>

                    {/* Customer-uploaded Photo */}
                    {rev.photo && (
                      <div className="relative rounded-lg overflow-hidden border border-brand-secondary max-w-xs mt-2">
                        <img
                          src={rev.photo}
                          alt="Customer review upload"
                          className="max-h-40 w-auto object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Review Column (5/12) */}
          <div className="lg:col-span-5 bg-brand-card dark:bg-[#1C1209] p-6 rounded-2xl border border-[#F7E7D3] dark:border-stone-800 shadow-sm space-y-6">
            <div className="border-b border-[#F7E7D3]/40 dark:border-stone-800 pb-3">
              <h3 className="font-serif text-lg font-bold text-brand-text dark:text-amber-100">
                Write a Review
              </h3>
              <p className="font-sans text-[11px] text-brand-text/50 dark:text-amber-100/50 mt-0.5">
                Share your tasting feedback to inspire our kitchen staff!
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans block">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white"
                />
              </div>

              {/* Stars selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans block">
                  Your Rating
                </label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="text-amber-500 hover:scale-110 active:scale-95 transition-all p-0.5 cursor-pointer"
                    >
                      <Star
                        size={24}
                        className={star <= rating ? 'fill-amber-500' : 'text-amber-200 dark:text-stone-700'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment text */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans block">
                  Review Details
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe the dessert density, chocolate flavour, sweetness, and overall baking quality..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-stone-900 border border-[#F7E7D3] dark:border-stone-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent text-xs sm:text-sm dark:text-white resize-none"
                />
              </div>

              {/* Photo Upload (Optional) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans block">
                  Upload Dessert Photo <span className="text-[10px] lowercase text-brand-text/40">(Optional)</span>
                </label>
                
                <div className="flex items-center gap-3">
                  <label className="bg-white dark:bg-stone-950 hover:bg-[#F7E7D3]/10 border border-[#F7E7D3] dark:border-stone-800 px-4 py-2.5 rounded-xl cursor-pointer text-[10px] font-bold uppercase tracking-wider text-brand-text dark:text-amber-100 flex items-center gap-1.5 active:scale-95 transition-all shadow-sm">
                    <Camera size={14} className="text-brand-accent" />
                    <span>Select Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </label>

                  {photo && (
                    <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 animate-fadeIn">
                      <CheckCircle2 size={12} />
                      Attached!
                    </span>
                  )}
                </div>

                {photo && (
                  <div className="relative rounded-lg overflow-hidden border border-brand-secondary max-w-[120px] mt-2">
                    <img
                      src={photo}
                      alt="Review thumb upload preview"
                      className="h-16 w-auto object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setPhoto(undefined)}
                      className="absolute top-1 right-1 bg-black/60 hover:bg-black/80 text-white rounded-full p-0.5 scale-75"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>

              {/* Status messages */}
              {submitSuccess && (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 p-3 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 size={14} />
                  <span>Review submitted successfully! Updated dynamically.</span>
                </div>
              )}

              {/* Submit trigger */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-primary hover:bg-brand-accent disabled:bg-stone-300 text-white py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95"
              >
                {isSubmitting ? (
                  <span>Submitting Review...</span>
                ) : (
                  <>
                    <Send size={12} />
                    <span>Submit Review</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

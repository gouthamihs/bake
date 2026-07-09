import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Review } from '../types';

interface ReviewsProps {
  reviews: Review[];
}

export default function Reviews({ reviews }: ReviewsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play interval
  useEffect(() => {
    if (reviews.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  const handlePrev = () => {
    if (reviews.length === 0) return;
    setActiveIndex(prev => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    if (reviews.length === 0) return;
    setActiveIndex(prev => (prev + 1) % reviews.length);
  };

  const activeReview = reviews[activeIndex];

  return (
    <section id="reviews" className="py-24 bg-[#FFF9F2] dark:bg-[#120B06] overflow-hidden text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-12 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            Customer Love
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            Sweet Words From Our Patrons
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
        </div>

        {/* Carousel Container */}
        <div className="relative bg-brand-card dark:bg-[#1C1209] border border-brand-secondary/80 dark:border-stone-800 rounded-3xl p-8 sm:p-12 shadow-md hover:shadow-xl transition-all duration-500">
          
          {/* Quote Icon */}
          <div className="absolute top-6 right-8 text-brand-secondary dark:text-stone-800 opacity-60">
            <Quote size={50} className="fill-brand-secondary dark:fill-stone-800" />
          </div>

          <div className="min-h-[220px] flex flex-col justify-center relative">
            {reviews.length === 0 ? (
              <div className="text-center space-y-4 py-6">
                <span className="text-3xl">⭐</span>
                <h4 className="font-serif text-lg font-bold text-brand-text dark:text-amber-100">
                  No Ratings Yet
                </h4>
                <p className="font-sans text-xs sm:text-sm text-brand-text/60 dark:text-amber-100/60 max-w-md mx-auto leading-relaxed">
                  Initially there are no reviews on this gourmet bakery. Be the first customer to review our desserts! Purchase any item and leave your feedback on its details page.
                </p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 text-center sm:text-left"
                >
                  {/* Rating Stars */}
                  <div className="flex justify-center sm:justify-start text-amber-500 gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={i < activeReview.rating ? 'fill-amber-500' : ''}
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <blockquote className="font-serif text-lg sm:text-xl italic text-brand-text dark:text-amber-100 leading-relaxed font-medium">
                    "{activeReview.comment}"
                  </blockquote>

                  {/* Reviewer Meta */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-brand-secondary/50 dark:border-stone-800">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-accent/50 shadow-md bg-[#FFF5EA]">
                      {activeReview.avatar ? (
                        <img
                          src={activeReview.avatar}
                          alt={activeReview.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-brand-primary text-xl font-bold font-serif">
                          {activeReview.name[0]}
                        </div>
                      )}
                    </div>
                    <div className="text-center sm:text-left">
                      <cite className="font-serif text-base font-bold text-brand-primary dark:text-brand-accent not-italic">
                        {activeReview.name}
                      </cite>
                      <p className="font-sans text-xs text-brand-text/50 dark:text-amber-100/50 mt-0.5">
                        Verified Gourmet Customer • Bengaluru
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Navigation Buttons */}
          {reviews.length > 0 && (
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="bg-brand-primary hover:bg-brand-accent text-white p-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 active:scale-90 cursor-pointer"
                aria-label="Previous Review"
              >
                <ChevronLeft size={18} />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-6 bg-brand-accent'
                        : 'w-2.5 bg-brand-text/20 dark:bg-amber-100/20 hover:bg-brand-accent/50'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="bg-brand-primary hover:bg-brand-accent text-white p-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 active:scale-90 cursor-pointer"
                aria-label="Next Review"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}

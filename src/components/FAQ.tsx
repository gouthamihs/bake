import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Where do you deliver? (Delivery areas)',
    answer: 'We deliver fresh baked items all across Bengaluru! Major active areas include HSR Layout, Koramangala, Indiranagar, Jayanagar, Whitefield, Marathahalli, Electronic City, and Bellandur. Delivery charges vary based on distance from our cloud kitchen in HSR Layout.'
  },
  {
    question: 'How do I order custom cakes?',
    answer: 'For custom cakes (anniversaries, birthdays, weddings, unique theme designs), please contact us directly on WhatsApp at least 48 to 72 hours in advance. You can share your reference photos, preferred flavors, guest count, and we will custom-craft it with pure love.'
  },
  {
    question: 'Do you offer same-day delivery?',
    answer: 'Yes! We support same-day delivery for our regular dessert cups, brownies, cookies, and selected cupcakes. Standard orders placed before 4:00 PM are baked, packed, and dispatched on the very same day. For customized celebration cakes, we require a minimum 24-48 hours warning.'
  },
  {
    question: 'What are the available payment methods?',
    answer: 'We accept secure digital payment methods including UPI (Google Pay, PhonePe, Paytm), Direct Bank Transfer, and Credit/Debit Cards. Payment details are sent upon order confirmation on WhatsApp. Currently, we do not accept Cash on Delivery (COD) for custom orders.'
  },
  {
    question: 'Are all your bakes 100% eggless?',
    answer: 'Almost 95% of our menu is 100% eggless by default, keeping in mind pure vegetarian preferences! Our signature Dessert Cups, Oreo Cheesecakes, Fudge Jars, and Celebration Cakes are completely eggless. Any item containing egg (such as our French Macarons) is clearly marked with a badge.'
  },
  {
    question: 'What is your cancellation and refund policy?',
    answer: 'Since our desserts are handcrafted-to-order individually, cancellations for standard orders are accepted up to 12 hours before delivery with a full refund. For custom tier-cakes, cancellations are accepted up to 24 hours in advance with a 75% refund. No refunds are issued for same-day delivery cancellations.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[#FFF9F2] dark:bg-[#120B06]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-16 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            Have Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            Frequently Asked Queries
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm mt-3">
            Everything you need to know about placing orders, delivery timelines, custom bakes, and safety standards.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 text-left">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-brand-card dark:bg-[#1C1209] rounded-2xl border border-brand-secondary/80 dark:border-stone-800 shadow-sm overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-brand-accent shrink-0" />
                    <span className="font-serif text-base sm:text-lg font-bold text-brand-text dark:text-amber-50">
                      {item.question}
                    </span>
                  </div>
                  <div className="bg-brand-secondary dark:bg-stone-900 p-1.5 rounded-full text-brand-primary dark:text-brand-accent shrink-0">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="border-t border-brand-secondary/40 dark:border-stone-800/60"
                    >
                      <div className="p-6 font-sans text-xs sm:text-sm text-brand-text/80 dark:text-amber-100/80 leading-relaxed bg-[#FFFBF7] dark:bg-stone-950/40">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

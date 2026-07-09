import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Coffee, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#FFF9F2] dark:bg-[#120B06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Story Images */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Visual Backdrops */}
            <div className="absolute -top-6 -left-6 w-48 h-48 rounded-2xl bg-brand-accent/5 -z-10" />
            <div className="absolute -bottom-6 -right-6 w-64 h-64 rounded-full bg-[#FFF5EA] dark:bg-[#1C1209] -z-10" />

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden shadow-lg h-72 w-full border border-brand-secondary dark:border-stone-800"
              >
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80"
                  alt="Whisking premium chocolate"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="space-y-4 pt-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="rounded-2xl overflow-hidden shadow-lg h-36 w-full border border-brand-secondary dark:border-stone-800"
                >
                  <img
                    src="https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&w=400&q=80"
                    alt="Packaging bakes"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="rounded-2xl overflow-hidden shadow-lg h-36 w-full border border-brand-secondary dark:border-stone-800"
                >
                  <img
                    src="https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=400&q=80"
                    alt="Cake close up"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
              Our Story & Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
              Handcrafted in Bengaluru, Baked with Pure Passion
            </h2>
            <div className="h-0.5 w-16 bg-brand-accent mt-2" />

            <div className="space-y-4 font-sans text-brand-text/80 dark:text-amber-100/80 text-sm sm:text-base leading-relaxed">
              <p>
                Welcome to <strong>Moonlit Bakes</strong>, where baking is not just an industry but a culinary love letter. 
                What started as a humble home-kitchen exploration has bloomed into a premier cloud confectionery. We are dedicated 
                to providing top-tier, luxury baked treats directly to dessert lovers in Bengaluru.
              </p>
              <p>
                Our philosophy is simple: we believe that desserts should be as beautiful to behold as they are delicious to taste. 
                That is why every dessert cup, decadent brownie jar, and bespoke celebration cake is crafted meticulously by hand. 
                We operate on a made-to-order basis, guaranteeing that your treats are served at peak freshness.
              </p>
            </div>

            {/* Core Values / Features Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-brand-secondary dark:border-stone-800">
              <div className="flex items-start gap-3">
                <div className="bg-[#FFF5EA] dark:bg-stone-900 p-2 rounded-lg text-brand-primary dark:text-brand-accent shrink-0 mt-0.5">
                  <Heart size={16} />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-brand-text dark:text-amber-100 text-sm">Made with Love</h3>
                  <p className="font-sans text-xs text-brand-text/60 dark:text-amber-100/60 mt-0.5">Each batch is mixed and piped individually by master home chefs.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#FFF5EA] dark:bg-stone-900 p-2 rounded-lg text-brand-primary dark:text-brand-accent shrink-0 mt-0.5">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-brand-text dark:text-amber-100 text-sm">Premium Quality</h3>
                  <p className="font-sans text-xs text-brand-text/60 dark:text-amber-100/60 mt-0.5">We source Belgian chocolate, organic vanilla, and local farm dairy.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#FFF5EA] dark:bg-stone-900 p-2 rounded-lg text-brand-primary dark:text-brand-accent shrink-0 mt-0.5">
                  <Coffee size={16} />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-brand-text dark:text-amber-100 text-sm">Fresh Ingredients</h3>
                  <p className="font-sans text-xs text-brand-text/60 dark:text-amber-100/60 mt-0.5">No artificial preservatives, mock creams, or stale pre-mix powders.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#FFF5EA] dark:bg-stone-900 p-2 rounded-lg text-brand-primary dark:text-brand-accent shrink-0 mt-0.5">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-brand-text dark:text-amber-100 text-sm">Custom Orders Available</h3>
                  <p className="font-sans text-xs text-brand-text/60 dark:text-amber-100/60 mt-0.5">Hosting a party? WhatsApp us to customize flavors and toppings.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 text-xs font-semibold text-brand-accent dark:text-amber-300 tracking-wider uppercase font-sans">
              ★ Highly rated for hygiene, presentation, and intense flavor.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

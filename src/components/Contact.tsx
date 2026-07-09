import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Send, CheckCircle } from 'lucide-react';
import { AppSettings } from '../types';

interface ContactProps {
  settings: AppSettings;
}

export default function Contact({ settings }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      // Simulate submission
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#FFF5EA] dark:bg-[#1C1209]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-16 text-center max-w-2xl mx-auto">
          <span className="text-brand-accent font-sans text-sm font-semibold tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text dark:text-amber-50">
            We'd Love to Hear From You
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mx-auto mt-2" />
          <p className="text-brand-text/70 dark:text-amber-100/70 font-sans text-sm">
            Have questions about customized cakes, allergen details, bulk orders or event catering? Feel free to contact us.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Info & Map */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="bg-brand-card dark:bg-[#120B06] p-8 rounded-3xl border border-brand-secondary/80 dark:border-stone-800 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-brand-text dark:text-amber-50">
                Moonlit Headquarters
              </h3>
              
              <div className="space-y-4 font-sans text-sm text-brand-text/80 dark:text-amber-100/80">
                <div className="flex items-start gap-3.5">
                  <MapPin size={18} className="text-brand-accent shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone size={18} className="text-brand-accent shrink-0" />
                  <span>{settings.phone}</span>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail size={18} className="text-brand-accent shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-brand-accent transition-colors">
                    {settings.email}
                  </a>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock size={18} className="text-brand-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-primary dark:text-brand-accent">Working Hours</p>
                    <p className="text-xs text-brand-text/65 dark:text-amber-100/60 mt-0.5">{settings.workingHours}</p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-brand-secondary/50 dark:border-stone-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-text/50 dark:text-amber-100/50 mb-3">
                  Follow Our Baking Journey
                </p>
                <div className="flex gap-3">
                  <a
                    href={settings.instagramLink}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#FFF9F2] dark:bg-stone-900 border border-brand-primary/10 hover:border-brand-accent p-2.5 rounded-full text-brand-text dark:text-amber-100 transition-all duration-300 hover:scale-105"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href={settings.facebookLink}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#FFF9F2] dark:bg-stone-900 border border-brand-primary/10 hover:border-brand-accent p-2.5 rounded-full text-brand-text dark:text-amber-100 transition-all duration-300 hover:scale-105"
                    aria-label="Facebook"
                  >
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map Embedded iframe */}
            <div className="rounded-3xl overflow-hidden border border-brand-secondary/80 dark:border-stone-800 shadow-md h-64 bg-stone-100 relative group">
              <iframe
                title="Moonlit Bakes Location Map"
                src={settings.mapsLink && settings.mapsLink.includes('google.com/maps/embed') ? settings.mapsLink : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.751333423714!2d77.6222378!3d12.9234856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae148d5dcd2d4b%3A0xe9ef652a6a683ec2!2sHSR%20Layout%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1719223792601!5m2!1sen!2sin"}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {settings.mapsLink && (
                <div className="absolute bottom-4 right-4 z-10">
                  <a
                    href={settings.mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white hover:bg-brand-accent dark:bg-stone-900 dark:hover:bg-brand-accent text-brand-text dark:text-amber-50 hover:text-white dark:hover:text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg transition-all flex items-center gap-1.5 border border-brand-secondary/30"
                  >
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-brand-card dark:bg-[#120B06] p-8 sm:p-10 rounded-3xl border border-brand-secondary/80 dark:border-stone-800 shadow-md">
              <h3 className="font-serif text-2xl font-bold text-brand-text dark:text-amber-50 text-left mb-2">
                Send Us a Note
              </h3>
              <p className="font-sans text-xs sm:text-sm text-brand-text/70 dark:text-amber-100/70 text-left mb-8">
                Your messages are sent straight to our chief chef. We typically reply within a couple of hours.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 rounded-2xl p-8 text-center space-y-4"
                >
                  <div className="mx-auto bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 w-12 h-12 rounded-full flex items-center justify-center">
                    <CheckCircle size={24} />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-emerald-800 dark:text-emerald-300">
                    Message Sent Successfully!
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-emerald-700/80 dark:text-emerald-400/70 max-w-md mx-auto">
                    Thank you for reaching out to Moonlit Bakes. We have received your query and will contact you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FFF9F2] dark:bg-stone-900 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                        placeholder="Ananya Sharma"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FFF9F2] dark:bg-stone-900 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                        placeholder="ananya@gmail.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-semibold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FFF9F2] dark:bg-stone-900 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-brand-text/80 dark:text-amber-100/80 uppercase tracking-wider font-sans">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FFF9F2] dark:bg-stone-900 border border-brand-primary/20 dark:border-stone-800 rounded-xl font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent dark:text-white resize-none"
                      placeholder="Hi Moonlit Bakes! I would love to order a customized 2-tier chocolate cake for my mother's birthday..."
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-brand-primary hover:bg-brand-accent text-white font-sans text-xs font-semibold uppercase tracking-wider py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send size={14} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Utensils, ArrowRight, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const HeroSection = () => {
  const { settings } = useRestaurant();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0a0b0e]">
      {/* Background Imagery with Smooth Zoom & Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="w-full h-full"
        >
          <img
            src={settings.heroImage || "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80"}
            alt="Pakistani Charcoal BBQ & Karahi"
            className="w-full h-full object-cover object-center brightness-[0.38] contrast-[1.1]"
          />
        </motion.div>

        {/* Multi-layered Gradients for Deep Contrast & Warm Ember Mood */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e12] via-[#0d0e12]/60 to-[#0d0e12]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0e12] via-transparent to-[#0d0e12]/80" />
        <div className="absolute inset-0 bg-radial-at-c from-amber-500/10 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Decorative Subtle Ember Sparks */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-72 h-72 bg-amber-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Tagline Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium mb-6 shadow-lg shadow-amber-500/10"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Namak Mandi, Peshawar • Traditional BBQ & Dining</span>
          </motion.div>

          {/* Restaurant Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-4"
          >
            {settings.restaurantName || "Nisar Charsi Tikka"}
          </motion.h1>

          {/* Subtitle / Focus Headline */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-xl sm:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent mb-6 max-w-3xl"
          >
            {settings.heroHeadline || "Traditional Pakistani BBQ & Dining"}
          </motion.p>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-zinc-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
          >
            {settings.heroDescription || "Experience authentic coal-fired tikkas, rich cast-iron karahis, and heritage Peshawari flavours. Freshly prepared to order."}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              to="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold px-8 py-3.5 rounded-xl text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group"
            >
              <Utensils className="w-5 h-5 text-black" />
              <span>View Menu</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/order"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-3.5 rounded-xl text-base border border-white/15 hover:border-amber-500/40 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Flame className="w-5 h-5 text-amber-400" />
              <span>Order / Enquire</span>
            </Link>
          </motion.div>

          {/* Highlights Mini Banner */}
          <motion.div
            variants={itemVariants}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl pt-8 border-t border-white/10 text-left"
          >
            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-xl border border-white/5">
              <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider block">Specialty</span>
              <span className="text-white text-sm font-medium">Charsi Tikka & Karahi</span>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-xl border border-white/5">
              <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider block">Origin</span>
              <span className="text-white text-sm font-medium">Namak Mandi, Peshawar</span>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-xl border border-white/5">
              <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider block">Preparation</span>
              <span className="text-white text-sm font-medium">Live Charcoal Grill</span>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-xl border border-white/5">
              <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider block">Prototype</span>
              <span className="text-zinc-300 text-sm font-medium">Concept Demo</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Utensils, ArrowRight } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const CallToAction = () => {
  const { settings } = useRestaurant();

  return (
    <section className="py-20 bg-gradient-to-b from-[#0a0b0e] to-[#0d0e12] relative overflow-hidden border-t border-white/5">
      {/* Warm Ambient Glow */}
      <div className="absolute inset-0 bg-radial-at-c from-amber-600/15 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-[#171822] via-[#202230] to-[#171822] rounded-3xl p-8 sm:p-14 border border-amber-500/30 shadow-2xl relative overflow-hidden ember-glow"
        >
          {/* Subtle Ember Decoration */}
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto mb-6">
            <Flame className="w-7 h-7" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif tracking-tight mb-4">
            Ready to Taste Traditional Pakistani BBQ?
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Browse our full digital menu of char-grilled tikkas, slow-simmered mutton karahis, and order enquiries.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold px-8 py-3.5 rounded-xl text-base shadow-lg shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Utensils className="w-5 h-5 text-black" />
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </Link>

            <Link
              to="/order"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-3.5 rounded-xl text-base border border-white/15 hover:border-amber-500/40 backdrop-blur-md transition-all cursor-pointer"
            >
              <span>Submit Order Enquiry</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, UtensilsCrossed, Sparkles, Coffee, ChefHat, ArrowUpRight } from 'lucide-react';
import { apiClient } from '../../api/client';

const categoryIcons = {
  tikka: Flame,
  karahi: UtensilsCrossed,
  bbq: Flame,
  pakistani: ChefHat,
  'breads-sides': Sparkles,
  drinks: Coffee
};

export const CategoryGrid = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await apiClient.get('/categories');
        if (res.success && res.data) {
          setCategories(res.data);
        }
      } catch (err) {
        console.warn('Failed to load categories:', err);
      }
    };
    fetchCats();
  }, []);

  return (
    <section className="py-20 bg-[#0a0b0e] relative border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest block mb-2">
            Explore Categories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-tight">
            Traditional Food Categories
          </h2>
          <p className="text-zinc-400 text-sm mt-2">
            From smoky char-grilled skewers to sizzling cast-iron karahis and freshly baked clay-oven breads.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => {
            const Icon = categoryIcons[cat.slug] || Flame;

            return (
              <motion.div
                key={cat.id || cat._id || index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Link
                  to={`/menu?category=${encodeURIComponent(cat.name)}`}
                  className="group block bg-gradient-to-b from-[#161722] to-[#12131b] p-6 rounded-2xl border border-white/10 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/60 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-amber-400 group-hover:bg-white/10 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white font-serif group-hover:text-amber-400 transition-colors mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                    {cat.description || "Authentic culinary specialty prepared freshly to order."}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

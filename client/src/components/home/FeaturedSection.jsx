import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, ArrowRight, Plus, Check } from 'lucide-react';
import { apiClient } from '../../api/client';
import { SafeImage } from '../common/SafeImage';
import { useCart } from '../../context/CartContext';

export const FeaturedSection = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const [addedMap, setAddedMap] = useState({});

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get('/menu?isFeatured=true');
        if (res.success && res.data) {
          setItems(res.data.slice(0, 6));
        }
      } catch (err) {
        console.warn('Failed to load featured items:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleAdd = (item, e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(item, 1);
    setAddedMap(prev => ({ ...prev, [item.id || item._id]: true }));
    setTimeout(() => {
      setAddedMap(prev => ({ ...prev, [item.id || item._id]: false }));
    }, 1500);
  };

  return (
    <section className="py-20 bg-[#0d0e12] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Flame className="w-4 h-4" />
              <span>Signature Selections</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-tight">
              Featured Traditional Dishes
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl">
              Authentic coal-smoked tikkas and rich wok karahis cooked in the traditional Namak Mandi style.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="rounded-2xl bg-[#15161f] border border-white/5 h-96 skeleton-shimmer" />
            ))}
          </div>
        ) : (
          /* Cards Grid with Framer Motion */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => {
              const isAdded = addedMap[item.id || item._id];

              return (
                <motion.div
                  key={item.id || item._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-[#14151e] rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-black/50 flex flex-col justify-between"
                >
                  <Link to={`/menu/${item.id || item._id}`} className="block flex-1">
                    {/* Food Image with Hover Zoom */}
                    <div className="relative overflow-hidden aspect-[16/10]">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        aspectRatio="aspect-[16/10]"
                        fallbackTitle={item.name}
                        className="group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14151e] via-transparent to-transparent opacity-80" />

                      {/* Badge if available */}
                      {item.badge && (
                        <span className="absolute top-3 left-3 bg-amber-500 text-black text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-md">
                          {item.badge}
                        </span>
                      )}

                      {/* Category Pill */}
                      <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-zinc-300 text-[10px] font-medium px-2.5 py-0.5 rounded-full border border-white/10">
                        {item.category}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors font-serif line-clamp-1">
                            {item.name}
                          </h3>
                        </div>

                        <p className="text-zinc-400 text-xs line-clamp-2 leading-relaxed mb-4">
                          {item.description}
                        </p>
                      </div>

                      {/* Portion & Price row */}
                      <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-semibold text-zinc-400 block tracking-wider">
                            {item.portion || "Standard Portion"}
                          </span>
                          <span className="text-xs font-semibold text-amber-300/90 block">
                            {item.price || "Price to be confirmed"}
                          </span>
                        </div>

                        <button
                          onClick={(e) => handleAdd(item, e)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all transform active:scale-95 ${
                            isAdded
                              ? 'bg-emerald-500 text-black'
                              : 'bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/30'
                          }`}
                          aria-label={`Add ${item.name} to order enquiry`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Order</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

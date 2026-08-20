import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Flame, Plus, Check, Filter, Utensils, AlertCircle } from 'lucide-react';
import { apiClient } from '../api/client';
import { SafeImage } from '../components/common/SafeImage';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';

export const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { settings } = useRestaurant();
  const [addedMap, setAddedMap] = useState({});

  // Sync category state with searchParams
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [menuRes, catRes] = await Promise.all([
          apiClient.get('/menu'),
          apiClient.get('/categories')
        ]);

        if (menuRes.success && menuRes.data) {
          setItems(menuRes.data);
        }
        if (catRes.success && catRes.data) {
          setCategories(catRes.data);
        }
      } catch (err) {
        console.warn('Failed to load menu data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCategorySelect = (catName) => {
    setSelectedCategory(catName);
    if (catName === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catName);
    }
    setSearchParams(searchParams);
  };

  const handleAdd = (item, e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(item, 1);
    setAddedMap(prev => ({ ...prev, [item.id || item._id]: true }));
    setTimeout(() => {
      setAddedMap(prev => ({ ...prev, [item.id || item._id]: false }));
    }, 1500);
  };

  // Filtered menu items
  const filteredItems = items.filter(item => {
    const matchesCategory =
      selectedCategory === 'All' ||
      item.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0d0e12] pt-8 pb-24 text-zinc-100">
      {/* Page Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Utensils className="w-3.5 h-3.5" />
          <span>Digital Menu & Specialties</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
          Authentic Menu
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mt-2">
          Explore our coal-fired tikkas, slow-braised karahis, and traditional Peshawari delicacies.
        </p>

        {/* Pricing notice badge */}
        <div className="mt-4 inline-flex items-center gap-2 bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs px-4 py-1.5 rounded-full">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Prices marked as "Price to be confirmed" are demo representations.</span>
        </div>
      </div>

      {/* Filter and Search Bar Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#14151e] p-4 rounded-2xl border border-white/10 shadow-lg">
          {/* Live Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes (e.g., Tikka, Karahi)..."
              className="w-full bg-[#1c1e2a] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Pill Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => handleCategorySelect('All')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                  : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              All Dishes
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id || cat._id}
                onClick={() => handleCategorySelect(cat.name)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory.toLowerCase() === cat.name.toLowerCase()
                    ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                    : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="rounded-2xl bg-[#14151e] border border-white/5 h-96 skeleton-shimmer" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-[#14151e] rounded-3xl border border-white/5 p-8 max-w-lg mx-auto">
            <Utensils className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white font-serif">No dishes found</h3>
            <p className="text-xs text-zinc-400 mt-1 mb-6">
              No menu items match your search "{searchQuery}" in category "{selectedCategory}".
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-5 py-2 rounded-xl bg-amber-500 text-black font-semibold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredItems.map((item) => {
                const isAdded = addedMap[item.id || item._id];

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={item.id || item._id}
                    className="group bg-[#14151e] rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-black/60 flex flex-col justify-between"
                  >
                    <Link to={`/menu/${item.id || item._id}`} className="block flex-1">
                      {/* Image Thumbnail */}
                      <div className="relative overflow-hidden aspect-[16/10]">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          aspectRatio="aspect-[16/10]"
                          fallbackTitle={item.name}
                          className="group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#14151e] via-transparent to-transparent opacity-80" />

                        {/* Special Badge */}
                        {item.badge && (
                          <span className="absolute top-3 left-3 bg-amber-500 text-black text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-md">
                            {item.badge}
                          </span>
                        )}

                        {/* Availability Pill */}
                        <span
                          className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md border ${
                            item.isAvailable !== false
                              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30'
                              : 'bg-red-950/80 text-red-300 border-red-500/30'
                          }`}
                        >
                          {item.isAvailable !== false ? 'Available' : 'Unavailable'}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors font-serif line-clamp-1">
                              {item.name}
                            </h3>
                          </div>

                          <p className="text-zinc-400 text-xs line-clamp-2 leading-relaxed mb-4">
                            {item.description}
                          </p>
                        </div>

                        {/* Portion, Price & Action button */}
                        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-semibold text-zinc-400 block tracking-wider">
                              {item.portion || "Serving"}
                            </span>
                            <span className="text-xs font-semibold text-amber-300/90 block">
                              {item.price || "Price to be confirmed"}
                            </span>
                          </div>

                          <button
                            onClick={(e) => handleAdd(item, e)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all transform active:scale-95 cursor-pointer ${
                              isAdded
                                ? 'bg-emerald-500 text-black'
                                : 'bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/30'
                            }`}
                            aria-label={`Add ${item.name} to enquiry`}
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
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

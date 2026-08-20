import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Eye, Tag, AlertCircle } from 'lucide-react';
import { apiClient } from '../api/client';
import { SafeImage } from '../components/common/SafeImage';
import { Lightbox } from '../components/common/Lightbox';

export const GalleryPage = () => {
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get('/gallery');
        if (res.success && res.data) {
          setItems(res.data);
        }
      } catch (err) {
        console.warn('Failed to load gallery:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const categories = ['All', 'Food', 'Ambiance', 'Kitchen & Grill', 'Drinks'];

  const filteredItems = items.filter(item => {
    if (selectedCategory === 'All') return true;
    return (item.category || '').toLowerCase() === selectedCategory.toLowerCase();
  });

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0d0e12] pt-8 pb-24 text-zinc-100">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Visual Memories & Food Art</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
          Restaurant & Food Gallery
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mt-2">
          Experience the ambiance, live charcoal kitchen craft, and signature dishes through our visual collection.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                  : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="rounded-2xl bg-[#14151e] border border-white/5 h-64 skeleton-shimmer" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-[#14151e] rounded-3xl border border-white/5 p-8 max-w-md mx-auto">
            <ImageIcon className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white font-serif">No images found</h3>
            <p className="text-xs text-zinc-400 mt-1">No items found in this category.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.id || item._id || index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => openLightbox(index)}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 aspect-[4/3] bg-[#14151f] hover:border-amber-500/40 transition-all hover:shadow-2xl hover:shadow-black/70"
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title || "Gallery image"}
                    aspectRatio="aspect-[4/3]"
                    fallbackTitle={item.title}
                    className="group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <div className="flex items-center justify-between text-white mb-1">
                      <h3 className="text-sm font-bold font-serif">{item.title}</h3>
                      <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
                        <Eye className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-xs text-zinc-300 line-clamp-1">{item.caption}</p>
                    <span className="text-[10px] text-amber-300 font-medium mt-2 uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox Component */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={filteredItems}
        currentIndex={currentIndex}
        onNext={() => setCurrentIndex((currentIndex + 1) % filteredItems.length)}
        onPrev={() => setCurrentIndex((currentIndex - 1 + filteredItems.length) % filteredItems.length)}
      />
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image, ArrowRight, Eye } from 'lucide-react';
import { apiClient } from '../../api/client';
import { SafeImage } from '../common/SafeImage';
import { Lightbox } from '../common/Lightbox';

export const GallerySnippet = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await apiClient.get('/gallery');
        if (res.success && res.data) {
          setGalleryItems(res.data.slice(0, 4));
        }
      } catch (err) {
        console.warn('Failed to load gallery snippet:', err);
      }
    };
    fetchGallery();
  }, []);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 bg-[#0a0b0e] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Image className="w-4 h-4" />
              <span>Atmosphere & Grill Craft</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-tight">
              Visual Showcase
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl">
              A glimpse into the live charcoal fires, sizzling tikkas, and warm dining atmosphere.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group"
          >
            <span>View All Photos</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4 Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id || item._id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => openLightbox(index)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 aspect-[4/3] bg-[#14151f]"
            >
              <SafeImage
                src={item.imageUrl}
                alt={item.title || "Restaurant photo"}
                aspectRatio="aspect-[4/3]"
                fallbackTitle={item.title}
                className="group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <div className="flex items-center justify-between text-white">
                  <span className="text-xs font-semibold font-serif line-clamp-1">{item.title}</span>
                  <Eye className="w-4 h-4 text-amber-400" />
                </div>
                <span className="text-[10px] text-amber-300/80">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={galleryItems}
        currentIndex={currentIndex}
        onNext={() => setCurrentIndex((currentIndex + 1) % galleryItems.length)}
        onPrev={() => setCurrentIndex((currentIndex - 1 + galleryItems.length) % galleryItems.length)}
      />
    </section>
  );
};

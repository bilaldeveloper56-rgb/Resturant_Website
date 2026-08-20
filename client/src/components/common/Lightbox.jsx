import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { SafeImage } from './SafeImage';

export const Lightbox = ({
  isOpen,
  onClose,
  items = [],
  currentIndex = 0,
  onNext,
  onPrev
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex] || items[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 select-none"
      >
        {/* Top bar controls */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-3">
          <span className="text-zinc-400 text-xs px-3 py-1.5 rounded-full bg-white/10">
            {currentIndex + 1} / {items.length}
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Previous Button */}
        {items.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 z-20 p-3 rounded-full bg-white/10 hover:bg-amber-500 hover:text-black text-white transition-all transform active:scale-95"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Image Display Area */}
        <motion.div
          key={currentItem.id || currentIndex}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 max-h-[70vh] flex items-center justify-center">
            <SafeImage
              src={currentItem.imageUrl || currentItem.image}
              alt={currentItem.title || currentItem.caption || "Gallery Preview"}
              aspectRatio="aspect-auto max-h-[70vh] max-w-full object-contain"
              fallbackTitle={currentItem.title}
            />
          </div>

          {/* Caption & Category tag */}
          <div className="mt-4 text-center space-y-1.5 max-w-xl">
            {currentItem.title && (
              <h4 className="text-lg font-bold text-white font-serif">{currentItem.title}</h4>
            )}
            <p className="text-xs text-zinc-300">
              {currentItem.caption || "Authentic Pakistani BBQ & Dining Demonstration"}
            </p>
            {currentItem.category && (
              <div className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                <Tag className="w-3 h-3" />
                <span>{currentItem.category}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Next Button */}
        {items.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 z-20 p-3 rounded-full bg-white/10 hover:bg-amber-500 hover:text-black text-white transition-all transform active:scale-95"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

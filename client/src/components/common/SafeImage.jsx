import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

export const SafeImage = ({
  src,
  alt = 'Restaurant Dish',
  className = '',
  aspectRatio = 'aspect-[4/3]',
  fallbackTitle = '',
  loading = 'lazy'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Fallback SVG representation if image is missing or broken
  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#181922] via-[#21232e] to-[#14151b] border border-white/5 flex flex-col items-center justify-center p-4 text-center select-none ${aspectRatio} ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-2">
          <UtensilsCrossed className="w-6 h-6" />
        </div>
        <span className="text-xs font-medium text-amber-200/80 line-clamp-1 max-w-[90%]">
          {fallbackTitle || alt || 'Authentic Pakistani BBQ'}
        </span>
        <span className="text-[10px] text-zinc-400 mt-0.5 tracking-wider uppercase">
          Demo Image
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#181920] ${aspectRatio} ${className}`}>
      {/* Loading Skeleton Shimmer */}
      {!isLoaded && (
        <div className="absolute inset-0 skeleton-shimmer z-10" />
      )}

      {/* Actual Image */}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />
    </div>
  );
};

import React, { useState } from 'react';
import { AlertCircle, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const DisclaimerBanner = () => {
  const { settings } = useRestaurant();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <aside aria-label="Demo Disclaimer" className="relative z-50 bg-gradient-to-r from-amber-950/90 via-orange-950/95 to-amber-950/90 border-b border-amber-500/30 text-amber-200 text-xs px-3 py-1.5 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="tracking-wide uppercase font-semibold text-[11px] bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30 text-amber-300">
            Concept Demo
          </span>
          <span className="text-amber-100">
            {settings.disclaimer?.split('.')[0] || "Concept Demo — Not the Official Nisar Charsi Tikka Website."}
          </span>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-amber-400 hover:text-amber-200 flex items-center gap-1 text-[11px] underline underline-offset-2 transition-colors cursor-pointer"
        >
          <Info className="w-3.5 h-3.5" />
          <span>{isExpanded ? "Hide Details" : "Demo Information"}</span>
          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
      </div>

      {isExpanded && (
        <div className="max-w-7xl mx-auto mt-2 pt-2 border-t border-amber-500/20 text-amber-200/90 text-[11px] leading-relaxed animate-fadeIn">
          <p>
            This website is a modern digital platform prototype demonstration for <strong>{settings.restaurantName}</strong> ({settings.address}). All prices are demo representations marked as "Price to be confirmed", and contact numbers or hours are to be confirmed with the restaurant. No official claims, awards, or fake testimonials are made.
          </p>
        </div>
      )}
    </aside>
  );
};

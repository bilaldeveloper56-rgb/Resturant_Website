import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Compass, Phone, MessageSquare, Clock, Info, ShieldCheck } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export const LocationPage = () => {
  const { settings } = useRestaurant();

  return (
    <div className="min-h-screen bg-[#0d0e12] pt-8 pb-24 text-zinc-100">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span>Find Us in Peshawar</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
          Location & Directions
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mt-2">
          Situated in the world-renowned historic food street of Namak Mandi, Peshawar.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Map & Info Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Information Card */}
          <div className="lg:col-span-5 bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-xl space-y-6">
            <div>
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Compass className="w-4 h-4" />
                <span>Culinary Landmark</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-serif mb-4">
                Namak Mandi, Peshawar
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6">
                Namak Mandi is a historic market in Peshawar famous for its distinctive food street, where generations of master meat braisers and grill masters have perfected the traditional Khyber BBQ recipe.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs">
                <div>
                  <span className="text-zinc-400 font-semibold block uppercase tracking-wider text-[10px]">District & City</span>
                  <span className="text-white text-sm font-medium">{settings.city || "Peshawar, Khyber Pakhtunkhwa, Pakistan"}</span>
                </div>

                <div>
                  <span className="text-zinc-400 font-semibold block uppercase tracking-wider text-[10px]">Street / Area</span>
                  <span className="text-white text-sm font-medium">{settings.address || "Namak Mandi, Peshawar"}</span>
                </div>

                <div>
                  <span className="text-zinc-400 font-semibold block uppercase tracking-wider text-[10px]">Opening Hours</span>
                  <span className="text-zinc-300 leading-relaxed block mt-0.5">{settings.openingHours || "Hours to be confirmed with the business"}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Info className="w-4 h-4" />
                <span>Location Confirmation</span>
              </div>
              <p className="text-amber-200/80 leading-relaxed text-[11px]">
                {settings.exactLocationNote || "Exact location information to be confirmed."}
              </p>
            </div>
          </div>

          {/* Interactive Styled Map View */}
          <div className="lg:col-span-7 bg-[#14151e] rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative min-h-[420px] flex flex-col items-center justify-center p-8 text-center">
            {/* Map Canvas Background */}
            <div className="absolute inset-0 bg-subtle-grid opacity-70 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14151e] via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-radial-at-c from-amber-600/15 via-transparent to-transparent pointer-events-none" />

            {/* Glowing Map Pin */}
            <div className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-2xl shadow-amber-500/40 mb-6 animate-bounce">
              <MapPin className="w-10 h-10" />
            </div>

            <div className="relative z-10 max-w-lg space-y-3">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Map Representation
              </span>
              <h3 className="text-2xl font-bold text-white font-serif">
                {settings.restaurantName || "Nisar Charsi Tikka"}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300">
                Namak Mandi Food Hub, Peshawar
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-3 text-xs">
                <div className="px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-zinc-300">
                  Latitude / Longitude: <span className="text-amber-400 font-mono font-medium">To be confirmed</span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-zinc-300">
                  Landmark: <span className="text-amber-400 font-medium">Namak Mandi Chowk</span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 z-10 text-[10px] text-zinc-400 bg-black/80 px-3 py-1.5 rounded-lg border border-white/5">
              Google Maps API Component Ready
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

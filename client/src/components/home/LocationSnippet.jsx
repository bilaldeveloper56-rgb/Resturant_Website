import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone, MessageSquare, Clock, Info } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const LocationSnippet = () => {
  const { settings } = useRestaurant();

  return (
    <section className="py-20 bg-[#0d0e12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Information Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-widest">
              <MapPin className="w-4 h-4" />
              <span>Location & Landmark</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-tight leading-tight">
              Located in the Heart of Namak Mandi
            </h2>

            <p className="text-zinc-300 text-sm leading-relaxed">
              Namak Mandi, Peshawar is the legendary historic culinary hub celebrated worldwide for coal-smoked mutton karahis and tender salted tikkas.
            </p>

            <div className="bg-[#151620] border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Address</h4>
                  <p className="text-xs text-zinc-300 mt-0.5">{settings.address || "Namak Mandi, Peshawar"}</p>
                  <p className="text-[11px] text-zinc-400">{settings.city || "Peshawar, Khyber Pakhtunkhwa"}</p>
                  <span className="text-[10px] text-amber-400/90 block mt-1 italic">
                    {settings.exactLocationNote || "Exact location information to be confirmed."}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Dining Hours</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{settings.openingHours || "Opening hours to be confirmed with the business"}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/location"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions & Map Details</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium px-5 py-2.5 rounded-xl text-xs border border-white/10 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Contact Details</span>
              </Link>
            </div>
          </div>

          {/* Interactive Styled Map Placeholder */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#14151e] shadow-2xl h-96 flex flex-col items-center justify-center text-center p-6 group">
              {/* Dark Map Canvas styling */}
              <div className="absolute inset-0 bg-subtle-grid opacity-60 pointer-events-none" />
              <div className="absolute inset-0 bg-radial-at-c from-amber-600/10 via-transparent to-transparent pointer-events-none" />

              {/* Central Pin */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-xl shadow-amber-500/30 mb-4 animate-bounce">
                <MapPin className="w-8 h-8" />
              </div>

              <div className="relative z-10 max-w-md space-y-2">
                <h4 className="text-lg font-bold text-white font-serif">
                  {settings.restaurantName || "Nisar Charsi Tikka"}
                </h4>
                <p className="text-xs text-amber-300 font-medium">
                  Namak Mandi, Peshawar, Khyber Pakhtunkhwa
                </p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-500/30 text-amber-200/90 text-[11px] mt-2">
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Exact map coordinate pin to be confirmed with verified data</span>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 z-10 text-[10px] text-zinc-400 bg-black/70 px-2.5 py-1 rounded-md border border-white/5">
                Google Maps Embed Placeholder
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

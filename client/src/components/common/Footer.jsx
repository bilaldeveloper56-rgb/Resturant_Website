import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, MapPin, Phone, MessageSquare, Clock, ShieldCheck, Lock } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const Footer = () => {
  const { settings } = useRestaurant();

  return (
    <footer className="bg-[#090a0d] border-t border-white/10 text-zinc-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-md">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white block leading-none">
                  {settings.restaurantName || "Nisar Charsi Tikka"}
                </span>
                <span className="text-[10px] tracking-widest uppercase text-amber-400 font-semibold block mt-1">
                  {settings.subtitle || "Restaurant & BBQ"}
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              {settings.heroDescription || "Authentic coal-fired tikkas, rich cast-iron karahis, and heritage Peshawari grill craft."}
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Platform Concept Demo</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4 font-sans">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-amber-400 transition-colors">Digital Menu</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">About Experience</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-amber-400 transition-colors">Photo Gallery</Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-amber-400 transition-colors">Location & Map</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-colors">Contact & Enquiries</Link>
              </li>
              <li>
                <Link to="/order" className="hover:text-amber-400 transition-colors">Order / Enquiry Cart</Link>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4 font-sans">
              Location & Contact
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-200 block font-medium">{settings.address || "Namak Mandi, Peshawar"}</span>
                  <span className="text-[11px] text-zinc-400">{settings.city || "Peshawar, KP"}</span>
                  <span className="text-[10px] text-amber-400/80 block mt-0.5 italic">
                    {settings.exactLocationNote || "Exact location information to be confirmed."}
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-zinc-300">{settings.phone || "Contact number to be confirmed"}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-zinc-300">WhatsApp: {settings.whatsapp || "Contact number to be confirmed"}</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours & Hours Note */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4 font-sans">
              Dining Hours
            </h3>
            <div className="bg-white/5 rounded-xl p-3 border border-white/5 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-zinc-300">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-medium">Schedule Info</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                {settings.openingHours || "Opening hours to be confirmed with the business."}
              </p>
              <div className="pt-2 border-t border-white/5 text-[10px] text-zinc-400">
                * Timings subject to confirmation with restaurant management.
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Statement & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-zinc-400">
          <div className="text-center md:text-left space-y-1">
            <p className="text-amber-400/90 font-medium">
              Concept Demo — Not the Official {settings.restaurantName} Website.
            </p>
            <p className="text-zinc-400">
              Demo content — restaurant information, prices, contact details and availability should be confirmed with the business.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-amber-400 transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 text-xs"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Demo Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

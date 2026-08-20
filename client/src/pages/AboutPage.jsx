import React from 'react';
import { motion } from 'framer-motion';
import { Flame, UtensilsCrossed, ShieldCheck, Heart, Sparkles, MapPin } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { SafeImage } from '../components/common/SafeImage';

export const AboutPage = () => {
  const { settings } = useRestaurant();

  const values = [
    {
      icon: Flame,
      title: "Live Charcoal Grilling",
      desc: "Skewers seared directly over hardwood coals, locking in smoky aromatics and natural juices."
    },
    {
      icon: UtensilsCrossed,
      title: "Cast-Iron Karahi Tradition",
      desc: "Slow-cooked meats in heavy round-bottom woks with fresh tomatoes, green chilies, and black pepper."
    },
    {
      icon: Sparkles,
      title: "Uncompromising Freshness",
      desc: "Every portion is spiced and cooked fresh to order, ensuring supreme texture and taste."
    },
    {
      icon: Heart,
      title: "Hospitality & Heritage",
      desc: "Rooted in the welcoming Pashtun dining culture of sharing large platters with friends and family."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d0e12] pt-8 pb-24 text-zinc-100">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Tradition & Experience</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
          About {settings.restaurantName || "Nisar Charsi Tikka"}
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto mt-3">
          Celebrating the time-honoured heritage of Namak Mandi, Peshawar BBQ and dining traditions.
        </p>
      </div>

      {/* Story Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif">
              The Art of Namak Mandi Grills
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Namak Mandi in Peshawar is universally known among food connoisseurs as the epicentre of Pakistani BBQ. The hallmark of this cooking craft is simplicity: fresh meat, animal fat or desi ghee, Himalayan rock salt, and precise control of red-hot charcoal embers.
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              From signature mutton karahis bursting with natural flavours to tender namkeen tikkas and spiced seekh kebabs, the experience is about sharing generous portions alongside piping-hot tandoori naan and green kehwa.
            </p>

            <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/20 text-amber-200 text-xs space-y-1">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <ShieldCheck className="w-4 h-4" />
                <span>Concept Demo Compliance Notice</span>
              </div>
              <p className="text-amber-200/80 leading-relaxed">
                This presentation illustrates the digital branding and order enquiry platform for {settings.restaurantName}. Historical claims, awards, and exact dates are kept unconfirmed to adhere to strict concept demo integrity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-white/10 aspect-[4/5]">
                <SafeImage
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
                  alt="Charcoal Grilling"
                  aspectRatio="aspect-[4/5]"
                  fallbackTitle="Charcoal Grill"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl border border-white/10 aspect-[4/5] mt-8">
                <SafeImage
                  src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
                  alt="Mutton Karahi"
                  aspectRatio="aspect-[4/5]"
                  fallbackTitle="Karahi Feast"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif">
            Our Core Standards
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2">
            The foundational culinary pillars that guide every dish served.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-[#14151e] p-6 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-serif mb-2">{v.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{v.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

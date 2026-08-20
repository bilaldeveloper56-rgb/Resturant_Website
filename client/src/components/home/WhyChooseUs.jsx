import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Sparkles, Users, Clock, ShieldCheck } from 'lucide-react';

export const WhyChooseUs = () => {
  const pillars = [
    {
      icon: Flame,
      title: "Freshly Prepared to Order",
      description: "Meat is cut, spiced, and grilled live over hot charcoal coals or braised in traditional heavy woks."
    },
    {
      icon: Sparkles,
      title: "Traditional Flavours & Spices",
      description: "Rooted in authentic Namak Mandi traditions with coarse black pepper, fresh tomatoes, and rock salt."
    },
    {
      icon: Users,
      title: "Family & Gathering Dining",
      description: "Generous karahi portions and grill platters designed for warm communal dining and shared enjoyment."
    },
    {
      icon: Clock,
      title: "Convenient Order Enquiry",
      description: "Easily select dishes, customize quantities, and submit enquiries for takeaway or special dining coordination."
    }
  ];

  return (
    <section className="py-20 bg-[#0d0e12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Our Culinary Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-tight">
            Why Dine With Us
          </h2>
          <p className="text-zinc-400 text-sm mt-2">
            Dedicated to traditional grilling methods and hospitable Pakistani dining heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, index) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-[#14151e] p-6 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all duration-300 hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-serif">
                    {p.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

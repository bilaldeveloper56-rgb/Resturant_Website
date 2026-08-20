import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Flame, Plus, Minus, Check, ShoppingBag, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { apiClient } from '../api/client';
import { SafeImage } from '../components/common/SafeImage';
import { useCart } from '../context/CartContext';

export const FoodDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [relatedItems, setRelatedItems] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchDish = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get(`/menu/${id}`);
        if (res.success && res.data) {
          setItem(res.data);
          // Fetch related in same category
          const allRes = await apiClient.get(`/menu?category=${encodeURIComponent(res.data.category)}`);
          if (allRes.success && allRes.data) {
            setRelatedItems(allRes.data.filter(i => (i.id || i._id) !== id).slice(0, 3));
          }
        }
      } catch (err) {
        console.warn('Dish load error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDish();
    setQuantity(1);
    setIsAdded(false);
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (!item) return;
    addItem(item, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d0e12] py-20 flex items-center justify-center">
        <div className="max-w-4xl w-full mx-4 rounded-3xl bg-[#14151e] h-96 skeleton-shimmer border border-white/5" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-[#0d0e12] py-20 flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-white font-serif mb-2">Dish Not Found</h2>
        <p className="text-zinc-400 text-sm mb-6">The requested food item does not exist or has been removed.</p>
        <Link to="/menu" className="px-6 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-sm">
          Return to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0e12] pt-8 pb-24 text-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-amber-400 text-xs sm:text-sm font-medium mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </button>

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-10 shadow-2xl">
          {/* Left Column: Food Image */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10 shadow-xl">
              <SafeImage
                src={item.image}
                alt={item.name}
                aspectRatio="aspect-[4/3]"
                fallbackTitle={item.name}
              />
              {item.badge && (
                <span className="absolute top-4 left-4 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  {item.badge}
                </span>
              )}
            </div>

            {/* Preparation / Dietary tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs bg-white/5 border border-white/10 text-zinc-300 px-3 py-1 rounded-lg">
                Category: <strong>{item.category}</strong>
              </span>
              <span className="text-xs bg-white/5 border border-white/10 text-zinc-300 px-3 py-1 rounded-lg">
                Dietary: <strong>{item.dietary || "Halal"}</strong>
              </span>
              <span className="text-xs bg-white/5 border border-white/10 text-zinc-300 px-3 py-1 rounded-lg">
                Spicy Level: <strong>{item.spicyLevel || "Medium"}</strong>
              </span>
            </div>
          </div>

          {/* Right Column: Dish Information & Order Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                  {item.category}
                </span>
                <span className="text-zinc-600">•</span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    item.isAvailable !== false
                      ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30'
                      : 'bg-red-950/80 text-red-300 border border-red-500/30'
                  }`}
                >
                  {item.isAvailable !== false ? 'Available' : 'Unavailable'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
                {item.name}
              </h1>

              <div className="text-zinc-300 text-sm leading-relaxed">
                {item.description}
              </div>

              {/* Portion and Demo Price */}
              <div className="bg-[#1b1c28] p-4 rounded-2xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Serving Portion:</span>
                  <span className="text-white font-semibold">{item.portion || "Standard Portion"}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <span className="text-xs text-amber-400 font-medium">Estimated Demo Price:</span>
                  <span className="text-base font-bold text-amber-300">
                    {item.price || "Price to be confirmed"}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 italic">
                  * Note: Real prices are to be confirmed with the restaurant upon order enquiry.
                </p>
              </div>
            </div>

            {/* Quantity and Add to Enquiry */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium text-zinc-300">Select Quantity:</span>
                <div className="flex items-center bg-[#1b1c28] border border-white/10 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm transition-all transform active:scale-98 shadow-lg cursor-pointer ${
                    isAdded
                      ? 'bg-emerald-500 text-black shadow-emerald-500/20'
                      : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-amber-500/25'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added to Order Enquiry!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5 text-black" />
                      <span>Add to Order Enquiry ({quantity})</span>
                    </>
                  )}
                </button>

                <Link
                  to="/order"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/10 transition-colors"
                >
                  View Enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Items in Same Category */}
        {relatedItems.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-bold text-white font-serif mb-6">
              More from {item.category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedItems.map(rel => (
                <Link
                  key={rel.id || rel._id}
                  to={`/menu/${rel.id || rel._id}`}
                  className="bg-[#14151e] rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/30 p-4 flex gap-4 items-center group transition-all"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <SafeImage src={rel.image} alt={rel.name} aspectRatio="aspect-square" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                      {rel.name}
                    </h4>
                    <span className="text-xs text-amber-300 block mt-1">
                      {rel.price || "Price to be confirmed"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

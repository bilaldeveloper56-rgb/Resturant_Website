import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Utensils, 
  Inbox, 
  Clock, 
  Image, 
  Layers, 
  Plus, 
  ArrowUpRight, 
  ShieldCheck, 
  Phone, 
  Calendar,
  Flame
} from 'lucide-react';
import { apiClient } from '../../api/client';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminDashboardPage = () => {
  const { settings } = useRestaurant();
  const [stats, setStats] = useState({
    totalMenu: 0,
    availableMenu: 0,
    totalEnquiries: 0,
    pendingEnquiries: 0,
    galleryCount: 0,
    categoriesCount: 0
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const [statsRes, enqRes] = await Promise.all([
          apiClient.get('/enquiries/stats'),
          apiClient.get('/enquiries')
        ]);

        if (statsRes.success && statsRes.data) {
          setStats(statsRes.data);
        }
        if (enqRes.success && enqRes.data) {
          setRecentEnquiries(enqRes.data.slice(0, 5));
        }
      } catch (err) {
        console.warn('Dashboard stats error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const statCards = [
    { title: 'Total Menu Dishes', value: stats.totalMenu, icon: Utensils, link: '/admin/menu', color: 'amber' },
    { title: 'Available Items', value: stats.availableMenu, icon: Flame, link: '/admin/menu', color: 'emerald' },
    { title: 'Total Enquiries', value: stats.totalEnquiries, icon: Inbox, link: '/admin/enquiries', color: 'blue' },
    { title: 'Pending Actions', value: stats.pendingEnquiries, icon: Clock, link: '/admin/enquiries', color: 'orange' },
    { title: 'Gallery Photos', value: stats.galleryCount, icon: Image, link: '/admin/gallery', color: 'purple' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Restaurant Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Overview of digital catalog, live customer enquiries, and restaurant settings.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Active Demo Mode</span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={stat.link}
                className="block bg-[#14151e] p-5 rounded-2xl border border-white/10 hover:border-amber-500/40 transition-all hover:-translate-y-1 hover:shadow-xl group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-amber-400 transition-colors" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white font-serif">
                  {loading ? '...' : stat.value}
                </div>
                <div className="text-xs text-zinc-400 mt-1 font-medium">{stat.title}</div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-[#14151e] p-6 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-white">Quick Operations</h3>
          <p className="text-xs text-zinc-400">Direct shortcuts to frequent management tasks.</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/menu"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-colors shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Menu Dish</span>
          </Link>
          <Link
            to="/admin/gallery"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 text-white font-medium text-xs hover:bg-white/15 border border-white/10 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Gallery Photo</span>
          </Link>
          <Link
            to="/admin/settings"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 text-white font-medium text-xs hover:bg-white/15 border border-white/10 transition-colors"
          >
            <span>Edit Brand Settings</span>
          </Link>
        </div>
      </div>

      {/* Recent Enquiries Table */}
      <div className="bg-[#14151e] rounded-3xl border border-white/10 overflow-hidden shadow-xl">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white font-serif">Recent Order Enquiries</h3>
            <p className="text-xs text-zinc-400 mt-0.5">Live submissions from website customers</p>
          </div>
          <Link
            to="/admin/enquiries"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
          >
            View All Enquiries →
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="p-10 text-center text-xs text-zinc-400">
            No customer enquiries recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#191b26] text-zinc-400 uppercase tracking-wider font-semibold border-b border-white/10">
                <tr>
                  <th className="py-3 px-6">Customer</th>
                  <th className="py-3 px-6">Phone / Contact</th>
                  <th className="py-3 px-6">Items</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id || enq._id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-medium text-white">
                      {enq.customerName}
                    </td>
                    <td className="py-4 px-6 text-zinc-300">
                      <div>{enq.phone}</div>
                      <span className="text-[10px] text-amber-400/80 uppercase tracking-wider font-semibold">
                        Via {enq.preferredContact}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-zinc-300">
                      {enq.items?.length > 0 ? (
                        <span>{enq.items.length} items ({enq.items.map(i => i.name).join(', ').slice(0, 35)}...)</span>
                      ) : (
                        <span className="text-zinc-500 italic">General message</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          enq.status === 'New'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : enq.status === 'Contacted'
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            : enq.status === 'Preparing'
                            ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                            : enq.status === 'Completed'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right text-zinc-400">
                      {new Date(enq.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

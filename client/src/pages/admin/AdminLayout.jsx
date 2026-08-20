import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Utensils, 
  Layers, 
  Inbox, 
  Image, 
  Settings, 
  LogOut, 
  ExternalLink, 
  Flame, 
  Menu, 
  X,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminLayout = () => {
  const { isAuthenticated, loading, logout, user } = useAuth();
  const { settings } = useRestaurant();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Protected check
  if (!loading && !isAuthenticated) {
    navigate('/admin/login', { replace: true });
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Menu Items', path: '/admin/menu', icon: Utensils },
    { name: 'Categories', path: '/admin/categories', icon: Layers },
    { name: 'Orders / Enquiries', path: '/admin/enquiries', icon: Inbox },
    { name: 'Gallery Photos', path: '/admin/gallery', icon: Image },
    { name: 'Restaurant Settings', path: '/admin/settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#090a0e] text-zinc-100 flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#12131b] border-b border-white/10 sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-black font-bold">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm font-bold text-white block leading-none">Admin Portal</span>
            <span className="text-[10px] text-amber-400 font-medium">{settings.restaurantName}</span>
          </div>
        </div>
        <button
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="p-2 rounded-lg bg-white/5 text-zinc-300 hover:text-white"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop & Mobile Sidebar */}
      <aside
        className={`w-64 bg-[#11121a] border-r border-white/10 flex flex-col justify-between p-4 fixed md:sticky top-0 h-screen z-40 transition-transform duration-300 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="px-2 py-3 border-b border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-md">
              <Flame className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <span className="font-serif text-sm font-bold text-white block truncate leading-none">
                {settings.restaurantName || "Nisar Charsi Tikka"}
              </span>
              <span className="text-[10px] text-amber-400 font-semibold block mt-1 uppercase tracking-wider">
                Admin Suite
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? location.pathname === item.path
                : location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Actions */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-[11px] text-zinc-300 flex items-center justify-between">
            <div className="truncate">
              <span className="text-white font-medium block truncate">{user?.name || "Demo Admin"}</span>
              <span className="text-zinc-400 text-[10px] truncate block">{user?.email || "admin@nisarcharsi.demo"}</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>

          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span>Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/30 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

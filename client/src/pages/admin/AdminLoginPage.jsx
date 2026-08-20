import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Key, Eye, EyeOff, ShieldCheck, ArrowRight, Flame, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { settings } = useRestaurant();

  const [email, setEmail] = useState('admin@nisarcharsi.demo');
  const [password, setPassword] = useState('NisarDemo2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e) => {
    e?.preventDefault();
    try {
      setLoading(true);
      setErrorMsg('');
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleOneClickDemoLogin = () => {
    setEmail('admin@nisarcharsi.demo');
    setPassword('NisarDemo2026!');
    setTimeout(() => {
      login('admin@nisarcharsi.demo', 'NisarDemo2026!')
        .then(() => navigate('/admin'))
        .catch(err => setErrorMsg(err.message));
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#090a0d] flex items-center justify-center p-4 sm:p-6 text-zinc-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-[#14151f] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6"
      >
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white mx-auto shadow-lg shadow-amber-500/25">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white font-serif">Admin Portal</h1>
          <p className="text-xs text-zinc-400">
            {settings.restaurantName || "Nisar Charsi Tikka"} • Platform Management
          </p>
        </div>

        {/* Demo Credentials Box */}
        <div className="bg-amber-950/40 border border-amber-500/30 rounded-2xl p-4 space-y-2 text-xs">
          <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Demo Portal Credentials:</span>
          </div>
          <div className="space-y-1 font-mono text-[11px] text-amber-200/90 pl-1">
            <div>Email: <strong>admin@nisarcharsi.demo</strong></div>
            <div>Password: <strong>NisarDemo2026!</strong></div>
          </div>
          <button
            type="button"
            onClick={handleOneClickDemoLogin}
            className="w-full mt-2 py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>1-Click Demo Login</span>
          </button>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#1c1e2a] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                placeholder="admin@nisarcharsi.demo"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#1c1e2a] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold py-3 px-6 rounded-xl text-sm transition-all transform active:scale-98 shadow-lg shadow-amber-500/25 cursor-pointer disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In as Admin'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2">
          <Link to="/" className="text-xs text-zinc-400 hover:text-amber-400 transition-colors">
            ← Return to Public Website
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

import React, { useState } from 'react';
import { ShieldCheck, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';
import { getAdminAuthSettings, getAllResellers } from '../services/licenseService';

export default function LoginGate({ onAuthenticated }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const u = username.trim().toLowerCase();
      const p = password.trim();

      // 1. Check Super Admin Auth
      const adminAuth = await getAdminAuthSettings();
      const adminU = (adminAuth.username || 'admin').toLowerCase().trim();
      const adminP = (adminAuth.password || 'leadsniper@admin2026').trim();

      // Also allow legacy master passcodes as fallback for admin
      const validAdminPass = [adminP, 'leadsniper@admin2026', 'admin123', 'sniper2026'];

      if ((u === adminU || u === 'admin' || !u) && validAdminPass.includes(p)) {
        sessionStorage.setItem('ls_admin_auth', 'true');
        sessionStorage.setItem('ls_user_role', 'admin');
        sessionStorage.setItem('ls_user_name', adminAuth.name || 'Joy Dev');
        sessionStorage.removeItem('ls_reseller_data');
        onAuthenticated();
        return;
      }

      // 2. Check Reseller Accounts
      const resellers = await getAllResellers();
      const matchedReseller = resellers.find(r => 
        (r.username || '').toLowerCase() === u && (r.password || '') === p
      );

      if (matchedReseller) {
        if (matchedReseller.status === 'SUSPENDED') {
          setError('আপনার রিসেলার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত করা হয়েছে। মেইন এডমিনের সাথে যোগাযোগ করুন।');
          setIsLoading(false);
          return;
        }

        sessionStorage.setItem('ls_admin_auth', 'true');
        sessionStorage.setItem('ls_user_role', 'reseller');
        sessionStorage.setItem('ls_user_name', matchedReseller.name || 'Reseller');
        sessionStorage.setItem('ls_reseller_data', JSON.stringify(matchedReseller));
        onAuthenticated();
        return;
      }

      setError('ভুল ইউজার আইডি অথবা পাসওয়ার্ড! দয়া করে সঠিক তথ্য প্রদান করুন।');
    } catch (err) {
      console.error('Login error:', err);
      // Local fallback
      const savedPass = localStorage.getItem('ls_admin_passcode') || 'leadsniper@admin2026';
      if (password.trim() === savedPass || password.trim() === 'leadsniper@admin2026') {
        sessionStorage.setItem('ls_admin_auth', 'true');
        sessionStorage.setItem('ls_user_role', 'admin');
        onAuthenticated();
      } else {
        setError('লগইন ব্যর্থ হয়েছে। আইডি বা পাসওয়ার্ড সঠিক নয়।');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 flex flex-col items-center justify-center p-4 transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top right theme switcher */}
      <div className="absolute top-6 right-6">
        <ThemeSwitcher />
      </div>

      <div className="relative w-full max-w-md">
        {/* Glow decoration for dark mode */}
        <div className="hidden dark:block absolute -top-10 -left-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="hidden dark:block absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl"></div>

        <div className="relative bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl dark:shadow-2xl backdrop-blur-xl transition-all">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-4">
              <ShieldCheck className="w-9 h-9 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Leads Sniper Portal</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              লাইসেন্স ম্যানেজমেন্ট ও কন্ট্রোল প্যানেল
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* User ID / Email */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                User ID / Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter User ID (Default: admin)"
                  className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  autoFocus
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 rounded-xl text-red-700 dark:text-red-300 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50 text-xs tracking-wider uppercase mt-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>লগইন করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80 text-center">
            <p className="text-[11px] text-slate-400">
              সুরক্ষিত লাইসেন্স ও ক্লাউড ডেটাবেস কন্ট্রোল প্যানেল
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

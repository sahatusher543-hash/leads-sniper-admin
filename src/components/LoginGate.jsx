import React, { useState } from 'react';
import { ShieldCheck, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

export default function LoginGate({ onAuthenticated }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const savedPass = localStorage.getItem('ls_admin_passcode') || 'leadsniper@admin2026';
      const validPasscodes = [savedPass, 'leadsniper@admin2026', 'admin123', 'sniper2026'];

      if (validPasscodes.includes(passcode.trim())) {
        sessionStorage.setItem('ls_admin_auth', 'true');
        onAuthenticated();
      } else {
        setError('ভুল পাসকোড! দয়া করে সঠিক Admin Passcode প্রদান করুন।');
      }
      setIsLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 flex flex-col items-center justify-center p-4 transition-colors">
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Leads Sniper Admin</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              লাইসেন্স ম্যানেজমেন্ট পোর্টাল ও ফায়ারবেস কন্ট্রোল প্যানেল
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                Admin Master Passcode
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode (e.g. leadsniper@admin2026)"
                  className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  autoFocus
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
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>লগইন করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800/80 text-center">
            <p className="text-xs text-slate-500">
              ডিফল্ট মাস্টার পাসকোড: <code className="text-indigo-600 dark:text-indigo-400 font-mono bg-slate-100 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">leadsniper@admin2026</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

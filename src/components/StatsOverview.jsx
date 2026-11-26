import React from 'react';
import {
  KeyRound,
  CheckCircle,
  MonitorSmartphone,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

export default function StatsOverview({ licenses }) {
  const total = licenses.length;
  const active = licenses.filter(l => l.status === 'ACTIVE').length;
  const suspended = licenses.filter(l => l.status === 'SUSPENDED').length;
  const expired = licenses.filter(l => {
    if (l.status === 'EXPIRED') return true;
    if (l.expiresAt && new Date(l.expiresAt).getTime() < Date.now()) return true;
    return false;
  }).length;

  const totalDevices = licenses.reduce((sum, l) => sum + (l.activatedDevices?.length || 0), 0);

  // Breakdown by product
  const countBundle = licenses.filter(l => l.product === 'all').length;
  const countLSP = licenses.filter(l => l.product === 'leads_sniper_pro').length;
  const countYP = licenses.filter(l => l.product === 'yellowpages_scraper').length;
  const countGSS = licenses.filter(l => l.product === 'google_search_scraper').length;

  const stats = [
    {
      label: 'মোট লাইসেন্স সংখ্যা',
      value: total,
      sub: `${active} টি বর্তমানে একটিভ`,
      icon: KeyRound,
      colorClass: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/20',
      badge: 'Total Issued'
    },
    {
      label: 'একটিভ লাইসেন্স',
      value: active,
      sub: `${total > 0 ? Math.round((active / total) * 100) : 0}% অ্যাক্টিভেশন রেট`,
      icon: CheckCircle,
      colorClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20',
      badge: 'Live Working'
    },
    {
      label: 'কানেক্টেড ডিভাইস (PC/Mac)',
      value: totalDevices,
      sub: 'সক্রিয় এক্সটেনশন ইন্সটল সংখ্যা',
      icon: MonitorSmartphone,
      colorClass: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/20',
      badge: 'Devices'
    },
    {
      label: 'সাসপেন্ড / এক্সপায়ার্ড',
      value: suspended + expired,
      sub: `${suspended} সাসপেন্ডেড, ${expired} মেয়াদোত্তীর্ণ`,
      icon: AlertTriangle,
      colorClass: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20',
      badge: 'Blocked'
    }
  ];

  return (
    <div className="space-y-6">
      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-5 relative overflow-hidden backdrop-blur-sm shadow-sm transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {stat.badge}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.sub}</div>
                </div>
                <div className={`p-3 rounded-xl border ${stat.colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Extension Support Pills */}
      <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">এক্সটেনশন ভিত্তিক লাইসেন্স কভারেজ:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/40 text-indigo-700 dark:text-indigo-300 font-medium">
            3-in-1 অল এক্সেস বান্ডিল: <strong className="text-slate-900 dark:text-white">{countBundle}</strong>
          </span>
          <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/40 text-slate-700 dark:text-slate-300 font-medium">
            Google Maps (Leads Sniper Pro): <strong className="text-slate-900 dark:text-white">{countLSP}</strong>
          </span>
          <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/40 text-slate-700 dark:text-slate-300 font-medium">
            Yellowpages Scraper: <strong className="text-slate-900 dark:text-white">{countYP}</strong>
          </span>
          <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/40 text-slate-700 dark:text-slate-300 font-medium">
            Google Search SERP Scraper: <strong className="text-slate-900 dark:text-white">{countGSS}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

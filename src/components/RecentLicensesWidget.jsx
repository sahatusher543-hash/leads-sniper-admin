import React from 'react';
import { Pencil, User } from 'lucide-react';

export default function RecentLicensesWidget({ licenses, onViewAll, onEdit }) {
  const recent = licenses.slice(0, 5);

  const getProductTag = (prod) => {
    switch (prod) {
      case 'all': return '3-in-1 Bundle';
      case 'leads_sniper_pro': return 'Google Maps';
      case 'yellowpages_scraper': return 'Yellowpages';
      case 'google_search_scraper': return 'Google Search';
      default: return 'Standard';
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const colors = [
    'from-indigo-500 to-purple-500',
    'from-emerald-500 to-teal-500',
    'from-amber-500 to-orange-500',
    'from-cyan-500 to-blue-500',
    'from-rose-500 to-pink-500',
  ];

  return (
    <div className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Current Licenses
        </h2>
        <button
          onClick={onViewAll}
          className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-[#C8F532] transition-colors"
        >
          View All
        </button>
      </div>

      {/* Rows */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
        {recent.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No active licenses yet. Click "+ New License" to issue one.
          </div>
        ) : (
          recent.map((lic, idx) => {
            const isConfirmed = lic.status === 'ACTIVE';
            const colorGrad = colors[idx % colors.length];

            return (
              <div
                key={lic.key || idx}
                className="py-3.5 flex items-center justify-between gap-3 text-xs hover:bg-slate-50/60 dark:hover:bg-slate-800/30 rounded-xl px-2 transition-all"
              >
                {/* Avatar & Customer */}
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-full bg-gradient-to-tr ${colorGrad} flex items-center justify-center font-bold text-white text-[11px] shrink-0 shadow-sm`}
                  >
                    {getInitials(lic.customerName)}
                  </div>
                  <div className="truncate">
                    <span className="font-bold text-slate-900 dark:text-white block truncate">
                      {lic.customerName || 'Anonymous Customer'}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {lic.key?.slice(0, 11)}...
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="hidden sm:flex items-center gap-4 text-slate-500 dark:text-slate-400 text-[11px]">
                  <span>{lic.createdAt ? new Date(lic.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '12:00'}</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                    {getProductTag(lic.product)}
                  </span>
                  <span>{lic.maxDevices || 1} Device(s)</span>
                </div>

                {/* Status & Edit Action */}
                <div className="flex items-center gap-3">
                  <span
                    className={`text-[11px] font-semibold ${
                      isConfirmed
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isConfirmed ? 'Confirmed' : 'Suspended'}
                  </span>

                  <button
                    onClick={() => onEdit(lic)}
                    title="Edit License"
                    className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 px-2 py-1 rounded-lg transition-all"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

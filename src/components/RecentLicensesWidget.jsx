import React, { useState } from 'react';
import { Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';

export default function RecentLicensesWidget({ licenses = [], onViewAll, onEdit }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const recent = licenses.slice(0, 5);

  const handleCopy = (key, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getProductTag = (prod) => {
    switch (prod) {
      case 'all': return { label: '3-in-1 Bundle', bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' };
      case 'leads_sniper_pro': return { label: 'Google Maps', bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
      case 'yellowpages_scraper': return { label: 'Yellowpages', bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20' };
      case 'google_search_scraper': return { label: 'Google Search', bg: 'bg-orange-500/10 text-orange-400 border-orange-500/20' };
      case 'domain_email_extractor': return { label: 'Domain Email', bg: 'bg-sky-500/10 text-sky-400 border-sky-500/20' };
      default: return { label: 'Standard', bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20' };
    }
  };

  return (
    <div className="bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-[#1E222D] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C202B]">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Licenses</h2>
          <p className="text-[11px] text-slate-400">Latest generated keys &amp; activations</p>
        </div>
        <button
          onClick={onViewAll}
          className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
        >
          <span>View all</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>

      {/* List */}
      <div className="space-y-2">
        {recent.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No licenses created yet.
          </div>
        ) : (
          recent.map((lic, idx) => {
            const tag = getProductTag(lic.product);
            const isCopied = copiedKey === lic.key;
            const deviceCount = lic.activatedDevices?.length || 0;

            return (
              <div
                key={lic.key || idx}
                onClick={() => onEdit && onEdit(lic)}
                className="p-3 rounded-xl bg-slate-50 dark:bg-[#151822] border border-slate-200/70 dark:border-[#1E222D] hover:border-slate-300 dark:hover:border-[#2C3142] cursor-pointer transition-all flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900 dark:text-white truncate">
                      {lic.key}
                    </span>
                    <button
                      onClick={(e) => handleCopy(lic.key, e)}
                      className="p-1 text-slate-400 hover:text-white rounded"
                      title="Copy Key"
                    >
                      {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="text-slate-600 dark:text-slate-300 font-medium truncate">
                      {lic.customerName || 'Direct Customer'}
                    </span>
                    <span>•</span>
                    <span>{deviceCount} machine{deviceCount !== 1 ? 's' : ''}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${tag.bg}`}>
                    {tag.label}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      lic.status === 'ACTIVE'
                        ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50'
                        : 'bg-rose-500'
                    }`}
                    title={lic.status}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

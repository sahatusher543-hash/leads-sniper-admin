import React from 'react';
import { TOOL_PRICES } from '../services/licenseService';

export default function TopExtensionsWidget({ licenses = [] }) {
  const total = licenses.length || 1;

  const countLSP = licenses.filter(l => l.product === 'leads_sniper_pro' || l.product === 'all').length;
  const countYP = licenses.filter(l => l.product === 'yellowpages_scraper' || l.product === 'all').length;
  const countGSS = licenses.filter(l => l.product === 'google_search_scraper' || l.product === 'all').length;
  const countDEE = licenses.filter(l => l.product === 'domain_email_extractor' || l.product === 'all').length;

  const tools = [
    {
      id: 'leads_sniper_pro',
      name: 'Google Maps Scraper',
      version: 'v4.0.12',
      logo: '/logos/google_maps.png',
      price: TOOL_PRICES.leads_sniper_pro,
      count: countLSP,
      percent: Math.min(100, Math.round((countLSP / total) * 100)),
      color: 'bg-emerald-500'
    },
    {
      id: 'yellowpages_scraper',
      name: 'Yellow Pages Scraper',
      version: 'v1.3.2',
      logo: '/logos/yellowpages.png',
      price: TOOL_PRICES.yellowpages_scraper,
      count: countYP,
      percent: Math.min(100, Math.round((countYP / total) * 100)),
      color: 'bg-amber-500'
    },
    {
      id: 'google_search_scraper',
      name: 'Google Search Scraper',
      version: 'v1.0.10',
      logo: '/logos/google_search.png',
      price: TOOL_PRICES.google_search_scraper,
      count: countGSS,
      percent: Math.min(100, Math.round((countGSS / total) * 100)),
      color: 'bg-orange-500'
    },
    {
      id: 'domain_email_extractor',
      name: 'Domain Email Extractor',
      version: 'Desktop App',
      logo: '/logos/domain_email_extractor.png',
      price: TOOL_PRICES.domain_email_extractor,
      count: countDEE,
      percent: Math.min(100, Math.round((countDEE / total) * 100)),
      color: 'bg-sky-500'
    }
  ];

  return (
    <div className="bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-[#1E222D] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C202B]">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Active Extension Breakdown</h2>
          <p className="text-[11px] text-slate-400">Tool distribution &amp; license density</p>
        </div>
        <span className="text-[11px] font-mono text-slate-400 font-semibold">
          {licenses.length} Total Keys
        </span>
      </div>

      {/* Tool items */}
      <div className="space-y-3.5">
        {tools.map((t) => (
          <div key={t.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <img
                  src={t.logo}
                  alt={t.name}
                  className="w-5 h-5 rounded-md object-contain shrink-0"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{t.name}</span>
                  <span className="text-[10px] text-slate-400 ml-1.5 font-mono">({t.version})</span>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="font-bold text-slate-900 dark:text-white">{t.count} keys</span>
                <span className="text-slate-400">(${t.count * t.price})</span>
              </div>
            </div>

            {/* Visual bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-[#1C202B] overflow-hidden">
              <div
                className={`h-full ${t.color} rounded-full transition-all duration-500`}
                style={{ width: `${Math.max(4, t.percent)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

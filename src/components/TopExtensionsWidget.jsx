import React, { useState } from 'react';
import { TOOL_PRICES } from '../services/licenseService';

export default function TopExtensionsWidget({ licenses = [] }) {
  const [period, setPeriod] = useState('weekly');

  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const monthMs = 30 * 24 * 60 * 60 * 1000;

  // Filter licenses by selected period if specified
  const filteredLicenses = licenses.filter(l => {
    if (!l.createdAt) return true;
    const age = now - new Date(l.createdAt).getTime();
    if (period === 'weekly') return age <= weekMs;
    return age <= monthMs;
  });

  const source = filteredLicenses.length > 0 ? filteredLicenses : licenses;

  const countLSP = source.filter(l => l.product === 'leads_sniper_pro' || l.product === 'all').length;
  const countYP = source.filter(l => l.product === 'yellowpages_scraper' || l.product === 'all').length;
  const countGSS = source.filter(l => l.product === 'google_search_scraper' || l.product === 'all').length;
  const countDEE = source.filter(l => l.product === 'domain_email_extractor' || l.product === 'all').length;

  const tools = [
    {
      id: 'leads_sniper_pro',
      name: 'Leads Sniper',
      version: 'Google Maps Scraper • v4.0.12',
      logo: '/logos/google_maps.png',
      price: `$${TOOL_PRICES.leads_sniper_pro}`,
      count: countLSP,
      revenue: `$${(countLSP * TOOL_PRICES.leads_sniper_pro).toLocaleString()}`
    },
    {
      id: 'yellowpages_scraper',
      name: 'Leads Sniper',
      version: 'Yellow Pages Scraper • v1.3.2',
      logo: '/logos/yellowpages.png',
      price: `$${TOOL_PRICES.yellowpages_scraper}`,
      count: countYP,
      revenue: `$${(countYP * TOOL_PRICES.yellowpages_scraper).toLocaleString()}`
    },
    {
      id: 'google_search_scraper',
      name: 'Leads Sniper',
      version: 'Google Search Scraper • v1.0.10',
      logo: '/logos/google_search.png',
      price: `$${TOOL_PRICES.google_search_scraper}`,
      count: countGSS,
      revenue: `$${(countGSS * TOOL_PRICES.google_search_scraper).toLocaleString()}`
    },
    {
      id: 'domain_email_extractor',
      name: 'Leads Sniper Pro',
      version: 'Domain Email Extractor Desktop',
      logo: '/logos/domain_email_extractor.png',
      price: `$${TOOL_PRICES.domain_email_extractor}`,
      count: countDEE,
      revenue: `$${(countDEE * TOOL_PRICES.domain_email_extractor).toLocaleString()}`
    }
  ];

  return (
    <div className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Most Active Extensions
          </h2>
          <span className="text-[11px] text-slate-400">
            {period === 'weekly' ? 'Last 7 Days Traffic' : 'Last 30 Days Traffic'}
          </span>
        </div>

        {/* Weekly / Monthly toggle pills */}
        <div className="flex items-center p-0.5 bg-slate-100 dark:bg-slate-800/80 rounded-xl">
          <button
            onClick={() => setPeriod('weekly')}
            className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
              period === 'weekly'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod('monthly')}
            className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
              period === 'monthly'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Table Headings */}
      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500 pb-2 border-b border-slate-100 dark:border-slate-800/80">
        <span className="flex-1">Extension / Software</span>
        <span className="w-16 text-center">Unit Price</span>
        <span className="w-16 text-center">Issued</span>
        <span className="w-20 text-right">Revenue</span>
      </div>

      {/* Rows with actual uploaded logos */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800/80 pt-1">
        {tools.map((item, idx) => (
          <div
            key={idx}
            className="py-3 flex items-center justify-between gap-3 text-xs hover:bg-slate-50/60 dark:hover:bg-slate-800/30 rounded-xl px-1 transition-all"
          >
            {/* Logo + Details */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="h-9 w-12 sm:w-14 rounded-lg bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                <img
                  src={item.logo}
                  alt={item.name}
                  className="max-h-full max-w-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="truncate">
                <div className="font-bold text-slate-900 dark:text-white truncate">
                  {item.name}
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  {item.version}
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="w-16 text-center font-bold text-slate-700 dark:text-slate-300">
              {item.price}
            </div>

            {/* Count */}
            <div className="w-16 text-center font-semibold text-slate-500 dark:text-slate-400">
              {item.count}
            </div>

            {/* Total Revenue */}
            <div className="w-20 text-right font-extrabold text-slate-900 dark:text-white">
              {item.revenue}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

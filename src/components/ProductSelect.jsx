import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Sparkles } from 'lucide-react';

export const PRODUCT_OPTIONS = [
  {
    id: 'all',
    name: 'অল এক্সেস বান্ডিল (All-Access Bundle)',
    version: 'সব ৪টি এক্সটেনশন ও ডেস্কটপ সফটওয়্যার',
    description: 'এক লাইসেন্সেই ৪টি টুলস একসাথে চলবে',
    isBundle: true,
    logos: [
      '/logos/google_maps.png',
      '/logos/yellowpages.png',
      '/logos/google_search.png',
      '/logos/domain_email_extractor.png'
    ]
  },
  {
    id: 'leads_sniper_pro',
    name: 'Leads Sniper Pro',
    version: 'Google Maps Scraper • v4.0.12',
    description: 'গুগল ম্যাপস লিড জেনারেশন টুল',
    logo: '/logos/google_maps.png'
  },
  {
    id: 'yellowpages_scraper',
    name: 'Yellow Pages Scraper',
    version: 'Yellow Pages Scraper • v1.3.2',
    description: 'ইয়েলো পেজেস বিজনেস ডেটা স্ক্র্যাপার',
    logo: '/logos/yellowpages.png'
  },
  {
    id: 'google_search_scraper',
    name: 'Google Search Scraper',
    version: 'Google Search Scraper • v1.0.10',
    description: 'গুগল সার্চ ও এসইও রেজাল্ট স্ক্র্যাপার',
    logo: '/logos/google_search.png'
  },
  {
    id: 'domain_email_extractor',
    name: 'Domain Email Extractor PRO',
    version: 'Desktop Software • v1.5.7',
    description: 'বাল্ক ডোমেন থেকে ইমেইল ফাইন্ডার অ্যাপ',
    logo: '/logos/domain_email_extractor.png'
  }
];

export default function ProductSelect({ value = 'all', onChange, label = 'লাইসেন্সভুক্ত এক্সটেনশন / সফটওয়্যার' }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selected = PRODUCT_OPTIONS.find(p => p.id === value) || PRODUCT_OPTIONS[0];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {label && (
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center justify-between">
          <span>{label}</span>
          <span className="text-[10px] text-slate-400 font-normal">লোগো সহ টুলস নির্বাচন করুন</span>
        </label>
      )}

      {/* Select Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-slate-50 dark:bg-slate-950 border text-left rounded-xl p-2.5 transition-all flex items-center justify-between gap-3 ${
          isOpen
            ? 'border-[#C8F532] ring-2 ring-[#C8F532]/20 shadow-lg'
            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Logo container */}
          {selected.isBundle ? (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center p-1 relative shrink-0 shadow-sm">
              <div className="grid grid-cols-2 gap-0.5 w-full h-full">
                {selected.logos.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="logo"
                    className="w-full h-full object-contain rounded-sm"
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
              <img
                src={selected.logo}
                alt={selected.name}
                className="w-full h-full object-contain"
              />
            </div>
          )}

          {/* Details */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {selected.name}
              </span>
              {selected.isBundle && (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[#C8F532] text-black">
                  4-in-1
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {selected.version}
            </div>
          </div>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#C8F532]' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 left-0 right-0 mt-2 bg-white dark:bg-[#15161C] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn backdrop-blur-xl">
          <div className="p-1.5 max-h-72 overflow-y-auto space-y-1">
            {PRODUCT_OPTIONS.map((prod) => {
              const isCurrent = prod.id === value;

              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => {
                    onChange(prod.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all text-left ${
                    isCurrent
                      ? 'bg-[#C8F532]/15 border border-[#C8F532]/40 text-black dark:text-white'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-900/80 text-slate-800 dark:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Item Logo */}
                    {prod.isBundle ? (
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center p-1 shrink-0">
                        <div className="grid grid-cols-2 gap-0.5 w-full h-full">
                          {prod.logos.map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt="logo"
                              className="w-full h-full object-contain rounded-sm"
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                        <img
                          src={prod.logo}
                          alt={prod.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    {/* Text */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {prod.name}
                        </span>
                        {prod.isBundle && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-[#C8F532] text-black">
                            All Tools
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-medium text-emerald-600 dark:text-[#C8F532] truncate">
                        {prod.version}
                      </div>
                    </div>
                  </div>

                  {isCurrent && (
                    <div className="w-5 h-5 rounded-full bg-[#C8F532] text-black flex items-center justify-center shrink-0 shadow-sm">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

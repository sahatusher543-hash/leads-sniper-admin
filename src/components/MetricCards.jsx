import React from 'react';
import { Tag, CheckCircle2, Smartphone, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { TOOL_PRICES } from '../services/licenseService';

export default function MetricCards({ licenses = [] }) {
  const total = licenses.length;
  const active = licenses.filter(l => l.status === 'ACTIVE').length;
  const suspended = licenses.filter(l => l.status === 'SUSPENDED').length;
  const expired = licenses.filter(l => {
    if (l.status === 'EXPIRED') return true;
    if (l.expiresAt && new Date(l.expiresAt).getTime() < Date.now()) return true;
    return false;
  }).length;

  const totalDevices = licenses.reduce((sum, l) => sum + (l.activatedDevices?.length || 0), 0);

  // Calculate gross portfolio value based on assigned plans & prices
  const totalPortfolioValue = licenses.reduce((sum, l) => {
    const price = l.price !== undefined ? Number(l.price) : (TOOL_PRICES[l.product] || 68);
    return sum + price;
  }, 0);

  const cards = [
    {
      label: 'Total Licenses',
      value: total.toLocaleString(),
      subtext: `${active} active right now`,
      icon: Tag,
      iconBg: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
    },
    {
      label: 'Connected Machines',
      value: totalDevices.toLocaleString(),
      subtext: `Across ${active} active licenses`,
      icon: Smartphone,
      iconBg: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
    },
    {
      label: 'Portfolio Value',
      value: `$${totalPortfolioValue.toLocaleString()}`,
      subtext: 'Gross licensed value',
      icon: CheckCircle2,
      iconBg: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
    },
    {
      label: 'Needs Attention',
      value: (suspended + expired).toLocaleString(),
      subtext: `${expired} expired • ${suspended} suspended`,
      icon: AlertTriangle,
      iconBg: (suspended + expired) > 0 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className="bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-[#1E222D] rounded-2xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-[#2A2F3E] transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                <Icon className="w-4 h-4 stroke-[2]" />
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-mono">
                {card.value}
              </div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 truncate">
                {card.subtext}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

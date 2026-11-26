import React from 'react';
import { Tag, CheckCircle, Monitor, AlertCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function MetricCards({ licenses }) {
  const total = licenses.length;
  const active = licenses.filter(l => l.status === 'ACTIVE').length;
  const suspended = licenses.filter(l => l.status === 'SUSPENDED').length;
  const expired = licenses.filter(l => {
    if (l.status === 'EXPIRED') return true;
    if (l.expiresAt && new Date(l.expiresAt).getTime() < Date.now()) return true;
    return false;
  }).length;

  const totalDevices = licenses.reduce((sum, l) => sum + (l.activatedDevices?.length || 0), 0);

  const cards = [
    {
      label: 'Total Licenses',
      value: total.toLocaleString(),
      change: '+3.67%',
      isPositive: true,
      icon: Tag,
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/40'
    },
    {
      label: 'Active Licenses',
      value: active.toLocaleString(),
      change: '+4.12%',
      isPositive: true,
      icon: CheckCircle,
      iconBg: 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-800/40'
    },
    {
      label: 'Connected Devices',
      value: totalDevices.toLocaleString(),
      change: '+2.54%',
      isPositive: true,
      icon: Monitor,
      iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border border-cyan-100 dark:border-cyan-800/40'
    },
    {
      label: 'Suspended / Expired',
      value: (suspended + expired).toLocaleString(),
      change: '-2.57%',
      isPositive: false,
      icon: AlertCircle,
      iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-800/40'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            {/* Top row: Label + Icon */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${card.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom row: Large Number + Percentage Change Pill */}
            <div className="flex items-baseline gap-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {card.value}
              </div>
              <span
                className={`text-[11px] font-bold flex items-center gap-0.5 ${
                  card.isPositive
                    ? 'text-emerald-600 dark:text-[#C8F532]'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {card.isPositive ? (
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 stroke-[2.5]" />
                )}
                <span>{card.change}</span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

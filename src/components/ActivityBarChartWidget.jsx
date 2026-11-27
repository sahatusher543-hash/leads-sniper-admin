import React from 'react';

export default function ActivityBarChartWidget({ licenses = [] }) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayCounts = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;

  licenses.forEach(l => {
    if (!l.createdAt) return;
    const d = new Date(l.createdAt);
    if (now - d.getTime() <= weekMs) {
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const name = dayNames[d.getDay()];
      if (dayCounts[name] !== undefined) dayCounts[name]++;
    }
  });

  const rawData = days.map(d => ({
    label: d,
    value: dayCounts[d]
  }));

  const maxVal = Math.max(...rawData.map(r => r.value), 4);

  return (
    <div className="bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-[#1E222D] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C202B]">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Activations Velocity</h2>
          <p className="text-[11px] text-slate-400">7-day creation frequency</p>
        </div>
        <span className="text-[11px] font-mono font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
          Live Sync
        </span>
      </div>

      <div className="flex items-end justify-between gap-2 h-36 pt-4 px-1">
        {rawData.map((item, idx) => {
          const heightPercent = Math.max(8, Math.round((item.value / maxVal) * 100));
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
              <span className="text-[10px] font-mono font-semibold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.value}
              </span>
              <div
                className={`w-full max-w-[28px] rounded-lg transition-all duration-300 ${
                  item.value > 0
                    ? 'bg-emerald-500 group-hover:bg-emerald-400'
                    : 'bg-slate-100 dark:bg-[#1A1D27]'
                }`}
                style={{ height: `${heightPercent}%` }}
              />
              <span className="text-[10px] font-medium text-slate-400 group-hover:text-white transition-colors">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

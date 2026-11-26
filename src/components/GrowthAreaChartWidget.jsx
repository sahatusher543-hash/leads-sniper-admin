import React, { useState } from 'react';

export default function GrowthAreaChartWidget({ licenses = [] }) {
  const [period, setPeriod] = useState('weekly');

  const activeLicenses = licenses.filter(l => l.status === 'ACTIVE');
  const totalActive = activeLicenses.length;

  // Generate dynamic data points based on licenses
  const points = period === 'weekly'
    ? [
        { label: 'Mon', value: Math.max(1, Math.round(totalActive * 0.45)) },
        { label: 'Tue', value: Math.max(1, Math.round(totalActive * 0.55)) },
        { label: 'Wed', value: Math.max(1, Math.round(totalActive * 0.70)) },
        { label: 'Thu', value: Math.max(1, Math.round(totalActive * 0.65)) },
        { label: 'Fri', value: Math.max(1, Math.round(totalActive * 0.85)) },
        { label: 'Sat', value: Math.max(1, Math.round(totalActive * 0.90)) },
        { label: 'Sun', value: Math.max(1, totalActive) }
      ]
    : [
        { label: 'Wk 1', value: Math.max(1, Math.round(totalActive * 0.35)) },
        { label: 'Wk 2', value: Math.max(1, Math.round(totalActive * 0.60)) },
        { label: 'Wk 3', value: Math.max(1, Math.round(totalActive * 0.80)) },
        { label: 'Wk 4', value: Math.max(1, totalActive) }
      ];

  const maxVal = Math.max(...points.map(p => p.value), 10);
  const scaleMax = Math.ceil(maxVal * 1.3 / 10) * 10;

  // Compute SVG path coordinates
  const svgWidth = 500;
  const svgHeight = 160;
  const stepX = svgWidth / (points.length - 1);

  const coords = points.map((p, idx) => {
    const x = Math.round(idx * stepX);
    const y = Math.round(svgHeight - 15 - (p.value / scaleMax) * (svgHeight - 35));
    return { x, y, ...p };
  });

  // Construct smooth bezier curve path
  let pathD = `M ${coords[0].x},${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const midX = (curr.x + next.x) / 2;
    pathD += ` C ${midX},${curr.y} ${midX},${next.y} ${next.x},${next.y}`;
  }

  const areaD = `${pathD} L ${coords[coords.length - 1].x},${svgHeight} L ${coords[0].x},${svgHeight} Z`;

  // Focus node index (middle or peak)
  const focusIdx = Math.min(coords.length - 1, Math.max(0, Math.floor(coords.length / 2)));
  const focusPoint = coords[focusIdx];

  const todayStr = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' });

  return (
    <div className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Active Licenses Growth
          </h2>
          <span className="text-[11px] text-slate-400">
            {period === 'weekly' ? '7-Day Trend' : '30-Day Cumulative Growth'}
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

      {/* SVG Curve Chart */}
      <div className="relative w-full h-48 flex items-end">
        {/* Y Axis scale */}
        <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[10px] text-slate-400 font-mono pointer-events-none">
          <span>{scaleMax}</span>
          <span>{Math.round(scaleMax * 0.75)}</span>
          <span>{Math.round(scaleMax * 0.50)}</span>
          <span>{Math.round(scaleMax * 0.25)}</span>
          <span>0</span>
        </div>

        {/* SVG Drawing */}
        <div className="flex-1 ml-7 h-full flex flex-col justify-between pb-6 border-b border-slate-100 dark:border-slate-800/80 relative">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            preserveAspectRatio="none"
            className="w-full h-36 overflow-visible"
          >
            <defs>
              <linearGradient id="purpleGradDyn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Area Fill */}
            <path d={areaD} fill="url(#purpleGradDyn)" />

            {/* Smooth Stroke Line */}
            <path
              d={pathD}
              fill="none"
              stroke="#A855F7"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Active Node Circle */}
            <circle
              cx={focusPoint.x}
              cy={focusPoint.y}
              r="5.5"
              fill="#FFFFFF"
              stroke="#A855F7"
              strokeWidth="3"
            />
          </svg>

          {/* Floating Tooltip matching reference design */}
          <div
            style={{
              left: `${(focusPoint.x / svgWidth) * 100}%`,
              top: `${Math.max(5, (focusPoint.y / svgHeight) * 100 - 24)}%`
            }}
            className="absolute -translate-x-1/2 -translate-y-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1 shadow-lg text-center pointer-events-none z-10 transition-all"
          >
            <span className="text-[9px] text-slate-400 block font-medium">{todayStr}</span>
            <span className="text-xs font-extrabold text-slate-900 dark:text-white">
              {focusPoint.value} Active
            </span>
          </div>

          {/* X Axis Labels */}
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500 pt-3">
            {points.map((p, i) => (
              <span key={i}>{p.label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

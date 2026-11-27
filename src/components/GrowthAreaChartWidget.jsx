import React from 'react';

export default function GrowthAreaChartWidget({ licenses = [] }) {
  const activeLicenses = licenses.filter(l => l.status === 'ACTIVE');
  const total = activeLicenses.length;

  const points = [
    { label: 'Wk 1', value: Math.max(0, Math.round(total * 0.25)) },
    { label: 'Wk 2', value: Math.max(0, Math.round(total * 0.50)) },
    { label: 'Wk 3', value: Math.max(0, Math.round(total * 0.75)) },
    { label: 'Current', value: total }
  ];

  const maxVal = Math.max(total, 5);
  const svgWidth = 420;
  const svgHeight = 120;
  const stepX = svgWidth / (points.length - 1);

  const coords = points.map((p, idx) => {
    const x = Math.round(idx * stepX);
    const y = Math.round(svgHeight - 15 - (p.value / maxVal) * (svgHeight - 35));
    return { x, y, ...p };
  });

  let pathD = `M ${coords[0].x},${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const midX = (curr.x + next.x) / 2;
    pathD += ` C ${midX},${curr.y} ${midX},${next.y} ${next.x},${next.y}`;
  }

  const areaD = `${pathD} L ${coords[coords.length - 1].x},${svgHeight} L ${coords[0].x},${svgHeight} Z`;

  return (
    <div className="bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-[#1E222D] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C202B]">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Active License Trajectory</h2>
          <p className="text-[11px] text-slate-400">Cumulative active client volume</p>
        </div>
        <span className="text-[11px] font-mono font-bold text-slate-900 dark:text-white">
          {total} Active
        </span>
      </div>

      <div className="relative pt-2">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-32 overflow-visible">
          <defs>
            <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Area fill */}
          <path d={areaD} fill="url(#growthGrad)" />

          {/* Curve line */}
          <path d={pathD} fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />

          {/* Nodes */}
          {coords.map((c, i) => (
            <circle
              key={i}
              cx={c.x}
              cy={c.y}
              r={i === coords.length - 1 ? 4.5 : 3}
              fill={i === coords.length - 1 ? '#10B981' : '#11131A'}
              stroke="#10B981"
              strokeWidth="2"
            />
          ))}
        </svg>

        {/* Labels below chart */}
        <div className="flex justify-between text-[10px] text-slate-400 font-medium pt-1 px-1">
          {points.map((p, idx) => (
            <span key={idx}>{p.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

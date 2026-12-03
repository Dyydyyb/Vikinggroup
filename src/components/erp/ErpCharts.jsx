import { useState } from 'react';

/**
 * Interactive SVG Area + Line Dual Chart for 12-month Revenue vs Net Margin.
 */
export function RevenueMarginChart({ data }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const w = 640;
  const h = 230;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const maxVal = Math.max(...data.map((d) => d.revenue)) * 1.12;

  const getX = (i) => padL + (i / (data.length - 1)) * innerW;
  const getY = (val) => padT + innerH - (val / maxVal) * innerH;

  const revPoints = data.map((d, i) => `${getX(i)},${getY(d.revenue)}`).join(' ');
  const marginPoints = data.map((d, i) => `${getX(i)},${getY(d.margin)}`).join(' ');
  const revArea = `${padL},${padT + innerH} ${revPoints} ${getX(data.length - 1)},${padT + innerH}`;
  const marginArea = `${padL},${padT + innerH} ${marginPoints} ${getX(data.length - 1)},${padT + innerH}`;

  const active = hoverIdx !== null ? data[hoverIdx] : data[data.length - 1];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-semibold text-carbon">
            <span className="w-3 h-3 rounded-sm bg-navy inline-block" />
            Facturación (k USD)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-carbon">
            <span className="w-3 h-3 rounded-sm bg-cta-amber inline-block" />
            Margen Bruto (k USD)
          </span>
        </div>
        <div className="px-3 py-1 rounded-lg bg-technical-white border border-hairline tabular-nums font-semibold text-carbon">
          {active.month}: <span className="text-navy">USD {active.revenue}k</span> · Margen{' '}
          <span className="text-cta-amber">USD {active.margin}k</span> ({active.units} un.)
        </div>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label="Evolución mensual de facturación y margen bruto"
        className="w-full h-56 overflow-visible"
      >
        <defs>
          <linearGradient id="erpRevGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F294A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0F294A" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="erpMarginGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B45309" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#B45309" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + innerH * (1 - t);
          const labelVal = Math.round(maxVal * t);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-spec text-xs tabular-nums"
              >
                {labelVal}k
              </text>
            </g>
          );
        })}

        <polygon points={revArea} fill="url(#erpRevGrad)" />
        <polygon points={marginArea} fill="url(#erpMarginGrad)" />

        <polyline
          fill="none"
          stroke="#0F294A"
          strokeWidth="2.5"
          strokeLinejoin="round"
          points={revPoints}
        />
        <polyline
          fill="none"
          stroke="#B45309"
          strokeWidth="2.5"
          strokeLinejoin="round"
          points={marginPoints}
        />

        {data.map((d, i) => {
          const cx = getX(i);
          const cyRev = getY(d.revenue);
          const cyMar = getY(d.margin);
          const isHovered = hoverIdx === i;
          return (
            <g
              key={d.month}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={cx - innerW / data.length / 2}
                y={padT}
                width={innerW / data.length}
                height={innerH + 22}
                fill="transparent"
              />
              {isHovered && (
                <line
                  x1={cx}
                  y1={padT}
                  x2={cx}
                  y2={padT + innerH}
                  stroke="#94A3B8"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
              )}
              <circle
                cx={cx}
                cy={cyRev}
                r={isHovered ? 5 : 3.2}
                fill="#0F294A"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <circle
                cx={cx}
                cy={cyMar}
                r={isHovered ? 5 : 3.2}
                fill="#B45309"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y={h - 8}
                textAnchor="middle"
                className={`text-xs ${
                  isHovered ? 'fill-carbon font-bold' : 'fill-slate-spec'
                }`}
              >
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Interactive SVG Donut Chart for Revenue Breakdown by Viking Division.
 */
export function DivisionDonutChart({ data }) {
  const [selectedId, setSelectedId] = useState(data[0]?.id || null);
  const total = data.reduce((s, d) => s + d.value, 0);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  let cumulative = 0;
  const segments = data.map((d) => {
    const len = (d.value / total) * circumference;
    const offset = -cumulative;
    cumulative += len;
    return { ...d, len, offset };
  });

  const active = data.find((d) => d.id === selectedId) || data[0];

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-44 h-44 shrink-0">
        <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
          {segments.map((seg) => {
            const isSel = seg.id === active.id;
            return (
              <circle
                key={seg.id}
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isSel ? 24 : 18}
                strokeDasharray={`${seg.len} ${circumference}`}
                strokeDashoffset={seg.offset}
                onMouseEnter={() => setSelectedId(seg.id)}
                onClick={() => setSelectedId(seg.id)}
                className="cursor-pointer transition-all duration-200"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-spec">
            {active.share}%
          </span>
          <span className="font-display text-2xl font-extrabold text-carbon tabular-nums leading-none mt-0.5">
            USD {active.value}k
          </span>
          <span className="text-xs font-medium text-slate-spec truncate max-w-[100px] mt-0.5">
            {active.id}
          </span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2">
        {data.map((d) => {
          const isSel = d.id === active.id;
          return (
            <button
              key={d.id}
              type="button"
              onMouseEnter={() => setSelectedId(d.id)}
              onClick={() => setSelectedId(d.id)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                isSel
                  ? 'bg-technical-white border-navy font-semibold text-carbon'
                  : 'bg-studio-white border-hairline text-slate-spec hover:border-navy/40'
              }`}
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: d.color }}
                />
                <span className="truncate">{d.label}</span>
              </span>
              <span className="tabular-nums font-bold text-carbon shrink-0">
                USD {d.value}k ({d.share}%)
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Horizontal Stacked Conversion Chart by Channel (WhatsApp + 7 IG Accounts + B2B Email).
 */
export function ChannelFunnelChart({ data }) {
  const maxLeads = Math.max(...data.map((d) => d.leads));
  return (
    <div className="space-y-3">
      {data.map((row) => {
        const leadsPct = (row.leads / maxLeads) * 100;
        const wonPct = (row.won / maxLeads) * 100;
        return (
          <div key={row.channel} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-carbon truncate">{row.channel}</span>
              <span className="tabular-nums text-slate-spec shrink-0">
                <strong className="text-carbon">{row.won}</strong> / {row.leads} leads ({row.rate}%)
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-technical-white border border-hairline overflow-hidden relative">
              <div
                className="h-full rounded-full opacity-25"
                style={{ width: `${leadsPct}%`, backgroundColor: row.color }}
              />
              <div
                className="h-full rounded-full absolute top-0 left-0"
                style={{ width: `${wonPct}%`, backgroundColor: row.color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Vertical Grouped Bar Chart for Category Revenue & Unit Volume.
 */
export function CategoryBarChart({ data }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const maxRev = Math.max(...data.map((d) => d.revenueK));

  return (
    <div className="space-y-3">
      <div className="h-52 flex items-end gap-2 sm:gap-3 pt-6 pb-2 border-b border-hairline">
        {data.map((d, idx) => {
          const heightPct = Math.max(12, (d.revenueK / maxRev) * 100);
          const isHov = hoverIdx === idx;
          return (
            <div
              key={d.category}
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
              className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
            >
              <span className="text-xs font-bold tabular-nums text-carbon mb-1">
                {d.revenueK}k
              </span>
              <div className="w-full flex items-end justify-center gap-1 h-full">
                <div
                  className={`w-full max-w-[38px] rounded-t-lg transition-colors duration-200 ${
                    isHov ? 'bg-cta-amber' : 'bg-navy'
                  }`}
                  style={{ height: `${heightPct}%` }}
                  title={`${d.category}: USD ${d.revenueK}k (${d.units} unidades)`}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
        {data.map((d, idx) => (
          <div key={d.category} className="min-w-0">
            <p
              className={`text-xs leading-tight truncate ${
                hoverIdx === idx ? 'font-bold text-carbon' : 'text-slate-spec'
              }`}
              title={d.category}
            >
              {d.category.split(' ')[0]} {d.category.split(' ')[1] || ''}
            </p>
            <p className="text-xs font-semibold text-navy tabular-nums">{d.units} un.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Progress & Utilization Bars for Shipyard & Regional Logistics.
 */
export function ProgressMetricList({ items, labelKey, valueKey, pctKey, suffix = '' }) {
  return (
    <div className="space-y-3.5">
      {items.map((item) => (
        <div key={item[labelKey]} className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-carbon">{item[labelKey]}</span>
            <span className="tabular-nums font-bold text-navy">
              {item[valueKey]}
              {suffix}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-technical-white border border-hairline overflow-hidden">
            <div
              className="h-full rounded-full bg-cta-amber transition-all duration-300"
              style={{ width: `${Math.min(100, item[pctKey])}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

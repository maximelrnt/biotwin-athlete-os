'use client';

import React from 'react';
import type { LifeBalanceAxisDto } from '@biotwin/shared-types';

interface LifeBalancePolarCardProps {
  axes: LifeBalanceAxisDto[];
}

export function LifeBalancePolarCard({ axes }: LifeBalancePolarCardProps) {
  const cx = 120;
  const cy = 115;
  const maxR = 80;
  const stepAngle = (Math.PI * 2) / Math.max(1, axes.length);

  return (
    <section
      data-bt-layer="LifeBalancePolar"
      data-bt-agent="HabitAgent"
      className="bt-card flex flex-col items-center rounded-3xl p-5"
    >
      <div className="mb-1 w-full">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Équilibre global
        </span>
        <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Bilan polaire vie / charge
        </h3>
      </div>

      <svg viewBox="0 0 240 230" className="w-full max-w-[240px]" role="img" aria-label="Graphique polaire d'équilibre">
        {[0.33, 0.66, 1].map((r) => (
          <circle key={r} cx={cx} cy={cy} r={maxR * r} fill="none" stroke="var(--bt-border)" strokeDasharray="3 4" />
        ))}
        {axes.map((axis, idx) => {
          const a0 = idx * stepAngle - Math.PI / 2;
          const a1 = a0 + stepAngle * 0.88;
          const mid = (a0 + a1) / 2;
          const r = (Math.max(15, Math.min(100, axis.score)) / 100) * maxR;
          const x1 = cx + Math.cos(a0) * r;
          const y1 = cy + Math.sin(a0) * r;
          const x2 = cx + Math.cos(a1) * r;
          const y2 = cy + Math.sin(a1) * r;
          const lx = cx + Math.cos(mid) * (maxR + 18);
          const ly = cy + Math.sin(mid) * (maxR + 18);
          return (
            <g key={axis.axis}>
              <path
                d={`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
                fill={axis.colorHex}
                fillOpacity="0.48"
                stroke={axis.colorHex}
                strokeWidth="1.5"
              >
                <title>{`${axis.label} : ${axis.score}/100`}</title>
              </path>
              <text x={lx} y={ly + 3} textAnchor="middle" fontSize="9.5" fill="var(--bt-muted)">
                {axis.label}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

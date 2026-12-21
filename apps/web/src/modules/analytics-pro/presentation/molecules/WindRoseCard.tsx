'use client';

import React from 'react';
import type { WindRoseSectorDto } from '@biotwin/shared-types';

interface WindRoseCardProps {
  sectors: WindRoseSectorDto[];
}

export function WindRoseCard({ sectors }: WindRoseCardProps) {
  const cx = 110;
  const cy = 110;
  const maxR = 76;
  const maxCount = Math.max(1, ...sectors.map((s) => s.sessionCount));

  return (
    <section
      data-bt-layer="WindRosePolar"
      data-bt-agent="MeteoAgent"
      className="bt-card flex flex-col items-center rounded-3xl p-5"
    >
      <div className="mb-1 w-full">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Exposition aérologique
        </span>
        <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Rose des vents
        </h3>
      </div>

      <svg viewBox="0 0 220 220" className="w-full max-w-[220px]" role="img" aria-label="Rose des vents">
        {[0.33, 0.66, 1].map((r) => (
          <circle key={r} cx={cx} cy={cy} r={maxR * r} fill="none" stroke="var(--bt-border)" strokeDasharray="3 4" />
        ))}
        {sectors.map((s) => {
          const rad = ((s.angleDeg - 90) * Math.PI) / 180;
          const half = (20 * Math.PI) / 180;
          const r = 14 + (s.sessionCount / maxCount) * (maxR - 14);
          const x1 = cx + Math.cos(rad - half) * r;
          const y1 = cy + Math.sin(rad - half) * r;
          const x2 = cx + Math.cos(rad + half) * r;
          const y2 = cy + Math.sin(rad + half) * r;
          const lx = cx + Math.cos(rad) * (maxR + 18);
          const ly = cy + Math.sin(rad) * (maxR + 18);
          return (
            <g key={s.direction}>
              <path
                d={`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
                fill="var(--bt-accent)"
                fillOpacity={0.35 + (s.sessionCount / maxCount) * 0.45}
                stroke="var(--bt-accent)"
                strokeWidth="1"
              >
                <title>{`${s.direction} · ${s.sessionCount} sorties · ${s.avgSpeedKmh} km/h`}</title>
              </path>
              <text x={lx} y={ly + 3} textAnchor="middle" fontSize="9.5" fill="var(--bt-muted)">
                {s.direction}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

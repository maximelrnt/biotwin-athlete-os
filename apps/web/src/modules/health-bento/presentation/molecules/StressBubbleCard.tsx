'use client';

import React from 'react';
import type { StressSampleDto } from '@biotwin/shared-types';

interface StressBubbleCardProps {
  samples: StressSampleDto[];
}

export function StressBubbleCard({ samples }: StressBubbleCardProps) {
  const colorForPhase = (phase: StressSampleDto['phase']): string => {
    if (phase === 'EFFORT') return 'var(--bt-warn)';
    if (phase === 'RECUP') return 'var(--bt-accent)';
    return 'var(--bt-accent-2)';
  };

  return (
    <section
      data-bt-layer="StressBubbleCard"
      data-bt-agent="RecoveryAgent"
      className="bt-card flex flex-col justify-between rounded-3xl p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Stress quotidien
          </span>
          <h3 className="mt-1 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Répartition sympathique
          </h3>
        </div>
        <div className="flex items-center gap-2 text-[10px]" style={{ color: 'var(--bt-muted)' }}>
          <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full" style={{ background: 'var(--bt-accent-2)' }} />Repos</span>
          <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full" style={{ background: 'var(--bt-warn)' }} />Effort</span>
        </div>
      </div>

      <svg viewBox="0 0 360 150" className="mt-4 h-36 w-full" role="img" aria-label="Graphique de stress quotidien">
        <line x1="20" y1="120" x2="340" y2="120" stroke="var(--bt-border)" strokeDasharray="3 4" />
        <line x1="20" y1="65" x2="340" y2="65" stroke="var(--bt-border)" strokeDasharray="3 4" />
        {samples.map((s, idx) => {
          const cx = 32 + (idx / Math.max(1, samples.length - 1)) * 296;
          const cy = 122 - (Math.min(100, Math.max(0, s.stressLevel)) / 100) * 92;
          const r = 4.5 + (s.stressLevel / 100) * 7.5;
          return (
            <g key={s.hourLabel}>
              <circle cx={cx} cy={cy} r={r} fill={colorForPhase(s.phase)} fillOpacity={0.78} />
              <text x={cx} y={140} textAnchor="middle" fontSize="9" fill="var(--bt-muted)">
                {s.hourLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

'use client';

import React from 'react';
import type { RadarAxisDto } from '@biotwin/shared-types';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { METRIC_GLOSSARY } from '../../../os-shell/domain/metricGlossary';

interface AthleteRadarCardProps {
  axes: RadarAxisDto[];
}

export function AthleteRadarCard({ axes }: AthleteRadarCardProps) {
  const cx = 130;
  const cy = 122;
  const maxR = 82;
  const n = Math.max(3, axes.length);

  const pt = (idx: number, ratio: number) => {
    const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
    return `${(cx + Math.cos(angle) * maxR * ratio).toFixed(1)},${(cy + Math.sin(angle) * maxR * ratio).toFixed(1)}`;
  };

  const rings = [0.25, 0.5, 0.75, 1.0];
  const poly = axes.map((a, i) => pt(i, Math.max(0.05, Math.min(1, a.score / 100)))).join(' ');

  return (
    <section
      data-bt-layer="AthleteRadar6Axis"
      data-bt-agent="ScienceAgent"
      className="bt-card flex flex-col items-center rounded-3xl p-5"
    >
      <div className="mb-1 w-full">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Profil athlète
        </span>
        <h3 className="mt-0.5 flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Radar 6 axes
          <MetricInfoTooltip {...METRIC_GLOSSARY.RADAR} />
        </h3>
      </div>

      <svg viewBox="0 0 260 245" className="w-full max-w-[260px]" role="img" aria-label="Radar 6 axes athlète">
        {rings.map((r) => (
          <polygon
            key={r}
            points={axes.map((_, i) => pt(i, r)).join(' ')}
            fill="none"
            stroke="var(--bt-border)"
            strokeWidth="1"
          />
        ))}
        {axes.map((a, i) => {
          const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
          const lx = cx + Math.cos(angle) * (maxR + 24);
          const ly = cy + Math.sin(angle) * (maxR + 20);
          return (
            <g key={a.axis}>
              <line x1={cx} y1={cy} x2={cx + Math.cos(angle) * maxR} y2={cy + Math.sin(angle) * maxR} stroke="var(--bt-border)" />
              <text x={lx} y={ly} textAnchor="middle" fontSize="9.5" fill="var(--bt-muted)">
                {a.label} ({a.score})
              </text>
            </g>
          );
        })}
        <polygon points={poly} fill="var(--bt-accent)" fillOpacity={0.26} stroke="var(--bt-accent)" strokeWidth="2.2" />
      </svg>
    </section>
  );
}

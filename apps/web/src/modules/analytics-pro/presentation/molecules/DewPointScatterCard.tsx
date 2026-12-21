'use client';

import React from 'react';
import type { DewPointRegressionDto } from '@biotwin/shared-types';
import { SvgChartGrid } from '../atoms/SvgChartGrid';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { METRIC_GLOSSARY } from '../../../os-shell/domain/metricGlossary';

interface DewPointScatterCardProps {
  regression: DewPointRegressionDto;
}

export function DewPointScatterCard({ regression }: DewPointScatterCardProps) {
  const w = 420;
  const h = 190;
  const pad = { top: 14, right: 16, bottom: 26, left: 32 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const xs = regression.samples.map((s) => s.dewPointC);
  const ys = regression.samples.map((s) => s.efficiencyFactor);
  const minX = Math.min(6, ...xs);
  const maxX = Math.max(22, ...xs);
  const minY = Math.min(1.0, ...ys);
  const maxY = Math.max(1.8, ...ys);

  const xAt = (x: number) => pad.left + ((x - minX) / Math.max(1, maxX - minX)) * innerW;
  const yAt = (y: number) => pad.top + ((maxY - y) / Math.max(0.1, maxY - minY)) * innerH;

  const lineY1 = regression.slope * minX + regression.intercept;
  const lineY2 = regression.slope * maxX + regression.intercept;

  return (
    <section
      data-bt-layer="DewPointRegression"
      data-bt-agent="MeteoAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Dérive thermique
          </span>
          <h3 className="mt-0.5 flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            EF vs Point de rosée
            <MetricInfoTooltip {...METRIC_GLOSSARY.DEW_POINT} />
          </h3>
        </div>
        <span className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px]" style={{ background: 'rgba(148,163,184,0.14)', color: 'var(--bt-accent-2)' }}>
          R² = {regression.rSquared.toFixed(2)} · pente {regression.slope.toFixed(3)}
        </span>
      </div>

      <SvgChartGrid width={w} height={h} padding={pad} ariaLabel="Régression EF vs Point de rosée">
        {regression.samples.length >= 2 && (
          <line
            x1={xAt(minX)}
            y1={yAt(lineY1)}
            x2={xAt(maxX)}
            y2={yAt(lineY2)}
            stroke="var(--bt-accent-2)"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
        )}
        {regression.samples.map((s, idx) => (
          <circle key={`${s.date}-${idx}`} cx={xAt(s.dewPointC)} cy={yAt(s.efficiencyFactor)} r="4.5" fill="var(--bt-accent-2)" fillOpacity="0.8">
            <title>{`${s.date} · Rosée ${s.dewPointC}°C · EF ${s.efficiencyFactor}`}</title>
          </circle>
        ))}
        <text x={pad.left} y={h - 6} fontSize="9" fill="var(--bt-muted)">{minX.toFixed(0)}°C</text>
        <text x={w - pad.right} y={h - 6} textAnchor="end" fontSize="9" fill="var(--bt-muted)">{maxX.toFixed(0)}°C</text>
      </SvgChartGrid>

      <p className="mt-2 text-xs" style={{ color: 'var(--bt-muted)' }}>
        {regression.interpretation}
      </p>
    </section>
  );
}

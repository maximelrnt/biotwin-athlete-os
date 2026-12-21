'use client';

import React from 'react';
import type { DoseResponsePointDto } from '@biotwin/shared-types';
import { SvgChartGrid } from '../atoms/SvgChartGrid';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { METRIC_GLOSSARY } from '../../../os-shell/domain/metricGlossary';

interface DoseResponseScatterCardProps {
  points: DoseResponsePointDto[];
}

export function DoseResponseScatterCard({ points }: DoseResponseScatterCardProps) {
  const w = 420;
  const h = 190;
  const pad = { top: 14, right: 16, bottom: 26, left: 32 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const maxLoad = Math.max(250, ...points.map((p) => p.weeklyLoad));
  const minDelta = Math.min(-20, ...points.map((p) => p.rmssdDeltaPct));
  const maxDelta = Math.max(20, ...points.map((p) => p.rmssdDeltaPct));
  const spanY = Math.max(1, maxDelta - minDelta);
  const zeroY = pad.top + ((maxDelta - 0) / spanY) * innerH;

  return (
    <section
      data-bt-layer="DoseResponseScatter"
      data-bt-agent="BioAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Réponse autonome
        </span>
        <h3 className="mt-0.5 flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Dose-Response · Charge vs VFC
          <MetricInfoTooltip {...METRIC_GLOSSARY.DOSE_RESPONSE} />
        </h3>
      </div>

      <SvgChartGrid width={w} height={h} padding={pad} ariaLabel="Nuage de points Dose-Response">
        <line x1={pad.left} x2={w - pad.right} y1={zeroY} y2={zeroY} stroke="var(--bt-muted)" strokeOpacity="0.45" />
        {points.map((pt, idx) => {
          const cx = pad.left + (pt.weeklyLoad / maxLoad) * innerW;
          const cy = pad.top + ((maxDelta - pt.rmssdDeltaPct) / spanY) * innerH;
          return (
            <circle
              key={`${pt.date}-${idx}`}
              cx={cx}
              cy={cy}
              r="5.5"
              fill={pt.rmssdDeltaPct >= 0 ? 'var(--bt-accent-2)' : 'var(--bt-danger)'}
              fillOpacity={0.82}
            >
              <title>{`${pt.date} · Charge ${pt.weeklyLoad} · ΔVFC ${pt.rmssdDeltaPct}%`}</title>
            </circle>
          );
        })}
        <text x={pad.left} y={h - 6} fontSize="9" fill="var(--bt-muted)">0 TRIMP/7j</text>
        <text x={w - pad.right} y={h - 6} textAnchor="end" fontSize="9" fill="var(--bt-muted)">{Math.round(maxLoad)} TRIMP/7j</text>
      </SvgChartGrid>
    </section>
  );
}

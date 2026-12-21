'use client';

import React from 'react';
import type { PmcPointDto } from '@biotwin/shared-types';
import { SvgChartGrid } from '../atoms/SvgChartGrid';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';

interface PmcTimelineCardProps {
  series: PmcPointDto[];
}

export function PmcTimelineCard({ series }: PmcTimelineCardProps) {
  const w = 520;
  const h = 190;
  const pad = { top: 14, right: 14, bottom: 26, left: 32 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const vals = series.flatMap((p) => [p.ctl, p.atl, p.tsb, 0]);
  const minV = Math.min(-25, ...vals);
  const maxV = Math.max(40, ...vals);
  const span = Math.max(1, maxV - minV);

  const xAt = (i: number) => pad.left + (i / Math.max(1, series.length - 1)) * innerW;
  const yAt = (v: number) => pad.top + ((maxV - v) / span) * innerH;

  const linePath = (pick: (p: PmcPointDto) => number) =>
    series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(pick(p)).toFixed(1)}`).join(' ');

  const ctlPath = linePath((p) => p.ctl);
  const areaPath = series.length
    ? `${ctlPath} L ${xAt(series.length - 1).toFixed(1)} ${yAt(0).toFixed(1)} L ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} Z`
    : '';
  const latest = series[series.length - 1];

  return (
    <section
      data-bt-layer="PmcTimeline"
      data-bt-agent="ScienceAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Modèle Banister · 42 jours
          </span>
          <h3 className="mt-0.5 flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            PMC — CTL / ATL / TSB
            <MetricInfoTooltip
              label="CTL / ATL / TSB"
              explanation="CTL = forme acquise (42 j), ATL = fatigue récente (7 j), TSB = fraîcheur (CTL − ATL)."
            />
          </h3>
        </div>
        {latest && (
          <div className="font-mono-tech flex gap-3 text-[11px]">
            <span style={{ color: 'var(--bt-accent)' }}>CTL {latest.ctl.toFixed(1)}</span>
            <span style={{ color: 'var(--bt-warn)' }}>ATL {latest.atl.toFixed(1)}</span>
            <span style={{ color: 'var(--bt-accent-2)' }}>TSB {latest.tsb.toFixed(1)}</span>
          </div>
        )}
      </div>

      <SvgChartGrid width={w} height={h} padding={pad} ariaLabel="Courbe PMC CTL ATL TSB">
        {areaPath && <path d={areaPath} fill="var(--bt-accent)" fillOpacity={0.14} />}
        <path d={ctlPath} fill="none" stroke="var(--bt-accent)" strokeWidth="2.4" />
        <path d={linePath((p) => p.atl)} fill="none" stroke="var(--bt-warn)" strokeWidth="1.9" />
        <path d={linePath((p) => p.tsb)} fill="none" stroke="var(--bt-accent-2)" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x={pad.left} y={h - 6} fontSize="9" fill="var(--bt-muted)">{series[0]?.date ?? ''}</text>
        <text x={w - pad.right} y={h - 6} textAnchor="end" fontSize="9" fill="var(--bt-muted)">{latest?.date ?? ''}</text>
      </SvgChartGrid>
    </section>
  );
}

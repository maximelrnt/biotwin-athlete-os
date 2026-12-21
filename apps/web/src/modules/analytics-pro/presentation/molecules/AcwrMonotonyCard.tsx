'use client';

import React from 'react';
import type { WorkloadRatiosDto } from '@biotwin/shared-types';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { METRIC_GLOSSARY } from '../../../os-shell/domain/metricGlossary';

interface AcwrMonotonyCardProps {
  ratios: WorkloadRatiosDto;
}

const ZONE_LABELS: Record<WorkloadRatiosDto['zone'], string> = {
  UNDERTRAINED: 'Sous-charge',
  SWEET_SPOT: 'Zone optimale (0.8–1.3)',
  CAUTION: 'Vigilance (1.3–1.5)',
  DANGER: 'Surcharge (>1.5)',
};

export function AcwrMonotonyCard({ ratios }: AcwrMonotonyCardProps) {
  const acwrPct = Math.min(100, Math.max(2, (ratios.acwr / 2.0) * 100));
  const monoPct = Math.min(100, Math.max(4, (ratios.monotony / 5.0) * 100));
  const strainPct = Math.min(100, Math.max(4, (ratios.strain / 4000) * 100));

  return (
    <section
      data-bt-layer="AcwrMonotonyCard"
      data-bt-agent="ScienceAgent"
      className="bt-card flex flex-col justify-between gap-4 rounded-3xl p-5"
    >
      <div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Prévention blessure
        </span>
        <h3 className="mt-0.5 flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          ACWR &amp; Foster Monotony
          <MetricInfoTooltip {...METRIC_GLOSSARY.ACWR} />
        </h3>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <MetricInfoTooltip {...METRIC_GLOSSARY.ACWR}>
            <span style={{ color: 'var(--bt-muted)' }}>ACWR (Aigu / Chronique)</span>
          </MetricInfoTooltip>
          <span className="font-mono-tech font-bold" style={{ color: 'var(--bt-accent-2)' }}>
            {ratios.acwr.toFixed(2)} · {ZONE_LABELS[ratios.zone]}
          </span>
        </div>
        <div className="relative h-4 overflow-hidden rounded-full bg-white/10">
          <div
            className="absolute inset-y-0"
            style={{ left: '40%', width: '25%', background: 'rgba(52, 211, 153, 0.25)' }}
          />
          <div
            className="absolute top-0.5 h-3 w-3 -translate-x-1/2 rounded-full border border-white"
            style={{ left: `${acwrPct}%`, background: 'var(--bt-accent-2)' }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bt-card-strong rounded-2xl p-3">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>
            <MetricInfoTooltip {...METRIC_GLOSSARY.MONOTONY}><span>Monotonie</span></MetricInfoTooltip>
            <MetricInfoTooltip {...METRIC_GLOSSARY.MONOTONY} />
          </div>
          <div className="font-mono-tech mt-1 text-xl font-bold" style={{ color: 'var(--bt-warn)' }}>
            {ratios.monotony.toFixed(2)}
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full" style={{ width: `${monoPct}%`, background: 'var(--bt-warn)' }} />
          </div>
        </div>
        <div className="bt-card-strong rounded-2xl p-3">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>
            <MetricInfoTooltip {...METRIC_GLOSSARY.STRAIN}><span>Contrainte (Strain)</span></MetricInfoTooltip>
            <MetricInfoTooltip {...METRIC_GLOSSARY.STRAIN} />
          </div>
          <div className="font-mono-tech mt-1 text-xl font-bold" style={{ color: 'var(--bt-danger)' }}>
            {Math.round(ratios.strain)}
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full" style={{ width: `${strainPct}%`, background: 'var(--bt-danger)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

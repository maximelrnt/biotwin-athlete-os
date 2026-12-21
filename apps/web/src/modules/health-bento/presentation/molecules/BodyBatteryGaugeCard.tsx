'use client';

import React from 'react';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { METRIC_GLOSSARY } from '../../../os-shell/domain/metricGlossary';

interface BodyBatteryGaugeCardProps {
  bodyBattery: number;
  rmssdMs: number | null;
}

export function BodyBatteryGaugeCard({ bodyBattery, rmssdMs }: BodyBatteryGaugeCardProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(bodyBattery)));
  const radius = 58;
  const halfCircumference = Math.PI * radius;
  const dashOffset = halfCircumference * (1 - clamped / 100);

  return (
    <section
      data-bt-layer="BodyBatteryGauge"
      data-bt-agent="BioAgent"
      className="bt-card flex flex-col items-center justify-between rounded-3xl p-5"
    >
      <div className="w-full text-left">
        <span className="font-mono-tech flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          <MetricInfoTooltip {...METRIC_GLOSSARY.BODY_BATTERY}><span>Body Battery</span></MetricInfoTooltip>
          <MetricInfoTooltip {...METRIC_GLOSSARY.BODY_BATTERY} />
        </span>
        <h3 className="mt-1 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Réserve énergétique
        </h3>
      </div>

      <svg viewBox="0 0 160 98" className="my-2 w-48" role="img" aria-label={`Body Battery ${clamped} sur 100`}>
        <path
          d="M 22 80 A 58 58 0 0 1 138 80"
          fill="none"
          stroke="var(--bt-border)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 22 80 A 58 58 0 0 1 138 80"
          fill="none"
          stroke="var(--bt-accent-2)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={halfCircumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 600ms ease' }}
        />
        <text x="80" y="72" textAnchor="middle" fontSize="28" fontWeight="800" fill="var(--bt-text)">
          {clamped}
        </text>
        <text x="80" y="90" textAnchor="middle" fontSize="10" fill="var(--bt-muted)">
          / 100 pts
        </text>
      </svg>

      <div className="font-mono-tech flex items-center gap-1 text-xs" style={{ color: 'var(--bt-muted)' }}>
        <MetricInfoTooltip {...METRIC_GLOSSARY.RMSSD}><span>VFC rMSSD</span></MetricInfoTooltip> : {rmssdMs !== null ? `${rmssdMs} ms` : 'En attente de relevé'}
      </div>
    </section>
  );
}

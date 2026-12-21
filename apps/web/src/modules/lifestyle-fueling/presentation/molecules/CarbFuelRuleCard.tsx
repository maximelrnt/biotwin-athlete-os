'use client';

import React from 'react';
import type { FuelingProtocolDto } from '@biotwin/shared-types';

interface CarbFuelRuleCardProps {
  rule: FuelingProtocolDto;
}

export function CarbFuelRuleCard({ rule }: CarbFuelRuleCardProps) {
  return (
    <section
      data-bt-layer="CarbFuelRule"
      data-bt-agent="FuelAgent"
      className="bt-card flex flex-col justify-between gap-3 rounded-3xl p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Règle d&apos;or ravitaillement
          </span>
          <h3 className="mt-1 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            {rule.label}
          </h3>
        </div>
        <span
          className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
          style={{
            background: rule.dualSource ? 'rgba(249,115,22,0.18)' : 'rgba(56,189,248,0.16)',
            color: rule.dualSource ? 'var(--bt-warn)' : 'var(--bt-accent)',
          }}
        >
          {rule.dualSource ? '2:1 Gluc/Fruc' : 'Mono-source'}
        </span>
      </div>

      <p className="text-xs leading-relaxed" style={{ color: 'var(--bt-muted)' }}>
        {rule.rationale}
      </p>

      <div className="font-mono-tech flex flex-wrap gap-3 text-[11px]">
        <span style={{ color: 'var(--bt-accent-2)' }}>⚡ {rule.carbsPerHourGrams} g glucides/h</span>
        <span style={{ color: 'var(--bt-accent)' }}>💧 {rule.sodiumMgPerHour} mg sodium/h</span>
        <span style={{ color: 'var(--bt-muted)' }}>⏱ {rule.sessionDurationMin} min</span>
      </div>
    </section>
  );
}

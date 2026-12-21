'use client';

import React from 'react';
import type { DailyNutritionDto } from '@biotwin/shared-types';

interface DailyFuelingRingCardProps {
  nutrition: DailyNutritionDto;
}

export function DailyFuelingRingCard({ nutrition }: DailyFuelingRingCardProps) {
  const pct = Math.min(100, Math.round((nutrition.proteinGrams / Math.max(1, nutrition.proteinTargetGrams)) * 100));
  const r = 46;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  return (
    <section
      data-bt-layer="DailyFuelingRing"
      data-bt-agent="FuelAgent"
      className="bt-card flex items-center justify-between gap-4 rounded-3xl p-5"
    >
      <div className="space-y-1.5">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Apports du jour
        </span>
        <h3 className="text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Protéines {pct >= 100 ? 'atteintes' : 'en cours'}
        </h3>
        <div className="font-mono-tech text-2xl font-extrabold" style={{ color: 'var(--bt-accent-2)' }}>
          {nutrition.proteinGrams} / {nutrition.proteinTargetGrams} g
        </div>
        <div className="text-xs" style={{ color: 'var(--bt-muted)' }}>
          Glucides : {nutrition.carbsGrams} / {nutrition.carbsTargetGrams} g
        </div>
      </div>

      <svg viewBox="0 0 120 120" className="h-28 w-28 shrink-0" role="img" aria-label={`Protéines ${pct}%`}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--bt-border)" strokeWidth="10" />
        <circle
          cx="60" cy="60" r={r} fill="none" stroke="var(--bt-accent-2)" strokeWidth="10"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
          transform="rotate(-90 60 60)"
        />
        <text x="60" y="65" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--bt-text)">
          {pct}%
        </text>
      </svg>
    </section>
  );
}

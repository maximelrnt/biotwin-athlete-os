'use client';

import React from 'react';
import type { SleepNightDto } from '@biotwin/shared-types';
import { buildSleepBreakdown, SLEEP_STAGE_META } from '../../domain/sleepStagesBuilder';

interface SleepSevenNightsCardProps {
  nights: SleepNightDto[];
  selectedDate?: string | null;
  onSelectNight?: (date: string) => void;
}

const LEGEND_ORDER = ['DEEP', 'LIGHT', 'REM', 'AWAKE'] as const;

export function SleepSevenNightsCard({ nights, selectedDate, onSelectNight }: SleepSevenNightsCardProps) {
  const avg = nights.length ? nights.reduce((acc, n) => acc + n.durationHours, 0) / nights.length : 0;
  const avgScore = nights.length ? Math.round(nights.reduce((a, b) => a + b.score, 0) / nights.length) : null;
  const maxHours = Math.max(9.5, ...nights.map((n) => n.durationHours));

  return (
    <section
      data-bt-layer="SleepSevenNights"
      data-bt-agent="RecoveryAgent"
      className="bt-card flex flex-col justify-between gap-4 rounded-3xl p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Sommeil · 7 nuits
          </span>
          <h3 className="mt-1 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Moyenne {avg.toFixed(1)} h
          </h3>
        </div>
        <span className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px]" style={{ background: 'var(--bt-surface-strong)', color: 'var(--bt-accent-2)' }}>
          {avgScore !== null ? `Score ${avgScore}` : '--'}
        </span>
      </div>

      <div className="flex h-36 items-end justify-between gap-2">
        {nights.map((night) => {
          const b = buildSleepBreakdown(night);
          const totalHeight = Math.max(24, Math.round((night.durationHours / maxHours) * 100));
          const isSelected = night.date === selectedDate;
          return (
            <button
              key={night.date}
              type="button"
              onClick={() => onSelectNight?.(night.date)}
              aria-pressed={isSelected}
              className="flex flex-1 flex-col items-center gap-1.5 rounded-xl p-0.5 transition hover:opacity-95"
              style={{ outline: isSelected ? '1px solid var(--bt-accent)' : '1px solid transparent' }}
              title={`${night.dayLabel} · ${night.durationHours.toFixed(1)}h · Profond ${b.deepPct}% · Léger ${b.lightPct}% · Paradoxal ${b.remPct}% · Éveil ${b.awakePct}%`}
            >
              <span className="font-mono-tech text-[9px]" style={{ color: isSelected ? 'var(--bt-text)' : 'var(--bt-muted)' }}>
                {night.durationHours.toFixed(1)}
              </span>
              <div className="flex h-24 w-full items-end overflow-hidden rounded-lg" style={{ background: 'var(--bt-surface-strong)' }}>
                <div className="flex w-full flex-col overflow-hidden rounded-lg" style={{ height: `${totalHeight}%` }}>
                  <div style={{ height: `${b.awakePct}%`, background: SLEEP_STAGE_META.AWAKE.color }} />
                  <div style={{ height: `${b.remPct}%`, background: SLEEP_STAGE_META.REM.color }} />
                  <div style={{ height: `${b.lightPct}%`, background: SLEEP_STAGE_META.LIGHT.color }} />
                  <div style={{ height: `${b.deepPct}%`, background: SLEEP_STAGE_META.DEEP.color }} />
                </div>
              </div>
              <span className="text-[10px] font-semibold" style={{ color: isSelected ? 'var(--bt-accent)' : 'var(--bt-muted)' }}>
                {night.dayLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[10px]" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-muted)' }}>
        {LEGEND_ORDER.map((id) => (
          <span key={id} className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full" style={{ background: SLEEP_STAGE_META[id].color }} />
            {SLEEP_STAGE_META[id].short}
          </span>
        ))}
      </div>
    </section>
  );
}

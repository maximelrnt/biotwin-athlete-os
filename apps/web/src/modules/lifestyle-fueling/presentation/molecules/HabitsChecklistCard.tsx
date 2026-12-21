'use client';

import React from 'react';
import type { HabitItemDto } from '@biotwin/shared-types';

interface HabitsChecklistCardProps {
  habits: HabitItemDto[];
  hydrationGlasses: number;
  hydrationTarget: number;
  onToggleHabit: (habitId: string, nextCompleted: boolean) => void;
  onSetHydration: (glasses: number) => void;
}

export function HabitsChecklistCard({
  habits,
  hydrationGlasses,
  hydrationTarget,
  onToggleHabit,
  onSetHydration,
}: HabitsChecklistCardProps) {
  return (
    <section
      data-bt-layer="HabitsChecklist"
      data-bt-agent="HabitAgent"
      className="bt-card space-y-4 rounded-3xl p-5"
    >
      <div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Habitudes du jour &amp; impact VFC
        </span>
        <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Routines corrélées au rMSSD
        </h3>
      </div>

      <div className="space-y-2">
        {habits.map((h) => (
          <button
            key={h.habitId}
            type="button"
            onClick={() => onToggleHabit(h.habitId, !h.completedToday)}
            className="flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-xs transition"
            style={{
              background: h.completedToday ? 'rgba(52,211,153,0.12)' : 'rgba(148,163,184,0.06)',
              borderColor: h.completedToday ? 'var(--bt-accent-2)' : 'var(--bt-border)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold"
                style={{
                  borderColor: h.completedToday ? 'var(--bt-accent-2)' : 'var(--bt-muted)',
                  color: h.completedToday ? '#03101d' : 'var(--bt-muted)',
                  background: h.completedToday ? 'var(--bt-accent-2)' : 'transparent',
                }}
              >
                {h.completedToday ? '✓' : ''}
              </span>
              <span className="font-medium" style={{ color: 'var(--bt-text)' }}>{h.label}</span>
            </div>
            <div className="font-mono-tech flex items-center gap-2 text-[10px]">
              <span style={{ color: 'var(--bt-warn)' }}>🔥 {h.streakDays}j</span>
              <span style={{ color: h.hrvDeltaMs >= 0 ? 'var(--bt-accent-2)' : 'var(--bt-danger)' }}>
                {h.hrvDeltaMs >= 0 ? `+${h.hrvDeltaMs.toFixed(1)}` : h.hrvDeltaMs.toFixed(1)} ms VFC
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: 'var(--bt-muted)' }}>Hydratation (verres d&apos;eau)</span>
          <span className="font-mono-tech font-bold" style={{ color: 'var(--bt-accent)' }}>
            {hydrationGlasses} / {hydrationTarget}
          </span>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: hydrationTarget }, (_, idx) => {
            const g = idx + 1;
            const active = g <= hydrationGlasses;
            return (
              <button
                key={g}
                type="button"
                onClick={() => onSetHydration(g === hydrationGlasses ? g - 1 : g)}
                className="h-7 flex-1 rounded-lg border transition"
                style={{
                  background: active ? 'var(--bt-accent)' : 'rgba(148,163,184,0.1)',
                  borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)',
                  opacity: active ? 0.9 : 0.45,
                }}
                aria-label={`${g} verres`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

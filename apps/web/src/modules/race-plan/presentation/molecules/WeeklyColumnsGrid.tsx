'use client';

import React from 'react';
import type { PlannedSessionDto } from '@biotwin/shared-types';

interface WeeklyColumnsGridProps {
  sessions: PlannedSessionDto[];
  selectedSessionId: string | null;
  onSelectSession: (id: string) => void;
}

const SPORT_COLOR: Record<PlannedSessionDto['sport'], string> = {
  SWIM: '#38bdf8',
  BIKE: '#f59e0b',
  RUN: '#f97316',
  BRICK: '#fb7185',
  STRENGTH: '#a78bfa',
  REST: '#34d399',
};

export function WeeklyColumnsGrid({ sessions, selectedSessionId, onSelectSession }: WeeklyColumnsGridProps) {
  return (
    <section
      data-bt-layer="WeeklyPlanGrid"
      data-bt-agent="CoachAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Microcycle · LUN–DIM
          </span>
          <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Semaine courante
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
        {sessions.map((s) => {
          const isSel = s.id === selectedSessionId;
          const accent = SPORT_COLOR[s.sport];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectSession(s.id)}
              className="flex flex-col justify-between rounded-2xl border p-3 text-left transition hover:scale-[1.01]"
              style={{
                background: isSel ? 'var(--bt-surface-strong)' : 'rgba(148,163,184,0.06)',
                borderColor: isSel ? accent : 'var(--bt-border)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] font-bold" style={{ color: accent }}>
                  {s.weekdayLabel}
                </span>
                <span className="text-[9px] font-semibold" style={{ color: s.status === 'DONE' ? 'var(--bt-accent-2)' : 'var(--bt-muted)' }}>
                  {s.status === 'DONE' ? '✓ FAIT' : `${s.durationMin}m`}
                </span>
              </div>
              <div className="mt-2">
                <div className="text-xs font-bold leading-snug" style={{ color: 'var(--bt-text)' }}>
                  {s.title}
                </div>
                <div className="mt-1 text-[10px]" style={{ color: 'var(--bt-muted)' }}>
                  {s.targetPaceLabel}
                </div>
              </div>
              <div className="font-mono-tech mt-3 text-[10px]" style={{ color: accent }}>
                {Math.round(s.plannedTrimp)} TRIMP
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

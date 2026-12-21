'use client';

import React from 'react';
import type { RacePlanOverviewDto } from '@biotwin/shared-types';

interface MacrocycleBlockTimelineProps {
  plan: RacePlanOverviewDto;
}

export function MacrocycleBlockTimeline({ plan }: MacrocycleBlockTimelineProps) {
  const nowPct = Math.min(100, Math.max(0, ((plan.currentWeek - 0.5) / plan.totalWeeks) * 100));

  return (
    <section
      data-bt-layer="MacrocycleTheBlock"
      data-bt-agent="CoachAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>
            THE BLOCK · {plan.totalWeeks} semaines
          </span>
          <h3 className="font-serif-editorial mt-0.5 text-3xl" style={{ color: 'var(--bt-text)' }}>
            {plan.goalName}
          </h3>
        </div>
        <span className="font-mono-tech rounded-full px-3 py-1 text-[11px] font-semibold" style={{ background: 'rgba(148,163,184,0.14)', color: 'var(--bt-accent-2)' }}>
          NOW W{plan.currentWeek} · Course {plan.raceDate}
        </span>
      </div>

      <div className="relative flex h-12 overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--bt-border)' }}>
        {plan.phases.map((phase) => {
          const widthPct = ((phase.endWeek - phase.startWeek + 1) / plan.totalWeeks) * 100;
          return (
            <div
              key={phase.phaseKey}
              style={{ width: `${widthPct}%`, backgroundColor: `${phase.accentHex}2a`, borderRight: '1px solid var(--bt-border)' }}
              className="flex flex-col justify-center px-3"
              title={`${phase.label} (S${phase.startWeek}–S${phase.endWeek}) : ${phase.focus}`}
            >
              <span className="truncate text-[11px] font-bold" style={{ color: phase.accentHex }}>
                {phase.label}
              </span>
              <span className="font-mono-tech truncate text-[9px]" style={{ color: 'var(--bt-muted)' }}>
                W{phase.startWeek}–W{phase.endWeek}
              </span>
            </div>
          );
        })}

        <div
          style={{ left: `${nowPct}%`, backgroundColor: 'var(--bt-text)' }}
          className="absolute inset-y-0 w-[2px]"
          title={`Semaine actuelle W${plan.currentWeek}`}
        />
      </div>

      <div className="font-mono-tech mt-3 flex flex-wrap gap-2 text-[10px]" style={{ color: 'var(--bt-muted)' }}>
        {plan.retestWeeks.map((w) => (
          <span key={w} className="rounded-full border px-2 py-0.5" style={{ borderColor: 'var(--bt-border)' }}>
            Retest W{w}
          </span>
        ))}
      </div>
    </section>
  );
}

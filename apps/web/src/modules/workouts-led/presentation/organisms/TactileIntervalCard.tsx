'use client';

import React from 'react';
import type { PlannedSessionDto } from '@biotwin/shared-types';
import { LedMetricDisplay } from '../atoms/LedMetricDisplay';
import { IntervalStepCircles } from '../molecules/IntervalStepCircles';

interface TactileIntervalCardProps {
  sessions: PlannedSessionDto[];
  selectedSession: PlannedSessionDto;
  onSelectSession: (id: string) => void;
  onToggleStep: (sessionId: string, stepNumber: number, nextCompleted: boolean) => void;
}

export function TactileIntervalCard({
  sessions,
  selectedSession,
  onSelectSession,
  onToggleStep,
}: TactileIntervalCardProps) {
  const [paceValue, paceUnit] = selectedSession.targetPaceLabel.includes('/')
    ? selectedSession.targetPaceLabel.split('/')
    : [selectedSession.targetPaceLabel, ''];

  return (
    <section
      data-bt-layer="TactileLedWorkoutCard"
      data-bt-agent="LedAgent"
      className="relative overflow-hidden rounded-3xl p-6 text-orange-50 shadow-2xl"
      style={{
        background: 'linear-gradient(145deg, #c2410c 0%, #9a3412 45%, #431407 100%)',
        border: '1px solid rgba(251,146,60,0.45)',
      }}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {sessions.map((s) => {
            const active = s.id === selectedSession.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSession(s.id)}
                className="font-mono-tech flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold transition"
                style={{
                  background: active ? '#fff7ed' : 'rgba(255,247,237,0.14)',
                  color: active ? '#9a3412' : '#ffedd5',
                }}
                title={s.title}
              >
                {s.weekdayLabel.slice(0, 1)}
              </button>
            );
          })}
        </div>
        <span className="font-mono-tech rounded-full bg-black/25 px-3 py-1 text-[10px] uppercase tracking-widest text-orange-100">
          {selectedSession.sport} · {selectedSession.durationMin} min
        </span>
      </div>

      <h3 className="font-serif-editorial text-3xl text-white sm:text-4xl">{selectedSession.title}</h3>
      <p className="mt-1 text-sm text-orange-100/85">{selectedSession.subtitle}</p>

      <div className="my-5">
        <LedMetricDisplay
          value={paceValue}
          unit={paceUnit ? `/${paceUnit}` : ''}
          subtitle={`Charge prévue · ${Math.round(selectedSession.plannedTrimp)} TRIMP`}
        />
      </div>

      {selectedSession.steps.length > 0 ? (
        <div className="space-y-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-orange-100/80">
            Progression des intervalles (cliquer pour valider)
          </span>
          <IntervalStepCircles
            steps={selectedSession.steps}
            onToggleStep={(num, next) => onToggleStep(selectedSession.id, num, next)}
          />
        </div>
      ) : (
        <div className="font-mono-tech text-xs text-orange-100/80">
          Séance continue · Maintenir la zone cible sans dérive cardiaque.
        </div>
      )}
    </section>
  );
}

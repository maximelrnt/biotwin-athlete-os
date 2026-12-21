'use client';

import React from 'react';
import type { TwinSummaryKpisDto } from '@biotwin/shared-types';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { getGarminRestingHrZone } from '../../domain/garminColorScales';

interface MorningReadinessBriefCardProps {
  summary: TwinSummaryKpisDto;
  restingHrBpm: number | null;
  onStartWorkout: () => void;
}

export function MorningReadinessBriefCard({
  summary,
  restingHrBpm,
  onStartWorkout,
}: MorningReadinessBriefCardProps) {
  const isReady = summary.readinessScore >= 0;
  const hrvDelta =
    summary.latestRmssdMs !== null && summary.baselineRmssdMs !== null && summary.baselineRmssdMs > 0
      ? ((summary.latestRmssdMs - summary.baselineRmssdMs) / summary.baselineRmssdMs) * 100
      : null;

  const advice = isReady
    ? 'Feu vert pour ta séance qualitative (seuil ou tempo). Hydrate-toi dès le réveil.'
    : 'Privilégie une séance aérobie douce (Z2) ou mobilité avant de relancer l’intensité.';

  return (
    <section
      data-bt-layer="MorningReadinessBrief"
      data-bt-agent="BioAgent"
      className="bt-card flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--bt-accent)' }}>
            Morning Readiness Brief · 3 s pour décider
          </span>
          <MetricInfoTooltip
            label="Readiness Brief"
            explanation="Synthèse matinale combinant ta VFC nocturne (rMSSD), ta fréquence cardiaque de repos et ta charge récente."
          />
        </div>
        <h3 className="font-serif-editorial text-2xl sm:text-3xl" style={{ color: 'var(--bt-text)' }}>
          {isReady ? 'Ton corps est prêt pour la qualité.' : 'Journée de consolidation recommandée.'}
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--bt-muted)' }}>
          {advice}{' '}
          {hrvDelta !== null && (
            <span className="font-mono-tech font-semibold" style={{ color: hrvDelta >= -5 ? 'var(--bt-accent-2)' : 'var(--bt-warn)' }}>
              (VFC {hrvDelta >= 0 ? `+${hrvDelta.toFixed(1)}` : hrvDelta.toFixed(1)}%)
            </span>
          )}{' '}
          {restingHrBpm !== null && (
            <span className="font-mono-tech font-semibold" style={{ color: getGarminRestingHrZone(restingHrBpm).color }}>
              · FC repos {Math.round(restingHrBpm)} bpm ({getGarminRestingHrZone(restingHrBpm).label})
            </span>
          )}
        </p>
      </div>

      <button
        type="button"
        onClick={onStartWorkout}
        className="min-h-[44px] shrink-0 rounded-full px-5 text-xs font-bold transition hover:opacity-90"
        style={{ background: isReady ? 'var(--bt-accent-2)' : 'var(--bt-accent)', color: 'var(--bt-bg)' }}
      >
        {isReady ? 'Voir la séance clé →' : 'Adapter la séance →'}
      </button>
    </section>
  );
}

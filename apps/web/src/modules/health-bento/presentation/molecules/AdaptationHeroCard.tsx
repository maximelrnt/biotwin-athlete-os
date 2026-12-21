'use client';

import React from 'react';
import type { HealthBentoSummaryDto } from '@biotwin/shared-types';
import {
  GARMIN_VO2_SEGMENTS,
  getGarminRestingHrZone,
  getGarminVo2MaxZone,
} from '../../domain/garminColorScales';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { METRIC_GLOSSARY } from '../../../os-shell/domain/metricGlossary';

interface AdaptationHeroCardProps {
  bento: HealthBentoSummaryDto;
}

export function AdaptationHeroCard({ bento }: AdaptationHeroCardProps) {
  const vo2Zone = getGarminVo2MaxZone(bento.vo2maxEstimate);
  const rhrZone = bento.restingHrBpm !== null ? getGarminRestingHrZone(bento.restingHrBpm) : null;

  return (
    <section
      data-bt-layer="AdaptationHeroCard"
      data-bt-agent="BioAgent"
      className="bt-card relative overflow-hidden rounded-3xl p-6 sm:p-7"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <span
            className="font-mono-tech inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em]"
            style={{ background: 'rgba(148,163,184,0.14)', color: 'var(--bt-accent-2)' }}
          >
            Bilan physiologique
          </span>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl" style={{ color: 'var(--bt-text)' }}>
            {bento.adaptationHeadline}.
          </h2>
          <p className="max-w-xl text-sm" style={{ color: 'var(--bt-muted)' }}>
            {bento.adaptationSubcopy}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="bt-card-strong flex flex-col items-center gap-1 rounded-2xl px-4 py-3 text-center">
            <div className="font-mono-tech flex items-center gap-1 text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>
              <MetricInfoTooltip {...METRIC_GLOSSARY.VO2MAX}><span>VO2max</span></MetricInfoTooltip>
            </div>
            <div className="font-mono-tech text-2xl font-extrabold" style={{ color: vo2Zone.color }}>
              {bento.vo2maxEstimate.toFixed(1)}
            </div>
            <div className="flex w-full gap-0.5 pt-0.5">
              {GARMIN_VO2_SEGMENTS.map((seg, i) => (
                <span
                  key={seg.label}
                  className="h-1.5 flex-1 rounded-full"
                  style={{ background: seg.color, opacity: i === vo2Zone.index ? 1 : 0.25 }}
                  title={seg.label}
                />
              ))}
            </div>
            <div className="font-mono-tech text-[10px] font-bold" style={{ color: vo2Zone.color }}>
              {vo2Zone.label}
            </div>
          </div>

          <div className="bt-card-strong flex flex-col items-center justify-center gap-1 rounded-2xl px-4 py-3 text-center">
            <div className="font-mono-tech flex items-center gap-1 text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>
              <MetricInfoTooltip {...METRIC_GLOSSARY.FITNESS_AGE}><span>Âge physio</span></MetricInfoTooltip>
            </div>
            <div className="font-mono-tech text-2xl font-extrabold" style={{ color: 'var(--bt-accent-2)' }}>
              {bento.fitnessAgeYears}
            </div>
            <div className="text-[10px]" style={{ color: 'var(--bt-muted)' }}>
              vs {bento.chronologicalAgeYears} ans
            </div>
          </div>

          <div className="bt-card-strong flex flex-col items-center gap-1 rounded-2xl px-4 py-3 text-center">
            <div className="font-mono-tech flex items-center gap-1 text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>
              <MetricInfoTooltip {...METRIC_GLOSSARY.RESTING_HR}><span>FC repos</span></MetricInfoTooltip>
            </div>
            <div className="font-mono-tech text-2xl font-extrabold" style={{ color: rhrZone?.color ?? 'var(--bt-text)' }}>
              {bento.restingHrBpm !== null ? Math.round(bento.restingHrBpm) : '--'}
            </div>
            <div className="font-mono-tech text-[10px] font-bold" style={{ color: rhrZone?.color ?? 'var(--bt-muted)' }}>
              {rhrZone ? `${rhrZone.label} · bpm` : 'bpm'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import type { RacePredictionDto } from '@biotwin/shared-types';

interface RacePredictorCardProps {
  predictions: RacePredictionDto[];
}

export function RacePredictorCard({ predictions }: RacePredictorCardProps) {
  return (
    <section
      data-bt-layer="RacePredictorCard"
      data-bt-agent="ScienceAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Modèle Riegel + CTL / TSB
          </span>
          <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Prédicteur de course
          </h3>
        </div>
        <span className="font-mono-tech text-[10px]" style={{ color: 'var(--bt-accent)' }}>
          Actualisé dynamiquement
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {predictions.map((item) => (
          <div
            key={item.distanceKey}
            className="bt-card-strong flex flex-col justify-between rounded-2xl p-3.5"
          >
            <span className="text-[11px] font-semibold" style={{ color: 'var(--bt-muted)' }}>
              {item.label}
            </span>
            <span className="font-mono-tech mt-2 text-2xl font-bold" style={{ color: 'var(--bt-text)' }}>
              {item.formattedTime}
            </span>
            <span className="font-mono-tech mt-1 text-[10px]" style={{ color: 'var(--bt-accent-2)' }}>
              {item.paceLabel}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

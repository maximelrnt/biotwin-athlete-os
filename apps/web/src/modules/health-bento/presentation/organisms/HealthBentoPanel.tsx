'use client';

import React, { useState } from 'react';
import { useEnduranceAnalytics } from '../../application/hooks/useEnduranceAnalytics';
import { AdaptationHeroCard } from '../molecules/AdaptationHeroCard';
import { SleepSevenNightsCard } from '../molecules/SleepSevenNightsCard';
import { SleepDetailHypnogramCard } from '../molecules/SleepDetailHypnogramCard';
import { StressBubbleCard } from '../molecules/StressBubbleCard';
import { BodyBatteryGaugeCard } from '../molecules/BodyBatteryGaugeCard';
import { RacePredictorCard } from '../molecules/RacePredictorCard';

export function HealthBentoPanel() {
  const { data, isLoading, error, reload } = useEnduranceAnalytics();
  const [selectedNightDate, setSelectedNightDate] = useState<string | null>(null);

  if (isLoading && !data) {
    return (
      <div className="bt-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--bt-muted)' }}>
        Calcul du bilan physiologique et du prédicteur Riegel…
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bt-card flex flex-col items-center gap-3 rounded-3xl p-8 text-center">
        <p className="text-sm text-rose-300">{error ?? 'Données indisponibles.'}</p>
        <button
          type="button"
          onClick={() => void reload()}
          className="rounded-full px-4 py-1.5 text-xs font-semibold"
          style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}
        >
          Réessayer
        </button>
      </div>
    );
  }

  const nights = data.healthBento.sleep7Nights;
  const activeNight = nights.find((n) => n.date === selectedNightDate) ?? nights[nights.length - 1] ?? null;

  return (
    <div className="space-y-5">
      <AdaptationHeroCard bento={data.healthBento} />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <SleepSevenNightsCard
          nights={nights}
          selectedDate={activeNight?.date ?? null}
          onSelectNight={setSelectedNightDate}
        />
        <StressBubbleCard samples={data.healthBento.stressSamples} />
        <BodyBatteryGaugeCard
          bodyBattery={data.healthBento.bodyBattery}
          rmssdMs={data.healthBento.latestRmssdMs}
        />
      </div>
      {activeNight && <SleepDetailHypnogramCard night={activeNight} />}
      <RacePredictorCard predictions={data.racePredictions} />
    </div>
  );
}

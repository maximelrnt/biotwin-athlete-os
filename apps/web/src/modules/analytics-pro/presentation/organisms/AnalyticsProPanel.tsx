'use client';

import React from 'react';
import { useEnduranceAnalytics } from '../../../health-bento/application/hooks/useEnduranceAnalytics';
import { CalendarHeatmapCard } from '../molecules/CalendarHeatmapCard';
import { PmcTimelineCard } from '../molecules/PmcTimelineCard';
import { DoseResponseScatterCard } from '../molecules/DoseResponseScatterCard';
import { AcwrMonotonyCard } from '../molecules/AcwrMonotonyCard';
import { AthleteRadarCard } from '../molecules/AthleteRadarCard';
import { DewPointScatterCard } from '../molecules/DewPointScatterCard';
import { WindRoseCard } from '../molecules/WindRoseCard';
import { BestTrainingWindowsTable } from '../molecules/BestTrainingWindowsTable';
import { GoalLoadSimulatorCard } from '../molecules/GoalLoadSimulatorCard';

export function AnalyticsProPanel() {
  const { data, isLoading, error, reload } = useEnduranceAnalytics();

  if (isLoading && !data) {
    return (
      <div className="bt-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--bt-muted)' }}>
        Calcul du tableau de bord Analytics Pro…
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bt-card flex flex-col items-center gap-3 rounded-3xl p-8 text-center">
        <p className="text-sm text-rose-300">{error ?? 'Analytics indisponibles.'}</p>
        <button
          type="button"
          onClick={() => void reload()}
          className="rounded-full px-4 py-1.5 text-xs font-semibold"
          style={{ background: 'var(--bt-accent)', color: '#03101d' }}
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <GoalLoadSimulatorCard
        currentCtl={data.pmcSeries[data.pmcSeries.length - 1]?.ctl ?? 48}
        currentAtl={data.pmcSeries[data.pmcSeries.length - 1]?.atl ?? 52}
      />
      <CalendarHeatmapCard days={data.calendarHeatmap90d} doseResponse={data.doseResponse} />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <PmcTimelineCard series={data.pmcSeries} />
        <DoseResponseScatterCard points={data.doseResponse} />
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <AcwrMonotonyCard ratios={data.workloadRatios} />
        <AthleteRadarCard axes={data.radarAxes} />
        <WindRoseCard sectors={data.windRose} />
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <DewPointScatterCard regression={data.dewPointRegression} />
        </div>
        <div className="lg:col-span-3">
          <BestTrainingWindowsTable windows={data.weatherWindows} />
        </div>
      </div>
    </div>
  );
}

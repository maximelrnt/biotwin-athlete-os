'use client';

import React, { useState } from 'react';
import { useRacePlan } from '../../application/hooks/useRacePlan';
import { MacrocycleBlockTimeline } from '../molecules/MacrocycleBlockTimeline';
import { WeeklyColumnsGrid } from '../molecules/WeeklyColumnsGrid';
import { TestedZonesCard } from '../molecules/TestedZonesCard';

export function RacePlanPanel() {
  const { plan, isLoading, isSaving, error, reload, updateZones } = useRacePlan();
  const [selectedId, setSelectedId] = useState<string | null>('sess-tue-run');

  if (isLoading && !plan) {
    return (
      <div className="bt-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--bt-muted)' }}>
        Chargement du macrocycle 27 semaines…
      </div>
    );
  }

  if (error || !plan) {
    return (
      <div className="bt-card flex flex-col items-center gap-3 rounded-3xl p-8">
        <p className="text-sm text-rose-300">{error ?? 'Plan indisponible.'}</p>
        <button type="button" onClick={() => void reload()} className="rounded-full px-4 py-1.5 text-xs font-semibold" style={{ background: 'var(--bt-accent)', color: '#03101d' }}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <MacrocycleBlockTimeline plan={plan} />
      <WeeklyColumnsGrid sessions={plan.weeklySessions} selectedSessionId={selectedId} onSelectSession={setSelectedId} />
      <TestedZonesCard zones={plan.testedZones} isSaving={isSaving} onSave={updateZones} />
    </div>
  );
}

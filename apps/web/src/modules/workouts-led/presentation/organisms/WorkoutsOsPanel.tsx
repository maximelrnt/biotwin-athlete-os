'use client';

import React, { useState } from 'react';
import { useRacePlan } from '../../../race-plan/application/hooks/useRacePlan';
import { TactileIntervalCard } from './TactileIntervalCard';
import { LoadMixDonutCard } from '../molecules/LoadMixDonutCard';

export function WorkoutsOsPanel() {
  const { plan, isLoading, error, reload, toggleStep } = useRacePlan();
  const [selectedId, setSelectedId] = useState<string>('sess-tue-run');

  if (isLoading && !plan) {
    return (
      <div className="bt-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--bt-muted)' }}>
        Chargement de l&apos;exécuteur LED Dot-Matrix…
      </div>
    );
  }

  if (error || !plan) {
    return (
      <div className="bt-card flex flex-col items-center gap-3 rounded-3xl p-8">
        <p className="text-sm text-rose-300">{error ?? 'Séances indisponibles.'}</p>
        <button type="button" onClick={() => void reload()} className="rounded-full px-4 py-1.5 text-xs font-semibold" style={{ background: 'var(--bt-accent)', color: '#03101d' }}>
          Réessayer
        </button>
      </div>
    );
  }

  const activeSession =
    plan.weeklySessions.find((s) => s.id === selectedId) ?? plan.weeklySessions[1] ?? plan.weeklySessions[0];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {activeSession && (
          <TactileIntervalCard
            sessions={plan.weeklySessions}
            selectedSession={activeSession}
            onSelectSession={setSelectedId}
            onToggleStep={(sid, num, next) => {
              void toggleStep(sid, num, next);
            }}
          />
        )}
      </div>
      <div className="lg:col-span-5">
        <LoadMixDonutCard mix={plan.loadMixPct} />
      </div>
    </div>
  );
}

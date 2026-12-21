'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import type {
  AnatomicalRegionId,
  ProviderDescriptorDto,
  TwinSummaryKpisDto,
  UnifiedHrvDto,
  UnifiedWorkoutDto,
} from '@biotwin/shared-types';
import { useEnduranceAnalytics } from '../../../health-bento/application/hooks/useEnduranceAnalytics';
import { ReadinessKpiStrip } from '../../../twin/presentation/molecules/ReadinessKpiStrip';
import { UnifiedFeedPanel } from '../../../twin/presentation/organisms/UnifiedFeedPanel';
import type { TwinRenderLayer } from '../../domain/twinTypes';
import { HeroReadinessBanner } from '../molecules/HeroReadinessBanner';
import { AnatomicalRegionPill } from '../atoms/AnatomicalRegionPill';
import { TwinLayerSelector } from '../atoms/TwinLayerSelector';
import { MorningReadinessBriefCard } from '../../../health-bento/presentation/molecules/MorningReadinessBriefCard';
import { getGarminRestingHrZone } from '../../../health-bento/domain/garminColorScales';

const BioTwin3dCanvas = dynamic(
  () => import('./BioTwin3dCanvas').then((m) => m.BioTwin3dCanvas),
  { ssr: false, loading: () => <div className="flex h-[380px] items-center justify-center text-xs" style={{ color: 'var(--bt-muted)' }}>Chargement Jumeau 3D…</div> },
);

interface HomeCockpitPanelProps {
  summary: TwinSummaryKpisDto;
  totalCatalogCount: number;
  workouts: UnifiedWorkoutDto[];
  hrvReadings: UnifiedHrvDto[];
  catalog: ProviderDescriptorDto[];
  onOpenConflicts: () => void;
  onGoToConnections: () => void;
  onOpenAnalytics: () => void;
}

export function HomeCockpitPanel({
  summary, totalCatalogCount, workouts, hrvReadings, catalog,
  onOpenConflicts, onGoToConnections, onOpenAnalytics,
}: HomeCockpitPanelProps) {
  const { data } = useEnduranceAnalytics();
  const [selectedId, setSelectedId] = useState<AnatomicalRegionId | null>('CARDIO_THORAX');
  const [focusNonce, setFocusNonce] = useState(0);
  const [activeLayer, setActiveLayer] = useState<TwinRenderLayer>('HOLOGRAM');
  const anatomical = data?.anatomicalLoad;
  const selectedRegion = anatomical?.regions.find((r) => r.regionId === selectedId) ?? anatomical?.regions[1] ?? null;

  return (
    <div className="space-y-5">
      <HeroReadinessBanner summary={summary} onOpenAnalytics={onOpenAnalytics} />
      <MorningReadinessBriefCard
        summary={summary}
        restingHrBpm={anatomical?.restingHrBpm ?? null}
        onStartWorkout={onOpenAnalytics}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="bt-card relative overflow-hidden rounded-3xl p-4 lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <TwinLayerSelector activeLayer={activeLayer} onSelectLayer={setActiveLayer} />
            <span
              className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold"
              style={{ background: 'var(--bt-surface-strong)', color: getGarminRestingHrZone(anatomical?.restingHrBpm ?? 52).color }}
            >
              ♥ {anatomical ? `${Math.round(anatomical.restingHrBpm)} bpm (${anatomical.pulseHz.toFixed(2)} Hz)` : '52 bpm'}
            </span>
          </div>
          {anatomical ? (
            <BioTwin3dCanvas
              anatomicalLoad={anatomical}
              layer={activeLayer}
              selectedRegionId={selectedId}
              focusRequestNonce={focusNonce}
              onSelectRegion={setSelectedId}
            />
          ) : (
            <div className="flex h-[380px] items-center justify-center text-sm" style={{ color: 'var(--bt-muted)' }}>
              Synchronisation du maillage anatomique…
            </div>
          )}
        </section>

        <section
          data-bt-layer="AnatomicalInspector"
          data-bt-agent="TwinAgent"
          className="bt-card flex flex-col justify-between gap-4 rounded-3xl p-5 lg:col-span-5"
        >
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-muted)' }}>
              Inspection régionale · Calque {activeLayer}
            </span>
            <h3 className="mt-1 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
              {selectedRegion?.label ?? 'Cartographie thermique'}
            </h3>
            <p className="mt-1 text-xs" style={{ color: 'var(--bt-muted)' }}>
              {selectedRegion?.recommendation ?? 'Clique une région pour lire la recommandation du moteur.'}
            </p>
          </div>

          <div className="space-y-2">
            {(anatomical?.regions ?? []).map((reg) => (
              <AnatomicalRegionPill
                key={reg.regionId}
                region={reg}
                selected={reg.regionId === selectedRegion?.regionId}
                onSelect={(r) => { setSelectedId(r.regionId); setFocusNonce((n) => n + 1); }}
              />
            ))}
          </div>
        </section>
      </div>

      <ReadinessKpiStrip summary={summary} totalCatalogCount={totalCatalogCount} onOpenConflicts={onOpenConflicts} />
      <UnifiedFeedPanel workouts={workouts} hrvReadings={hrvReadings} catalog={catalog} onGoToConnections={onGoToConnections} />
    </div>
  );
}

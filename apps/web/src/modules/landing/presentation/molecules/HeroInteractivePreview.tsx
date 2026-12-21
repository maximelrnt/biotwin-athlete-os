'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import type { AnatomicalRegionId } from '@biotwin/shared-types';
import { HERO_DEMO_LOAD } from '../../domain/landingContent';
import type { TwinRenderLayer } from '../../../digital-twin-3d/domain/twinTypes';
import { TwinLayerSelector } from '../../../digital-twin-3d/presentation/atoms/TwinLayerSelector';
import { getGarminRestingHrZone } from '../../../health-bento/domain/garminColorScales';

const BioTwin3dCanvas = dynamic(
  () => import('../../../digital-twin-3d/presentation/organisms/BioTwin3dCanvas').then((m) => m.BioTwin3dCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] items-center justify-center text-xs sm:h-[380px]" style={{ color: 'var(--bt-muted)' }}>
        Initialisation du jumeau 3D…
      </div>
    ),
  },
);

export function HeroInteractivePreview() {
  const [layer, setLayer] = useState<TwinRenderLayer>('HOLOGRAM');
  const [region, setRegion] = useState<AnatomicalRegionId | null>('CARDIO_THORAX');
  const activeRegion = HERO_DEMO_LOAD.regions.find((r) => r.regionId === region) ?? HERO_DEMO_LOAD.regions[1];

  return (
    <div
      data-bt-layer="HeroTwinPreview"
      data-bt-agent="TwinAgent"
      className="bt-card relative overflow-hidden rounded-3xl p-4 sm:p-5"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <TwinLayerSelector activeLayer={layer} onSelectLayer={setLayer} />
        <span
          className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold"
          style={{ background: 'var(--bt-surface-strong)', color: getGarminRestingHrZone(HERO_DEMO_LOAD.restingHrBpm).color }}
        >
          ♥ {HERO_DEMO_LOAD.restingHrBpm} bpm · {HERO_DEMO_LOAD.pulseHz.toFixed(2)} Hz
        </span>
      </div>

      <BioTwin3dCanvas
        anatomicalLoad={HERO_DEMO_LOAD}
        layer={layer}
        selectedRegionId={region}
        onSelectRegion={setRegion}
        className="h-[320px] w-full cursor-grab rounded-2xl active:cursor-grabbing sm:h-[360px]"
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px]" style={{ borderColor: 'var(--bt-border)' }}>
        <div>
          <span className="font-semibold" style={{ color: 'var(--bt-text)' }}>
            {activeRegion.label}
          </span>
          <span style={{ color: 'var(--bt-muted)' }}> — {activeRegion.recommendation} · Clique une zone ou scrolle pour zoomer.</span>
        </div>
        <span
          className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold"
          style={{ background: 'var(--bt-surface-strong)', color: 'var(--bt-accent-2)' }}
        >
          Allure cible 4&apos;12 /km
        </span>
      </div>
    </div>
  );
}

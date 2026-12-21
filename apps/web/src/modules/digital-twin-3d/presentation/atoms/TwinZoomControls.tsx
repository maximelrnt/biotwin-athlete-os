'use client';

import React from 'react';
import type { AnatomicalRegionId } from '@biotwin/shared-types';
import { REGION_ZOOM_SHORTCUTS } from '../../domain/twinCamera';

interface TwinZoomControlsProps {
  focusedRegionId: AnatomicalRegionId | null;
  zoomLevel: number;
  onFocusRegion: (id: AnatomicalRegionId | null) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}

export function TwinZoomControls({
  focusedRegionId,
  zoomLevel,
  onFocusRegion,
  onZoomIn,
  onZoomOut,
  onResetZoom,
}: TwinZoomControlsProps) {
  return (
    <div
      data-bt-layer="TwinZoomControls"
      data-bt-agent="TwinAgent"
      className="flex flex-wrap items-center justify-between gap-2 pt-2"
    >
      <div className="flex max-w-full flex-wrap items-center gap-1">
        {REGION_ZOOM_SHORTCUTS.map((item) => {
          const active = item.id === focusedRegionId;
          return (
            <button
              key={item.id ?? 'FULL'}
              type="button"
              onClick={() => onFocusRegion(item.id)}
              aria-pressed={active}
              className="min-h-[32px] rounded-full border px-2.5 py-1 text-[10px] font-semibold transition hover:opacity-90 sm:min-h-[28px]"
              style={{
                background: active ? 'var(--bt-accent)' : 'var(--bt-surface-strong)',
                borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)',
                color: active ? 'var(--bt-bg)' : 'var(--bt-muted)',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Dézoomer le modèle 3D"
          className="flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold transition hover:opacity-85 sm:h-7 sm:w-7"
          style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface-strong)', color: 'var(--bt-text)' }}
        >
          −
        </button>
        <span
          className="font-mono-tech min-w-[44px] rounded-lg border px-1.5 py-1.5 text-center text-[10px] font-semibold sm:py-1"
          style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface)', color: 'var(--bt-accent-2)' }}
        >
          {zoomLevel.toFixed(1)}×
        </span>
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoomer le modèle 3D"
          className="flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold transition hover:opacity-85 sm:h-7 sm:w-7"
          style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface-strong)', color: 'var(--bt-text)' }}
        >
          +
        </button>
        <button
          type="button"
          onClick={onResetZoom}
          aria-label="Réinitialiser la vue corps entier"
          className="font-mono-tech h-8 rounded-lg border px-2.5 text-[10px] font-semibold transition hover:opacity-85 sm:h-7 sm:px-2"
          style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface-strong)', color: 'var(--bt-muted)' }}
          title="Réinitialiser la caméra 3D"
        >
          1×
        </button>
      </div>
    </div>
  );
}

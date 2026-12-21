'use client';

import React from 'react';
import { TWIN_RENDER_LAYERS, type TwinRenderLayer } from '../../domain/twinTypes';

interface TwinLayerSelectorProps {
  activeLayer: TwinRenderLayer;
  onSelectLayer: (layer: TwinRenderLayer) => void;
}

export function TwinLayerSelector({ activeLayer, onSelectLayer }: TwinLayerSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Calques anatomiques 3D"
      className="inline-flex flex-wrap items-center gap-1 rounded-full border p-0.5"
      style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface-strong)' }}
    >
      {TWIN_RENDER_LAYERS.map((item) => {
        const isActive = item.id === activeLayer;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectLayer(item.id)}
            className="font-mono-tech rounded-full px-2.5 py-1 text-[10px] font-semibold transition"
            style={{
              background: isActive ? 'var(--bt-accent)' : 'transparent',
              color: isActive ? '#03101d' : 'var(--bt-muted)',
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

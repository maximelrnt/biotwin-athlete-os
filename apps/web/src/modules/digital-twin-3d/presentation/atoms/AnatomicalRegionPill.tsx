'use client';

import React from 'react';
import type { AnatomicalRegionLoadDto } from '@biotwin/shared-types';

interface AnatomicalRegionPillProps {
  region: AnatomicalRegionLoadDto;
  selected: boolean;
  onSelect: (region: AnatomicalRegionLoadDto) => void;
}

export function AnatomicalRegionPill({ region, selected, onSelect }: AnatomicalRegionPillProps) {
  const statusColor =
    region.status === 'SURCHARGE'
      ? 'var(--bt-danger)'
      : region.status === 'ACTIF'
        ? 'var(--bt-warn)'
        : 'var(--bt-accent-2)';

  return (
    <button
      type="button"
      onClick={() => onSelect(region)}
      className="flex w-full items-center justify-between gap-2 rounded-2xl border px-3 py-2 text-left text-xs transition"
      style={{
        background: selected ? 'var(--bt-surface-strong)' : 'rgba(148,163,184,0.06)',
        borderColor: selected ? statusColor : 'var(--bt-border)',
      }}
    >
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: statusColor }} />
        <span className="font-medium" style={{ color: 'var(--bt-text)' }}>
          {region.label}
        </span>
      </div>
      <span className="font-mono-tech text-[10px] font-semibold" style={{ color: statusColor }}>
        {Math.round(region.fatigueRatio * 100)}%
      </span>
    </button>
  );
}

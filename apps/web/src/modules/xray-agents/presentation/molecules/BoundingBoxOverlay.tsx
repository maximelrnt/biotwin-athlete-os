'use client';

import React from 'react';
import type { ScannedLayerBox } from '../../domain/domLayerScanner';

interface BoundingBoxOverlayProps {
  layers: ScannedLayerBox[];
}

export function BoundingBoxOverlay({ layers }: BoundingBoxOverlayProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-hidden="true">
      {layers.map((box) => (
        <div
          key={box.id}
          className="absolute border border-[#0D99FF]/80 bg-[#0D99FF]/[0.03]"
          style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
        >
          <span className="font-mono-tech absolute -top-4 left-0 rounded bg-[#0D99FF] px-1.5 py-[1px] text-[9px] font-bold text-white shadow">
            {box.label} · {box.width}×{box.height}
          </span>
        </div>
      ))}
    </div>
  );
}

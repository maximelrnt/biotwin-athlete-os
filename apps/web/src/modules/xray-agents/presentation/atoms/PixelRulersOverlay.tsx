'use client';

import React from 'react';

export function PixelRulersOverlay() {
  const xTicks = Array.from({ length: 16 }, (_, i) => i * 100);
  const yTicks = Array.from({ length: 10 }, (_, i) => i * 100);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      <div className="absolute left-0 right-0 top-0 h-5 border-b border-sky-400/35 bg-slate-950/75">
        {xTicks.map((px) => (
          <div
            key={px}
            className="font-mono-tech absolute top-0 border-l border-sky-400/40 pl-1 text-[8px] text-sky-300"
            style={{ left: `${px}px` }}
          >
            {px}
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 top-0 w-6 border-r border-sky-400/35 bg-slate-950/75">
        {yTicks.map((px) => (
          <div
            key={px}
            className="font-mono-tech absolute left-0.5 border-t border-sky-400/40 pt-0.5 text-[8px] text-sky-300"
            style={{ top: `${px}px` }}
          >
            {px}
          </div>
        ))}
      </div>
    </div>
  );
}

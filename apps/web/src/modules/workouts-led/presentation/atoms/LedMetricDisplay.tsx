'use client';

import React from 'react';

interface LedMetricDisplayProps {
  value: string;
  unit: string;
  subtitle?: string;
}

export function LedMetricDisplay({ value, unit, subtitle }: LedMetricDisplayProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/25 px-5 py-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,247,237,0.75) 1px, transparent 1px)',
          backgroundSize: '5px 5px',
        }}
      />
      <div className="relative flex items-baseline gap-2">
        <span
          className="font-mono-tech text-5xl font-black tracking-tight sm:text-6xl"
          style={{
            color: '#fff7ed',
            textShadow: '0 0 18px rgba(251, 146, 60, 0.72), 0 0 4px rgba(255,255,255,0.65)',
          }}
        >
          {value}
        </span>
        <span className="font-mono-tech text-lg font-bold text-orange-100/90">{unit}</span>
      </div>
      {subtitle && (
        <div className="font-mono-tech relative mt-1 text-[11px] uppercase tracking-[0.16em] text-orange-100/80">
          {subtitle}
        </div>
      )}
    </div>
  );
}

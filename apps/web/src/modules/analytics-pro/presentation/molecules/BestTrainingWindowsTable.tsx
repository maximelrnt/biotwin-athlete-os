'use client';

import React from 'react';
import type { WeatherWindowDayDto } from '@biotwin/shared-types';

interface BestTrainingWindowsTableProps {
  windows: WeatherWindowDayDto[];
}

export function BestTrainingWindowsTable({ windows }: BestTrainingWindowsTableProps) {
  const badgeColor = (verdict: WeatherWindowDayDto['verdict']) => {
    if (verdict === 'OPTIMAL') return 'var(--bt-accent-2)';
    if (verdict === 'CORRECT') return 'var(--bt-accent)';
    return 'var(--bt-warn)';
  };

  return (
    <section
      data-bt-layer="WeatherWindows7d"
      data-bt-agent="MeteoAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Planification extérieure · 7 jours
          </span>
          <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Meilleures fenêtres d&apos;entraînement
          </h3>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b text-[10px] uppercase tracking-wider" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-muted)' }}>
              <th className="py-2 pr-3">Jour</th>
              <th className="py-2 pr-3">Temp</th>
              <th className="py-2 pr-3">Point rosée</th>
              <th className="py-2 pr-3">Vent</th>
              <th className="py-2 pr-3">Pluie</th>
              <th className="py-2 pr-3">Créneau idéal</th>
              <th className="py-2 text-right">Indice</th>
            </tr>
          </thead>
          <tbody>
            {windows.map((row) => (
              <tr key={row.date} className="border-b last:border-b-0" style={{ borderColor: 'var(--bt-border)' }}>
                <td className="py-2.5 pr-3 font-semibold" style={{ color: 'var(--bt-text)' }}>{row.dayLabel}</td>
                <td className="font-mono-tech py-2.5 pr-3" style={{ color: 'var(--bt-text)' }}>{row.tempC.toFixed(1)}°C</td>
                <td className="font-mono-tech py-2.5 pr-3" style={{ color: 'var(--bt-muted)' }}>{row.dewPointC.toFixed(1)}°C</td>
                <td className="font-mono-tech py-2.5 pr-3" style={{ color: 'var(--bt-muted)' }}>{row.windKmh.toFixed(0)} km/h</td>
                <td className="font-mono-tech py-2.5 pr-3" style={{ color: 'var(--bt-muted)' }}>{row.rainProbPct}%</td>
                <td className="font-mono-tech py-2.5 pr-3" style={{ color: 'var(--bt-accent)' }}>{row.optimalWindow}</td>
                <td className="py-2.5 text-right">
                  <span
                    className="font-mono-tech inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                    style={{ borderColor: badgeColor(row.verdict), color: badgeColor(row.verdict) }}
                  >
                    {row.score} · {row.verdict}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

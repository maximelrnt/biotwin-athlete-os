'use client';

import React, { useMemo, useState } from 'react';
import type { CalendarHeatmapDayDto, DoseResponsePointDto } from '@biotwin/shared-types';
import { buildSportByDateMap, getSportMeta, HEATMAP_SPORTS, resolveDaySport } from '../../domain/heatmapActivityColors';

interface CalendarHeatmapCardProps {
  days: CalendarHeatmapDayDto[];
  doseResponse?: DoseResponsePointDto[];
}

const INTENSITY_OPACITIES = [0.16, 0.34, 0.56, 0.78, 1];
const ACTIVITY_OPACITIES = [0.22, 0.48, 0.68, 0.85, 1];

export function CalendarHeatmapCard({ days, doseResponse = [] }: CalendarHeatmapCardProps) {
  const [colorMode, setColorMode] = useState<'ACTIVITY' | 'INTENSITY'>('ACTIVITY');
  const activeDays = days.filter((d) => d.trimp > 0).length;
  const totalTrimp = days.reduce((acc, d) => acc + d.trimp, 0);
  const sportByDate = useMemo(() => buildSportByDateMap(doseResponse), [doseResponse]);

  const enriched = useMemo(
    () => days.map((day) => ({ day, sport: getSportMeta(resolveDaySport(day, sportByDate)) })),
    [days, sportByDate],
  );

  return (
    <section
      data-bt-layer="CalendarHeatmap90d"
      data-bt-agent="ScienceAgent"
      className="bt-card space-y-2.5 rounded-3xl px-4 py-3.5 sm:px-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h3 className="text-sm font-bold sm:text-base" style={{ color: 'var(--bt-text)' }}>
            Fresque 90 jours
          </h3>
          <span className="font-mono-tech text-[11px]" style={{ color: 'var(--bt-accent-2)' }}>
            {activeDays} j actifs · {Math.round(totalTrimp)} TRIMP
          </span>
        </div>

        <div className="inline-flex rounded-full border p-0.5" style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface-strong)' }}>
          {([{ id: 'ACTIVITY', label: 'Activité' }, { id: 'INTENSITY', label: 'Intensité' }] as const).map((tab) => {
            const active = colorMode === tab.id;
            return (
              <button key={tab.id} type="button" onClick={() => setColorMode(tab.id)} aria-pressed={active}
                className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition"
                style={{ background: active ? 'var(--bt-accent)' : 'transparent', color: active ? 'var(--bt-bg)' : 'var(--bt-muted)' }}>
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Wide compact horizontal mural: 30 cols × 3 rows on desktop */}
      <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(30,minmax(0,1fr))]">
        {enriched.map(({ day, sport }) => {
          const isRest = day.intensityLevel === 0;
          const bg = colorMode === 'ACTIVITY'
            ? sport.color
            : isRest ? 'rgba(148,163,184,0.22)' : 'var(--bt-accent-2)';
          const op = colorMode === 'ACTIVITY'
            ? ACTIVITY_OPACITIES[day.intensityLevel]
            : INTENSITY_OPACITIES[day.intensityLevel];

          return (
            <div key={day.date} title={`${day.date} · ${sport.label} · ${Math.round(day.trimp)} TRIMP · ${day.sessionCount} séance(s)`}
              className="aspect-square rounded-[3px] transition-transform hover:z-10 hover:scale-125"
              style={{ backgroundColor: bg, opacity: isRest ? 0.45 : op }} />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]" style={{ color: 'var(--bt-muted)' }}>
        <div className="flex flex-wrap items-center gap-2.5">
          {colorMode === 'ACTIVITY' && HEATMAP_SPORTS.map((sp) => (
            <span key={sp.id} className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: sp.color }} />
              {sp.label}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <span>Repos</span>
          {INTENSITY_OPACITIES.map((op, idx) => (
            <span
              key={idx}
              className="h-2.5 w-2.5 rounded-[2px]"
              style={{
                backgroundColor: idx === 0 ? 'rgba(148,163,184,0.25)' : colorMode === 'ACTIVITY' ? 'var(--bt-text)' : 'var(--bt-accent-2)',
                opacity: op,
              }}
            />
          ))}
          <span>Intense</span>
        </div>
      </div>
    </section>
  );
}

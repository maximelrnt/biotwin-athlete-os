'use client';

import React, { useMemo } from 'react';
import type { SleepNightDto } from '@biotwin/shared-types';
import { buildSleepBreakdown, formatMinutesHm, SLEEP_STAGE_META, type SleepStageId } from '../../domain/sleepStagesBuilder';

interface SleepDetailHypnogramCardProps {
  night: SleepNightDto;
}

const STAGE_ROWS: readonly SleepStageId[] = ['AWAKE', 'REM', 'LIGHT', 'DEEP'];
const ROW_Y: Record<SleepStageId, number> = { AWAKE: 18, REM: 52, LIGHT: 86, DEEP: 120 };

export function SleepDetailHypnogramCard({ night }: SleepDetailHypnogramCardProps) {
  const b = useMemo(() => buildSleepBreakdown(night), [night]);
  const svgW = 680; const svgH = 142; const leftPad = 64; const plotW = svgW - leftPad - 12;

  const polylinePoints = useMemo(
    () => b.segments.flatMap((seg) => {
      const y = ROW_Y[seg.stage];
      return [`${(leftPad + (seg.startMin / b.totalMinutes) * plotW).toFixed(1)},${y}`, `${(leftPad + (seg.endMin / b.totalMinutes) * plotW).toFixed(1)},${y}`];
    }).join(' '),
    [b.segments, b.totalMinutes, plotW],
  );

  const stageCards = [
    { id: 'DEEP' as const, min: b.deepMin, pct: b.deepPct },
    { id: 'LIGHT' as const, min: b.lightMin, pct: b.lightPct },
    { id: 'REM' as const, min: b.remMin, pct: b.remPct },
    { id: 'AWAKE' as const, min: b.awakeMin, pct: b.awakePct },
  ];

  return (
    <section data-bt-layer="SleepDetailHypnogram" data-bt-agent="RecoveryAgent" className="bt-card space-y-4 rounded-3xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-accent)' }}>
            Architecture du sommeil · {night.dayLabel} ({night.date})
          </span>
          <h3 className="mt-1 text-xl font-bold" style={{ color: 'var(--bt-text)' }}>
            {formatMinutesHm(b.totalMinutes)} de nuit · <span className="font-mono-tech" style={{ color: 'var(--bt-accent-2)' }}>Score {night.score}</span>
          </h3>
          <p className="font-mono-tech mt-0.5 text-[11px]" style={{ color: 'var(--bt-muted)' }}>
            {b.bedtimeLabel} → {b.wakeLabel} · Efficacité {b.efficiencyPct}% · {b.cyclesCount} cycles
          </p>
        </div>
        <span className="font-mono-tech rounded-full border px-3 py-1 text-[10px]" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-muted)' }}>
          Cycles ultradiens estimés
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-auto w-full min-w-[420px]" role="img" aria-label={`Hypnogramme du sommeil ${night.dayLabel}`}>
          {STAGE_ROWS.map((id) => (
            <g key={id}>
              <line x1={leftPad} x2={svgW - 12} y1={ROW_Y[id]} y2={ROW_Y[id]} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
              <text x={0} y={ROW_Y[id] + 4} fill="currentColor" fillOpacity="0.72" fontSize="11" fontWeight="600">{SLEEP_STAGE_META[id].short}</text>
            </g>
          ))}
          <polyline fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" points={polylinePoints} />
          {b.segments.map((seg, idx) => (
            <rect key={`${seg.stage}-${idx}`} x={leftPad + (seg.startMin / b.totalMinutes) * plotW} y={ROW_Y[seg.stage] - 10}
              width={Math.max(2, ((seg.endMin - seg.startMin) / b.totalMinutes) * plotW)} height={20} rx={4}
              fill={SLEEP_STAGE_META[seg.stage].color} fillOpacity={0.9}>
              <title>{`${SLEEP_STAGE_META[seg.stage].label} · ${Math.round(seg.endMin - seg.startMin)} min`}</title>
            </rect>
          ))}
        </svg>
        <div className="font-mono-tech mt-1 flex justify-between pl-16 pr-3 text-[10px]" style={{ color: 'var(--bt-muted)' }}>
          <span>{b.bedtimeLabel}</span><span>{b.midpointLabel}</span><span>{b.wakeLabel}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {stageCards.map((item) => {
          const meta = SLEEP_STAGE_META[item.id];
          return (
            <div key={item.id} className="bt-card-strong space-y-1.5 rounded-2xl p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--bt-text)' }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: meta.color }} />{meta.label}
                </span>
                <span className="font-mono-tech text-[10px]" style={{ color: 'var(--bt-muted)' }}>{meta.target}</span>
              </div>
              <div className="font-mono-tech flex items-baseline justify-between">
                <span className="text-lg font-extrabold" style={{ color: meta.color }}>{formatMinutesHm(item.min)}</span>
                <span className="text-xs font-bold" style={{ color: 'var(--bt-text)' }}>{item.pct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--bt-surface)' }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${item.pct}%`, background: meta.color }} />
              </div>
              <p className="text-[10px]" style={{ color: 'var(--bt-muted)' }}>{meta.benefit}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

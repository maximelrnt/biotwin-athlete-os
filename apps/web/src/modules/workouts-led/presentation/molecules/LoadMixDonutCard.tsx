'use client';

import React, { useMemo, useState } from 'react';
import {
  evaluateLoadMix, getGoalPreset, LOAD_MIX_GOALS, rebalanceMix,
  SPORT_META, type LoadMixGoalId, type LoadMixPct, type LoadSportKey,
} from '../../domain/loadMixCoach';

interface LoadMixDonutCardProps {
  mix: LoadMixPct;
}

const SPORT_KEYS: readonly LoadSportKey[] = ['bike', 'run', 'swim', 'strength'];

export function LoadMixDonutCard({ mix: initialMix }: LoadMixDonutCardProps) {
  const [goalId, setGoalId] = useState<LoadMixGoalId>('TRI_703');
  const [volumeTrimp, setVolumeTrimp] = useState<number>(620);
  const [mix, setMix] = useState<LoadMixPct>(initialMix);

  const preset = getGoalPreset(goalId);
  const evaluation = useMemo(() => evaluateLoadMix(goalId, volumeTrimp, mix), [goalId, volumeTrimp, mix]);
  const isCustom = volumeTrimp !== preset.targetTrimp || SPORT_KEYS.some((k) => mix[k] !== preset.recommendedMix[k]);

  const applyPreset = (id: LoadMixGoalId) => {
    const next = getGoalPreset(id);
    setGoalId(id); setVolumeTrimp(next.targetTrimp); setMix({ ...next.recommendedMix });
  };

  const r = 46; const circ = 2 * Math.PI * r; let offsetAcc = 0;

  return (
    <section data-bt-layer="LoadMixDonut" data-bt-agent="CoachAgent" className="bt-card flex flex-col gap-3 rounded-3xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>Plan proposé &amp; édition manuelle</span>
          <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>Mix de charge TRIMP</h3>
        </div>
        <span className="font-mono-tech rounded-full border px-2.5 py-0.5 text-[10px] font-semibold" style={{ borderColor: 'var(--bt-border)', color: isCustom ? 'var(--bt-accent)' : 'var(--bt-accent-2)' }}>
          {isCustom ? 'Ajusté manuel' : 'Plan proposé'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {LOAD_MIX_GOALS.map((g) => {
          const active = g.id === goalId;
          return (
            <button key={g.id} type="button" onClick={() => applyPreset(g.id)} aria-pressed={active}
              className="rounded-full border px-2.5 py-1 text-[10px] font-semibold transition"
              style={{ borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)', background: active ? 'var(--bt-accent)' : 'var(--bt-surface-strong)', color: active ? 'var(--bt-bg)' : 'var(--bt-muted)' }}>
              {g.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <svg viewBox="0 0 124 124" className="h-28 w-28 shrink-0" role="img" aria-label="Mix de charge TRIMP">
          {SPORT_KEYS.map((k) => {
            const dash = (mix[k] / 100) * circ;
            const node = (
              <circle key={k} cx="62" cy="62" r={r} fill="none" stroke={SPORT_META[k].color} strokeWidth="14"
                strokeDasharray={`${dash} ${Math.max(0, circ - dash)}`} strokeDashoffset={-offsetAcc} transform="rotate(-90 62 62)" />
            );
            offsetAcc += dash;
            return node;
          })}
          <text x="62" y="59" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bt-text)">{volumeTrimp}</text>
          <text x="62" y="73" textAnchor="middle" fontSize="8.5" fill="var(--bt-muted)">TRIMP/sem</text>
        </svg>

        <div className="w-full space-y-1.5">
          {SPORT_KEYS.map((k) => (
            <label key={k} className="block space-y-0.5 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--bt-muted)' }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: SPORT_META[k].color }} />
                  {SPORT_META[k].label}
                </span>
                <span className="font-mono-tech font-bold" style={{ color: 'var(--bt-text)' }}>
                  {mix[k]}% <span className="text-[9px] font-normal opacity-60">(cible {preset.recommendedMix[k]}%)</span>
                </span>
              </div>
              <input type="range" min={0} max={90} step={1} value={mix[k]} onChange={(e) => setMix((prev) => rebalanceMix(prev, k, Number(e.target.value)))} className="h-1.5 w-full accent-[var(--bt-accent)]" />
            </label>
          ))}
        </div>
      </div>

      <label className="block space-y-1 text-[11px]">
        <div className="flex items-center justify-between">
          <span style={{ color: 'var(--bt-muted)' }}>Volume hebdomadaire (cible {preset.targetTrimp} TRIMP)</span>
          <span className="font-mono-tech font-bold" style={{ color: 'var(--bt-text)' }}>{volumeTrimp} TRIMP</span>
        </div>
        <input type="range" min={200} max={950} step={10} value={volumeTrimp}
          onChange={(e) => setVolumeTrimp(Number(e.target.value))} className="w-full accent-[var(--bt-accent-2)]" />
      </label>

      <div className="bt-card-strong space-y-1.5 rounded-2xl border p-3" style={{ borderColor: evaluation.color }}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-xs font-extrabold" style={{ color: evaluation.color }}>Note qualité : {evaluation.score} / 100 · {evaluation.grade}</span>
          {isCustom && <button type="button" onClick={() => applyPreset(goalId)} className="font-mono-tech text-[10px] underline-offset-4 hover:underline" style={{ color: 'var(--bt-accent)' }}>↺ Plan proposé</button>}
        </div>
        <div className="h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--bt-surface)' }}>
          <div className="h-full rounded-full transition-all" style={{ width: `${evaluation.score}%`, background: evaluation.color }} />
        </div>
        <p className="text-[11px] leading-snug" style={{ color: 'var(--bt-muted)' }}>{evaluation.advice}</p>
      </div>
    </section>
  );
}

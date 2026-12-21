'use client';

import React, { useMemo, useState } from 'react';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { ProConceptBadge } from '../../../os-shell/presentation/atoms/ProConceptBadge';

interface GoalLoadSimulatorCardProps {
  currentCtl: number;
  currentAtl: number;
}

function formatHm(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  return `${h}h${String(m).padStart(2, '0')}`;
}

export function GoalLoadSimulatorCard({ currentCtl, currentAtl }: GoalLoadSimulatorCardProps) {
  const [deltaPct, setDeltaPct] = useState(10);

  const proj = useMemo(() => {
    const baseCtl = Math.max(25, currentCtl || 48);
    const baseAtl = Math.max(20, currentAtl || 52);
    const factor = 1 + deltaPct / 100;
    const nextCtl = baseCtl * (1 + (deltaPct / 100) * 0.42);
    const nextAtl = baseAtl * factor;
    const nextTsb = nextCtl - nextAtl;
    const nextAcwr = nextAtl / Math.max(10, nextCtl);
    const halfImSec = Math.round(18120 - (nextCtl - 48) * 34);
    const riskLabel =
      nextAcwr > 1.35 ? 'Vigilance surcharge' : nextAcwr < 0.8 ? 'Sous-charge' : 'Zone optimale';
    const riskColor =
      nextAcwr > 1.35 ? 'var(--bt-danger)' : nextAcwr < 0.8 ? 'var(--bt-warn)' : 'var(--bt-accent-2)';
    return { nextCtl, nextAtl, nextTsb, nextAcwr, halfIm: formatHm(halfImSec), riskLabel, riskColor };
  }, [currentAtl, currentCtl, deltaPct]);

  return (
    <section
      data-bt-layer="GoalLoadSimulator"
      data-bt-agent="ScienceAgent"
      className="bt-card space-y-4 rounded-3xl p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-accent)' }}>
              Projection 4 semaines
            </span>
            <ProConceptBadge />
            <MetricInfoTooltip
              label="Simulateur de Charge"
              explanation="Ajuste ta charge hebdomadaire pour anticiper l’évolution de ta forme (CTL), de ta fatigue (ATL), de ton ratio ACWR et de ton temps 70.3."
            />
          </div>
          <h3 className="text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Simulateur d&apos;Objectif &amp; Charge
          </h3>
        </div>
        <span className="font-mono-tech rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'var(--bt-surface-strong)', color: 'var(--bt-accent)' }}>
          {deltaPct >= 0 ? `+${deltaPct}%` : `${deltaPct}%`} volume
        </span>
      </div>

      <label className="block space-y-1.5 text-xs" style={{ color: 'var(--bt-muted)' }}>
        Ajustement hebdomadaire de charge TRIMP (-20 % à +30 %)
        <input
          type="range"
          min={-20}
          max={30}
          step={5}
          value={deltaPct}
          onChange={(e) => setDeltaPct(Number(e.target.value))}
          className="h-2 w-full cursor-pointer accent-sky-400"
        />
      </label>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { k: 'CTL Forme', v: proj.nextCtl.toFixed(1), c: 'var(--bt-accent)' },
          { k: 'TSB Fraîcheur', v: proj.nextTsb >= 0 ? `+${proj.nextTsb.toFixed(1)}` : proj.nextTsb.toFixed(1), c: 'var(--bt-accent-2)' },
          { k: 'ACWR Projeté', v: proj.nextAcwr.toFixed(2), c: proj.riskColor },
          { k: 'Est. 70.3', v: proj.halfIm, c: 'var(--bt-text)' },
        ].map((item) => (
          <div key={item.k} className="bt-card-strong rounded-2xl p-3 text-center">
            <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>{item.k}</div>
            <div className="font-mono-tech mt-1 text-xl font-extrabold" style={{ color: item.c }}>{item.v}</div>
          </div>
        ))}
      </div>

      <div className="font-mono-tech flex items-center justify-between text-[11px]">
        <span style={{ color: 'var(--bt-muted)' }}>Zone estimée :</span>
        <span className="font-bold" style={{ color: proj.riskColor }}>{proj.riskLabel}</span>
      </div>
    </section>
  );
}

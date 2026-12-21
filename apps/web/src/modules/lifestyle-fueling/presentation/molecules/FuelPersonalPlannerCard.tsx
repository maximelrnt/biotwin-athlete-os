'use client';

import React from 'react';
import {
  FUEL_SESSION_OPTIONS,
  PREP_PHASE_OPTIONS,
  type CalculatedFuelPlan,
  type FuelPersonalProfile,
} from '../../domain/fuelNeedsPlanner';

interface FuelPersonalPlannerCardProps {
  profile: FuelPersonalProfile;
  plan: CalculatedFuelPlan;
  onChange: (patch: Partial<FuelPersonalProfile>) => void;
}

export function FuelPersonalPlannerCard({ profile, plan, onChange }: FuelPersonalPlannerCardProps) {
  return (
    <section
      data-bt-layer="FuelPersonalPlanner"
      data-bt-agent="FuelAgent"
      className="bt-card space-y-4 rounded-3xl p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-accent)' }}>
            Calibration nutrition · Données perso
          </span>
          <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Besoins adaptés à ta séance &amp; ta prépa
          </h3>
          <p className="text-[11px]" style={{ color: 'var(--bt-muted)' }}>
            Pas encore d&apos;app nutrition connectée ? Renseigne tes paramètres : tout se recalcule et reste sauvegardé localement.
          </p>
        </div>
        <span className="font-mono-tech rounded-full border px-2.5 py-0.5 text-[10px] font-semibold" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-accent-2)' }}>
          Mode manuel (local)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="space-y-1.5">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>Séance du jour</span>
            <div className="flex flex-wrap gap-1.5">
              {FUEL_SESSION_OPTIONS.map((opt) => {
                const active = opt.id === profile.sessionType;
                return (
                  <button key={opt.id} type="button" aria-pressed={active}
                    onClick={() => onChange({ sessionType: opt.id, sessionMinutes: opt.defaultMin })}
                    className="rounded-full border px-3 py-1 text-[11px] font-semibold transition"
                    style={{
                      borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)',
                      background: active ? 'var(--bt-accent)' : 'var(--bt-surface-strong)',
                      color: active ? 'var(--bt-bg)' : 'var(--bt-muted)',
                    }}>
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>Phase de préparation</span>
            <div className="flex flex-wrap gap-1.5">
              {PREP_PHASE_OPTIONS.map((ph) => {
                const active = ph.id === profile.prepPhase;
                return (
                  <button key={ph.id} type="button" aria-pressed={active} onClick={() => onChange({ prepPhase: ph.id })}
                    className="rounded-full border px-3 py-1 text-[11px] font-semibold transition"
                    style={{
                      borderColor: active ? 'var(--bt-accent-2)' : 'var(--bt-border)',
                      background: active ? 'var(--bt-accent-2)' : 'var(--bt-surface-strong)',
                      color: active ? 'var(--bt-bg)' : 'var(--bt-muted)',
                    }}>
                    {ph.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="space-y-1 text-[11px]">
              <div className="flex justify-between"><span style={{ color: 'var(--bt-muted)' }}>Poids</span><strong className="font-mono-tech" style={{ color: 'var(--bt-text)' }}>{profile.weightKg} kg</strong></div>
              <input type="range" min={45} max={120} step={1} value={profile.weightKg} onChange={(e) => onChange({ weightKg: Number(e.target.value) })} className="w-full accent-[var(--bt-accent)]" />
            </label>
            <label className="space-y-1 text-[11px]">
              <div className="flex justify-between"><span style={{ color: 'var(--bt-muted)' }}>Volume sem.</span><strong className="font-mono-tech" style={{ color: 'var(--bt-text)' }}>{profile.weeklyHours} h</strong></div>
              <input type="range" min={3} max={20} step={1} value={profile.weeklyHours} onChange={(e) => onChange({ weeklyHours: Number(e.target.value) })} className="w-full accent-[var(--bt-accent-2)]" />
            </label>
            <label className="space-y-1 text-[11px]">
              <div className="flex justify-between"><span style={{ color: 'var(--bt-muted)' }}>Durée séance</span><strong className="font-mono-tech" style={{ color: 'var(--bt-text)' }}>{profile.sessionMinutes} min</strong></div>
              <input type="range" min={0} max={240} step={15} disabled={profile.sessionType === 'REST'} value={profile.sessionMinutes} onChange={(e) => onChange({ sessionMinutes: Number(e.target.value) })} className="w-full accent-[var(--bt-warn)] disabled:opacity-40" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
          {[
            { label: 'Énergie / jour', val: `${plan.dailyKcal} kcal`, color: 'var(--bt-text)' },
            { label: 'Glucides / jour', val: `${plan.carbsTargetGrams} g`, color: 'var(--bt-warn)' },
            { label: 'Protéines / jour', val: `${plan.proteinTargetGrams} g`, color: 'var(--bt-accent-2)' },
            { label: 'Lipides / jour', val: `${plan.fatsTargetGrams} g`, color: 'var(--bt-accent)' },
            { label: 'Prépa semaine', val: `${Math.round(plan.weeklyKcalEst / 100) / 10}k kcal`, color: 'var(--bt-muted)' },
            { label: 'Hydratation cible', val: `${plan.hydrationTargetGlasses} verres`, color: 'var(--bt-accent)' },
          ].map((item) => (
            <div key={item.label} className="bt-card-strong rounded-2xl p-3 text-center">
              <div className="font-mono-tech text-[9px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>{item.label}</div>
              <div className="font-mono-tech mt-1 text-base font-extrabold" style={{ color: item.color }}>{item.val}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

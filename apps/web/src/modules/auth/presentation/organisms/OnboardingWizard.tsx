'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BIOTWIN_THEMES, type AthleteGoalType } from '@biotwin/shared-types';
import { useOsTheme } from '../../../os-shell/application/hooks/useOsTheme';
import { useAuthSession } from '../../application/hooks/useAuthSession';

const GOALS: { id: AthleteGoalType; label: string; desc: string }[] = [
  { id: 'ENDURANCE', label: 'Endurance', desc: 'Volume aérobie, VFC et régularité.' },
  { id: 'MARATHON_RACE', label: 'Marathon / 70.3', desc: 'Macrocycle 27 semaines & prédictions.' },
  { id: 'HEALTH_RECOVERY', label: 'Santé & Récupération', desc: 'Sommeil, stress & habitudes.' },
  { id: 'HYBRID', label: 'Hybride', desc: 'Équilibre cardio, force et mobilité.' },
];

const SOURCES = ['Strava', 'Garmin Connect', 'Oura Ring', 'WHOOP', 'Apple Santé', 'Polar Flow', 'COROS', 'Zwift'];

export function OnboardingWizard() {
  const router = useRouter();
  const { theme, setTheme } = useOsTheme();
  const { enterDemoMode, busy } = useAuthSession();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [goal, setGoal] = useState<AthleteGoalType>('MARATHON_RACE');
  const [source, setSource] = useState<string>('DEMO_70_3');

  const finish = async () => {
    await enterDemoMode();
    router.push(source === 'DEMO_70_3' ? '/app?demo=1' : '/app?module=CONNECTIONS_FUSION&demo=1');
  };

  return (
    <section data-bt-layer="OnboardingWizard" data-bt-agent="CoachAgent" className="bt-card space-y-6 rounded-3xl p-6 sm:p-8">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>
            Onboarding · Étape {step} / 3
          </span>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((n) => (
              <span key={n} className="h-1.5 w-8 rounded-full" style={{ background: n <= step ? 'var(--bt-accent)' : 'var(--bt-border)' }} />
            ))}
          </div>
        </div>
        <h1 className="font-serif-editorial text-4xl" style={{ color: 'var(--bt-text)' }}>
          {step === 1 ? 'Quel est ton objectif ?' : step === 2 ? 'Choisis ton thème' : 'Connecte une source'}
        </h1>
      </div>

      {step === 1 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {GOALS.map((g) => (
            <button key={g.id} type="button" onClick={() => setGoal(g.id)} className="rounded-2xl border p-4 text-left transition"
              style={{ background: goal === g.id ? 'var(--bt-surface-strong)' : 'transparent', borderColor: goal === g.id ? 'var(--bt-accent)' : 'var(--bt-border)' }}>
              <div className="text-sm font-bold" style={{ color: 'var(--bt-text)' }}>{g.label}</div>
              <div className="mt-1 text-xs" style={{ color: 'var(--bt-muted)' }}>{g.desc}</div>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {BIOTWIN_THEMES.map((t) => (
            <button key={t.id} type="button" onClick={() => setTheme(t.id)} className="flex items-center justify-between rounded-2xl border p-3.5 text-left transition"
              style={{ background: theme === t.id ? 'var(--bt-surface-strong)' : 'transparent', borderColor: theme === t.id ? 'var(--bt-accent)' : 'var(--bt-border)' }}>
              <span className="text-sm font-semibold" style={{ color: 'var(--bt-text)' }}>{t.label}</span>
              <span className="h-4 w-4 rounded-full border border-white/40" style={{ backgroundColor: t.swatchHex }} />
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <button type="button" onClick={() => setSource('DEMO_70_3')} className="w-full rounded-2xl border p-4 text-left"
            style={{ background: source === 'DEMO_70_3' ? 'var(--bt-surface-strong)' : 'transparent', borderColor: source === 'DEMO_70_3' ? 'var(--bt-accent-2)' : 'var(--bt-border)' }}>
            <div className="text-sm font-bold" style={{ color: 'var(--bt-accent-2)' }}>✦ Charger le profil démo Triathlon 70.3 (recommandé)</div>
            <div className="text-xs" style={{ color: 'var(--bt-muted)' }}>42 jours d&apos;historique Garmin + Strava + Oura prêts instantanément.</div>
          </button>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SOURCES.map((s) => (
              <button key={s} type="button" onClick={() => setSource(s)} className="rounded-xl border px-3 py-2 text-xs font-medium transition"
                style={{ borderColor: source === s ? 'var(--bt-accent)' : 'var(--bt-border)', color: source === s ? 'var(--bt-accent)' : 'var(--bt-muted)' }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 pt-2">
        <button type="button" onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))} disabled={step === 1} className="bt-card min-h-[44px] rounded-full px-5 text-xs font-semibold disabled:opacity-40" style={{ color: 'var(--bt-text)' }}>
          ← Retour
        </button>
        {step < 3 ? (
          <button type="button" onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)} className="min-h-[44px] rounded-full px-6 text-xs font-bold" style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}>
            Continuer →
          </button>
        ) : (
          <button type="button" onClick={() => void finish()} disabled={busy} className="min-h-[44px] rounded-full px-6 text-xs font-bold" style={{ background: 'var(--bt-accent-2)', color: 'var(--bt-bg)' }}>
            {busy ? 'Ouverture…' : 'Lancer BioTwin OS →'}
          </button>
        )}
      </div>
    </section>
  );
}

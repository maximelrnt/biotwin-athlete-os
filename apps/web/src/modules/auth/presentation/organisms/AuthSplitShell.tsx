'use client';

import React from 'react';
import Link from 'next/link';
import { useOsTheme } from '../../../os-shell/application/hooks/useOsTheme';
import { ThemeSwitcherPill } from '../../../os-shell/presentation/atoms/ThemeSwitcherPill';
import { LedMetricDisplay } from '../../../workouts-led/presentation/atoms/LedMetricDisplay';

interface AuthSplitShellProps {
  children: React.ReactNode;
}

export function AuthSplitShell({ children }: AuthSplitShellProps) {
  const { theme, setTheme } = useOsTheme();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1320px] flex-col gap-6 px-4 py-5 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold"
            style={{ background: 'linear-gradient(135deg, var(--bt-accent), var(--bt-accent-2))', color: 'var(--bt-bg)' }}
          >
            BT
          </span>
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>
            BioTwin OS
          </span>
        </Link>
        <ThemeSwitcherPill activeTheme={theme} onSelectTheme={setTheme} />
      </header>

      <div className="grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <aside
          data-bt-layer="AuthVisualPanel"
          data-bt-agent="BioAgent"
          className="bt-card hidden flex-col justify-between gap-6 rounded-3xl p-8 lg:col-span-6 lg:flex"
        >
          <div className="space-y-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent-2)' }}>
              Ta Semaine, en Une Lettre
            </span>
            <h2 className="font-serif-editorial text-4xl italic leading-tight" style={{ color: 'var(--bt-text)' }}>
              « Ta VFC nocturne remonte à 71 ms. Fenêtre idéale pour le seuil. »
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--bt-muted)' }}>
              Un seul espace pour fusionner tes capteurs, suivre ta récupération et piloter ton prochain objectif sans bruit.
            </p>
          </div>

          <div className="bt-led-surface rounded-3xl p-4">
            <LedMetricDisplay value="4'12" unit="/km" subtitle="Séance clé · 6 × 1000 m · Seuil" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'VFC rMSSD', val: '71 ms' },
              { label: 'ACWR', val: '1.04' },
              { label: 'Readiness', val: '+8.2' },
            ].map((kpi) => (
              <div key={kpi.label} className="bt-card-strong rounded-2xl p-3 text-center">
                <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--bt-muted)' }}>{kpi.label}</div>
                <div className="font-mono-tech mt-1 text-lg font-extrabold" style={{ color: 'var(--bt-accent-2)' }}>{kpi.val}</div>
              </div>
            ))}
          </div>
        </aside>

        <main className="mx-auto w-full max-w-md lg:col-span-6">{children}</main>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';

const ARCH_METRICS = [
  { value: '8', label: 'modules OS intégrés' },
  { value: '5', label: 'thèmes sémantiques live' },
  { value: '≤120', label: 'lignes max / fichier' },
  { value: '0', label: 'type any autorisé' },
];

export function EngineeringBanner() {
  return (
    <section
      data-bt-layer="EngineeringBanner"
      data-bt-agent="ShellAgent"
      className="bt-card mx-auto w-full max-w-[1400px] rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ color: 'var(--bt-accent)' }}>
            Ingénierie &amp; Portfolio
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl" style={{ color: 'var(--bt-text)' }}>
            Construit pour la performance &amp; l&apos;ingénierie
          </h2>
          <p className="max-w-xl text-sm" style={{ color: 'var(--bt-muted)' }}>
            Monorepo pnpm, Next.js 14 App Router, TypeScript strict, DTOs partagés, moteur FastAPI NumPy/SciPy et suite d&apos;audit architectural automatisée.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ARCH_METRICS.map((m) => (
            <div key={m.label} className="bt-card-strong rounded-2xl px-4 py-3 text-center">
              <div className="font-mono-tech text-2xl font-extrabold" style={{ color: 'var(--bt-accent-2)' }}>
                {m.value}
              </div>
              <div className="text-[10px]" style={{ color: 'var(--bt-muted)' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--bt-border)' }}>
        <span className="font-mono-tech text-[11px]" style={{ color: 'var(--bt-muted)' }}>
          Clique sur le dock « X-Ray » en bas de l&apos;écran pour inspecter les couches #0D99FF.
        </span>
        <Link
          href="/showcase"
          className="font-mono-tech inline-flex min-h-[44px] items-center rounded-full border px-5 text-xs font-semibold transition hover:opacity-85"
          style={{ borderColor: 'var(--bt-accent)', color: 'var(--bt-accent)' }}
        >
          Lire l&apos;étude de cas /showcase →
        </Link>
      </div>
    </section>
  );
}

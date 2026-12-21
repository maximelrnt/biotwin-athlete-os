'use client';

import React from 'react';
import Link from 'next/link';
import { LANDING_MODULES } from '../../domain/landingContent';

export function ModulesShowcaseGrid() {
  return (
    <section
      id="modules"
      data-bt-layer="ModulesShowcase"
      data-bt-agent="ScienceAgent"
      className="mx-auto w-full max-w-[1400px] space-y-6"
    >
      <div className="space-y-2">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: 'var(--bt-accent)' }}>
          8 modules unifiés
        </span>
        <h2 className="font-serif-editorial text-3xl sm:text-5xl" style={{ color: 'var(--bt-text)' }}>
          Tout ton écosystème d&apos;endurance, <span className="italic" style={{ color: 'var(--bt-accent-2)' }}>enfin lisible.</span>
        </h2>
        <p className="max-w-2xl text-sm" style={{ color: 'var(--bt-muted)' }}>
          Clique sur n&apos;importe quel module pour l&apos;ouvrir directement en mode démo avec un profil Triathlon 70.3 pré-chargé.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LANDING_MODULES.map((mod) => (
          <Link
            key={mod.id}
            href={`/app?module=${mod.id}&demo=1`}
            className="bt-card group flex min-h-[168px] flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-0.5"
          >
            <div className="space-y-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-accent)' }}>
                {mod.tag}
              </span>
              <h3 className="text-base font-bold" style={{ color: 'var(--bt-text)' }}>
                {mod.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bt-muted)' }}>
                {mod.benefit}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between pt-2 text-[11px]">
              <span className="font-mono-tech font-semibold" style={{ color: 'var(--bt-accent-2)' }}>
                {mod.metricPreview}
              </span>
              <span className="transition group-hover:translate-x-1" style={{ color: 'var(--bt-muted)' }}>
                Ouvrir →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

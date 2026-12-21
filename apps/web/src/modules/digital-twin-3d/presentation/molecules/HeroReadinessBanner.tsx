'use client';

import React from 'react';
import type { TwinSummaryKpisDto } from '@biotwin/shared-types';

interface HeroReadinessBannerProps {
  summary: TwinSummaryKpisDto;
  onOpenAnalytics: () => void;
}

export function HeroReadinessBanner({ summary, onOpenAnalytics }: HeroReadinessBannerProps) {
  const isFresh = summary.readinessScore >= 0;
  const formattedScore = summary.readinessScore > 0 ? `+${summary.readinessScore}` : `${summary.readinessScore}`;

  return (
    <div
      data-bt-layer="HeroReadinessBanner"
      data-bt-agent="TwinAgent"
      className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
    >
      <div className="space-y-1.5">
        <span
          className="font-mono-tech inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
          style={{ background: 'rgba(148,163,184,0.14)', color: 'var(--bt-accent)' }}
        >
          Jumeau numérique · Banister &amp; VFC
        </span>
        <h2 className="font-serif-editorial text-4xl leading-tight sm:text-5xl" style={{ color: 'var(--bt-text)' }}>
          {isFresh ? 'Ta récupération est alignée.' : 'Charge aiguë détectée.'}{' '}
          <span className="italic" style={{ color: isFresh ? 'var(--bt-accent-2)' : 'var(--bt-warn)' }}>
            Readiness à {formattedScore}.
          </span>
        </h2>
        <p className="max-w-xl text-sm" style={{ color: 'var(--bt-muted)' }}>
          {isFresh
            ? 'Le système nerveux autonome est stable. Déplace le curseur sur le jumeau 3D pour inspecter la dispersion biomécanique.'
            : 'Allège la charge sur les zones chaudes avant la prochaine séance de seuil.'}
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenAnalytics}
        className="bt-card font-mono-tech shrink-0 self-start whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold transition hover:opacity-85 sm:self-end"
        style={{ color: 'var(--bt-accent)' }}
      >
        Ouvrir Analytics Pro →
      </button>
    </div>
  );
}

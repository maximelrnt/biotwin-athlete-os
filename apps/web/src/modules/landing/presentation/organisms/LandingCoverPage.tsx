'use client';

import React from 'react';
import Link from 'next/link';
import { AgentXRayOverlay } from '../../../xray-agents/presentation/organisms/AgentXRayOverlay';
import { LandingTopBar } from '../molecules/LandingTopBar';
import { HeroInteractivePreview } from '../molecules/HeroInteractivePreview';
import { ModulesShowcaseGrid } from '../molecules/ModulesShowcaseGrid';
import { PricingValueSection } from '../molecules/PricingValueSection';
import { EngineeringBanner } from '../molecules/EngineeringBanner';

export function LandingCoverPage() {
  return (
    <div className="min-h-screen space-y-14 px-3 pb-28 pt-3 sm:px-6 md:space-y-20 md:pb-24">
      <LandingTopBar />

      <section
        data-bt-layer="HeroCoverSection"
        data-bt-agent="TwinAgent"
        className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 pt-4 lg:grid-cols-12 lg:gap-10"
      >
        <div className="space-y-6 lg:col-span-6">
          <span
            className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]"
            style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-accent-2)' }}
          >
            BioTwin Athlete OS v3 · Démo interactive live
          </span>

          <h1
            className="font-serif-editorial text-5xl leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ color: 'var(--bt-text)' }}
          >
            Arrête de lire des graphiques.{' '}
            <span className="italic" style={{ color: 'var(--bt-accent)' }}>
              Pilote ton corps.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--bt-muted)' }}>
            Rassemble tes données Strava, Garmin, Oura et Apple Santé dans un jumeau physiologique 3D qui te dit chaque matin quoi faire — et pourquoi.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/app?demo=1"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm font-bold shadow-lg transition hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, var(--bt-accent), var(--bt-accent-2))',
                color: 'var(--bt-bg)',
              }}
            >
              Explorer l&apos;app (Mode Démo) →
            </Link>
            <Link
              href="/login"
              className="bt-card inline-flex min-h-[48px] items-center rounded-full px-6 text-sm font-semibold transition hover:opacity-85"
              style={{ color: 'var(--bt-text)' }}
            >
              Se connecter / Créer un compte
            </Link>
          </div>

          <p className="font-mono-tech text-[11px]" style={{ color: 'var(--bt-muted)' }}>
            1 clic · Sans carte bancaire · Profil Triathlon 70.3 pré-chargé · 5 thèmes en direct
          </p>
        </div>

        <div className="lg:col-span-6">
          <HeroInteractivePreview />
        </div>
      </section>

      <ModulesShowcaseGrid />
      <PricingValueSection />
      <EngineeringBanner />

      <AgentXRayOverlay />
    </div>
  );
}

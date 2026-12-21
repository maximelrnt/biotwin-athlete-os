'use client';

import React from 'react';
import Link from 'next/link';
import { LandingTopBar } from '../../../landing/presentation/molecules/LandingTopBar';
import { AgentXRayOverlay } from '../../../xray-agents/presentation/organisms/AgentXRayOverlay';
import { getSafePortfolioUrl } from '../../domain/siteUrls';
import { PlaylistEpisodeNav } from '../molecules/PlaylistEpisodeNav';
import { ShowcasePlaylistSection } from './ShowcasePlaylistSection';

const DECISIONS = [
  { title: 'Granularité stricte ≤ 120 lignes', detail: 'Chaque module (Python & React) est isolé en domain / application / infrastructure / presentation et audité automatiquement par test_codebase_rules.py.' },
  { title: 'Three.js WebGL & SVG natifs', detail: 'Jumeau 3D humain personnalisable (Three.js lazy-loadé ssr:false) et 8 graphiques Analytics Pro en SVG natif (Heatmap 30×3, PMC, ACWR, Radar, Hypnogramme sommeil).' },
  { title: 'Portfolio-First & Résilience', detail: 'Sans variables DB/OAuth ni backend Python actif, l’app bascule proprement sur des cookies Démo HttpOnly et un moteur de secours déterministe Next.js.' },
  { title: 'Multi-thèmes & Ergonomie Garmin', detail: '5 palettes sémantiques live (--bt-*), codes couleur Garmin (VO2max, FC Z1–Z5), 13 tooltips explicatifs, Coach TRIMP (/100) et Fuel adaptatif.' },
];

export function ShowcaseCaseStudy() {
  const portfolioUrl = getSafePortfolioUrl();

  return (
    <div className="min-h-screen space-y-10 px-3 pb-28 pt-3 sm:px-6 md:pb-24">
      <LandingTopBar />

      <main className="mx-auto w-full max-w-[1280px] space-y-10">
        <section data-bt-layer="ShowcaseHero" data-bt-agent="ShellAgent" className="space-y-4 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-accent-2)' }}>
              Étude de cas · Playlist BioTwin (4 épisodes)
            </span>
            {portfolioUrl && (
              <a href={portfolioUrl} rel="noopener noreferrer" className="font-mono-tech text-xs underline-offset-4 hover:underline" style={{ color: 'var(--bt-accent)' }}>
                ← Retour au Portfolio
              </a>
            )}
          </div>
          <h1 className="font-serif-editorial text-5xl leading-tight sm:text-6xl" style={{ color: 'var(--bt-text)' }}>
            BioTwin Athlete OS <span className="italic" style={{ color: 'var(--bt-accent)' }}>v3</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed" style={{ color: 'var(--bt-muted)' }}>
            Pièce maîtresse de mon portfolio Vercel (Santé, Sport &amp; Dépassement de soi) : parcours BioTwin en 4 chapitres interactifs — de l&apos;OS complet jusqu&apos;à la Lettre hebdomadaire.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/app?demo=1" className="inline-flex min-h-[46px] items-center rounded-full px-6 text-xs font-bold" style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}>
              Ouvrir la Démo Live →
            </Link>
            <a href="/portfolio-manifest.json" className="bt-card font-mono-tech inline-flex min-h-[46px] items-center rounded-full px-5 text-xs font-semibold" style={{ color: 'var(--bt-text)' }}>
              portfolio-manifest.json
            </a>
          </div>
        </section>

        <PlaylistEpisodeNav />
        <ShowcasePlaylistSection />

        <section data-bt-layer="ShowcaseDecisions" data-bt-agent="ScienceAgent" className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {DECISIONS.map((d) => (
            <article key={d.title} className="bt-card space-y-2 rounded-3xl p-6">
              <h3 className="text-base font-bold" style={{ color: 'var(--bt-text)' }}>{d.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bt-muted)' }}>{d.detail}</p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <figure className="bt-card overflow-hidden rounded-3xl p-3">
            <img src="/portfolio/twin-cardio-kinetic.png" alt="Jumeau Numérique 3D anatomique calque Cardio en thème Kinetic" className="w-full rounded-2xl object-cover" />
            <figcaption className="px-2 pt-3 text-xs" style={{ color: 'var(--bt-muted)' }}>Jumeau 3D — Calque Cardio (thème Kinetic)</figcaption>
          </figure>
          <figure className="bt-card overflow-hidden rounded-3xl p-3">
            <img src="/portfolio/sleep-hypnogram.png" alt="Détail sommeil 7 nuits et hypnogramme SVG ultradien" className="w-full rounded-2xl object-cover" />
            <figcaption className="px-2 pt-3 text-xs" style={{ color: 'var(--bt-muted)' }}>Sommeil 7 nuits &amp; hypnogramme ultradien (SVG)</figcaption>
          </figure>
          <figure className="bt-card overflow-hidden rounded-3xl p-3">
            <img src="/portfolio/xray-home.png" alt="Cockpit BioTwin avec mode Ignitron X-Ray #0D99FF" className="w-full rounded-2xl object-cover" />
            <figcaption className="px-2 pt-3 text-xs" style={{ color: 'var(--bt-muted)' }}>Inspection Ignitron X-Ray Multi-Agents (#0D99FF)</figcaption>
          </figure>
        </section>
      </main>

      <AgentXRayOverlay />
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { VALUE_TIERS } from '../../domain/landingContent';

export function PricingValueSection() {
  return (
    <section
      id="pro"
      data-bt-layer="PricingValueSection"
      data-bt-agent="CoachAgent"
      className="mx-auto w-full max-w-[1400px] space-y-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: 'var(--bt-accent-2)' }}>
            Transparence · Zéro dark pattern
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl" style={{ color: 'var(--bt-text)' }}>
            Pourquoi les athlètes passent à Pro
          </h2>
          <p className="max-w-xl text-sm" style={{ color: 'var(--bt-muted)' }}>
            Tes données brutes restent accessibles gratuitement. L&apos;offre Pro (concept démo portfolio, sans facturation réelle) débloque l&apos;historique long terme et la personnalisation avancée.
          </p>
        </div>
        <div className="bt-card rounded-2xl px-4 py-3 text-right">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--bt-muted)' }}>
            Concept Athlete Pro
          </div>
          <div className="font-mono-tech text-2xl font-extrabold" style={{ color: 'var(--bt-text)' }}>
            9 € <span className="text-xs font-medium" style={{ color: 'var(--bt-muted)' }}>/ mois · 79 € / an</span>
          </div>
        </div>
      </div>

      <div className="bt-card overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b font-mono-tech text-[10px] uppercase tracking-wider" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-muted)' }}>
                <th className="px-5 py-3.5">Capacité</th>
                <th className="px-5 py-3.5">Free · 0 €</th>
                <th className="px-5 py-3.5" style={{ color: 'var(--bt-accent-2)' }}>Athlete Pro (Concept)</th>
              </tr>
            </thead>
            <tbody>
              {VALUE_TIERS.map((row) => (
                <tr key={row.feature} className="border-b last:border-b-0" style={{ borderColor: 'var(--bt-border)' }}>
                  <td className="px-5 py-3.5 font-medium" style={{ color: 'var(--bt-text)' }}>{row.feature}</td>
                  <td className="font-mono-tech px-5 py-3.5" style={{ color: 'var(--bt-muted)' }}>{row.free}</td>
                  <td className="font-mono-tech px-5 py-3.5 font-semibold" style={{ color: 'var(--bt-accent-2)' }}>{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/app?demo=1"
          className="inline-flex min-h-[44px] items-center rounded-full px-6 text-xs font-bold transition hover:opacity-90"
          style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}
        >
          Explorer gratuitement en Mode Démo →
        </Link>
        <Link
          href="/signup"
          className="bt-card inline-flex min-h-[44px] items-center rounded-full px-6 text-xs font-semibold transition hover:opacity-85"
          style={{ color: 'var(--bt-text)' }}
        >
          Tester le parcours d&apos;inscription
        </Link>
      </div>
    </section>
  );
}

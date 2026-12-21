'use client';

import React from 'react';
import Link from 'next/link';
import { buildDemoLifestyle } from '../../../demo-fallback/domain/demoOsExtraData';
import { HeroInteractivePreview } from '../../../landing/presentation/molecules/HeroInteractivePreview';
import { useOsTheme } from '../../../os-shell/application/hooks/useOsTheme';
import { ThemeSwitcherPill } from '../../../os-shell/presentation/atoms/ThemeSwitcherPill';
import { BIOTWIN_PLAYLIST } from '../../domain/biotwinPlaylist';

const AUDIT_METRICS = [
  { label: 'Agents X-Ray', value: '8' },
  { label: 'Plafond fichier', value: '≤ 120 l.' },
  { label: 'Types any', value: '0' },
  { label: 'Tests pytest', value: '34/34' },
];

export function ShowcasePlaylistSection() {
  const { theme, setTheme } = useOsTheme();
  const letter = buildDemoLifestyle().weeklyLetter;
  const triggerXray = () => window.dispatchEvent(new CustomEvent('biotwin:toggle-xray'));

  return (
    <div className="space-y-8">
      <section id="os" data-bt-layer="PlaylistEp01OS" data-bt-agent="ShellAgent" className="bt-card scroll-mt-36 space-y-4 rounded-3xl p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>Épisode 01 / 04 · OS Complet</span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl" style={{ color: 'var(--bt-text)' }}>{BIOTWIN_PLAYLIST[0].title}</h2>
            <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--bt-muted)' }}>{BIOTWIN_PLAYLIST[0].summary}</p>
          </div>
          <ThemeSwitcherPill activeTheme={theme} onSelectTheme={setTheme} />
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link href="/app?demo=1" className="inline-flex min-h-[44px] items-center rounded-full px-6 text-xs font-bold" style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}>
            {BIOTWIN_PLAYLIST[0].ctaLabel}
          </Link>
          <span className="font-mono-tech text-[11px]" style={{ color: 'var(--bt-accent-2)' }}>
            8 modules · 0 login bloquant · 0 serveur Python requis
          </span>
        </div>
      </section>

      <section id="twin3d" data-bt-layer="PlaylistEp02Twin3D" data-bt-agent="TwinAgent" className="grid scroll-mt-36 grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="bt-card flex flex-col justify-between gap-4 rounded-3xl p-6 lg:col-span-5">
          <div className="space-y-2">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>Épisode 02 / 04 · WebGL &amp; Science</span>
            <h2 className="font-serif-editorial text-3xl" style={{ color: 'var(--bt-text)' }}>{BIOTWIN_PLAYLIST[1].title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--bt-muted)' }}>{BIOTWIN_PLAYLIST[1].summary}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[{ k: '49 bpm', v: 'FC repos Garmin' }, { k: '1.04', v: 'ACWR zone sûre' }, { k: '+8.4', v: 'Readiness TSB' }, { k: '30×3', v: 'Heatmap 90j' }].map((m) => (
              <div key={m.v} className="bt-card-strong rounded-2xl p-3 text-center">
                <div className="font-mono-tech text-lg font-extrabold" style={{ color: 'var(--bt-accent-2)' }}>{m.k}</div>
                <div className="text-[10px]" style={{ color: 'var(--bt-muted)' }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7"><HeroInteractivePreview /></div>
      </section>

      <section id="xray" data-bt-layer="PlaylistEp03XRay" data-bt-agent="ScienceAgent" className="bt-card scroll-mt-36 space-y-5 rounded-3xl p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--bt-xray)' }}>Épisode 03 / 04 · Audit Architecture</span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl" style={{ color: 'var(--bt-text)' }}>{BIOTWIN_PLAYLIST[2].title}</h2>
            <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--bt-muted)' }}>{BIOTWIN_PLAYLIST[2].summary}</p>
          </div>
          <button
            type="button"
            onClick={triggerXray}
            className="font-mono-tech inline-flex min-h-[44px] items-center rounded-full border px-5 text-xs font-bold transition hover:opacity-90"
            style={{ borderColor: 'var(--bt-xray)', color: 'var(--bt-xray)', background: 'var(--bt-surface-strong)' }}
          >
            ◎ {BIOTWIN_PLAYLIST[2].ctaLabel}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {AUDIT_METRICS.map((m) => (
            <div key={m.label} className="bt-card-strong rounded-2xl p-3 text-center">
              <div className="font-mono-tech text-lg font-extrabold" style={{ color: 'var(--bt-xray)' }}>{m.value}</div>
              <div className="text-[10px]" style={{ color: 'var(--bt-muted)' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="letter" data-bt-layer="PlaylistEp04Letter" data-bt-agent="EditorialAgent" className="bt-card scroll-mt-36 space-y-4 rounded-3xl p-6 sm:p-8">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>
          Épisode 04 / 04 · Narration Humaine
        </span>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl" style={{ color: 'var(--bt-text)' }}>
          {letter.title}
        </h2>
        <div className="bt-card-strong space-y-3 rounded-2xl p-5 sm:p-6">
          <p className="font-serif-editorial text-xl italic" style={{ color: 'var(--bt-text)' }}>{letter.salutation}</p>
          {letter.paragraphs.map((p) => (
            <p key={p} className="text-sm leading-relaxed" style={{ color: 'var(--bt-muted)' }}>{p}</p>
          ))}
          <p className="font-mono-tech pt-2 text-[11px]" style={{ color: 'var(--bt-accent-2)' }}>{letter.signature}</p>
        </div>
      </section>
    </div>
  );
}

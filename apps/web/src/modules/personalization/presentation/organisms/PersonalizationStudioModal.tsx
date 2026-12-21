'use client';

import React, { useEffect, useState } from 'react';
import { usePersonalization } from '../../application/PersonalizationContext';
import { AvatarCustomizerTab } from '../molecules/AvatarCustomizerTab';
import { BackdropCustomizerTab } from '../molecules/BackdropCustomizerTab';

export function PersonalizationStudioModal() {
  const { prefs, storageError, isStudioOpen, closeStudio, updatePrefs, resetPrefs } = usePersonalization();
  const [tab, setTab] = useState<'BACKDROP' | 'AVATAR'>('BACKDROP');

  useEffect(() => {
    if (!isStudioOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeStudio(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isStudioOpen, closeStudio]);

  if (!isStudioOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Studio de personnalisation BioTwin"
      data-bt-layer="PersonalizationStudio"
      data-bt-agent="ThemeAgent"
      className="fixed inset-0 z-[70] flex items-end justify-center p-0 backdrop-blur-sm sm:items-center sm:p-4"
      style={{ background: 'rgba(2,6,23,0.6)' }}
      onClick={closeStudio}
    >
      <div
        className="bt-card-strong flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border shadow-2xl sm:rounded-3xl"
        style={{ borderColor: 'var(--bt-accent)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b px-5 py-3.5" style={{ borderColor: 'var(--bt-border)' }}>
          <div>
            <h2 className="text-sm font-bold" style={{ color: 'var(--bt-text)' }}>✦ Studio de Personnalisation</h2>
            <p className="text-[11px]" style={{ color: 'var(--bt-muted)' }}>Fond d&apos;écran, photo perso &amp; avatar 3D sauvegardés localement.</p>
          </div>
          <button
            type="button"
            onClick={closeStudio}
            aria-label="Fermer le studio"
            className="flex h-9 w-9 items-center justify-center rounded-xl border text-base font-bold"
            style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-text)' }}
          >
            ×
          </button>
        </header>

        <div className="flex gap-2 border-b px-5 py-2.5" style={{ borderColor: 'var(--bt-border)' }}>
          {([
            { id: 'BACKDROP', label: 'Fond & Objectif' },
            { id: 'AVATAR', label: 'Avatar 3D' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className="min-h-[36px] rounded-full px-4 text-xs font-semibold transition"
              style={{
                background: tab === item.id ? 'var(--bt-accent)' : 'var(--bt-surface)',
                color: tab === item.id ? 'var(--bt-bg)' : 'var(--bt-muted)',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {storageError && (
            <div className="mb-3 rounded-xl border p-2.5 text-xs" style={{ borderColor: 'var(--bt-danger)', color: 'var(--bt-danger)' }}>
              {storageError}
            </div>
          )}
          {tab === 'BACKDROP' ? (
            <BackdropCustomizerTab prefs={prefs} onUpdate={updatePrefs} />
          ) : (
            <AvatarCustomizerTab prefs={prefs} onUpdate={updatePrefs} />
          )}
        </div>

        <footer className="flex items-center justify-between border-t px-5 py-3" style={{ borderColor: 'var(--bt-border)' }}>
          <button
            type="button"
            onClick={resetPrefs}
            className="text-xs font-medium underline-offset-4 hover:underline"
            style={{ color: 'var(--bt-muted)' }}
          >
            Réinitialiser
          </button>
          <button
            type="button"
            onClick={closeStudio}
            className="min-h-[38px] rounded-full px-5 text-xs font-bold"
            style={{ background: 'var(--bt-accent-2)', color: 'var(--bt-bg)' }}
          >
            Terminer
          </button>
        </footer>
      </div>
    </div>
  );
}

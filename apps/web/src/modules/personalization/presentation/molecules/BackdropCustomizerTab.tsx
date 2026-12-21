'use client';

import React, { useRef, useState } from 'react';
import type { BioTwinPersonalizationDto } from '@biotwin/shared-types';
import { compressImageFileToDataUrl } from '../../domain/compressImageFile';
import { GOAL_BACKDROP_PRESETS } from '../../domain/personalizationPresets';

interface BackdropCustomizerTabProps {
  prefs: BioTwinPersonalizationDto;
  onUpdate: (patch: Partial<BioTwinPersonalizationDto>) => void;
}

export function BackdropCustomizerTab({ prefs, onUpdate }: BackdropCustomizerTabProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setUploadError(null);
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      onUpdate({ goalBackdrop: 'CUSTOM', customBackdropDataUrl: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Erreur import image.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-muted)' }}>
          Ambiance selon ton objectif
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {GOAL_BACKDROP_PRESETS.map((preset) => {
            const active = prefs.goalBackdrop === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onUpdate({ goalBackdrop: preset.id })}
                className="flex flex-col gap-1 rounded-2xl border p-2 text-left transition hover:opacity-95"
                style={{
                  borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)',
                  background: active ? 'var(--bt-surface-strong)' : 'var(--bt-surface)',
                }}
              >
                <span
                  className="block h-10 w-full rounded-xl border"
                  style={{
                    borderColor: 'var(--bt-border)',
                    background: preset.backgroundCss === 'none' ? 'var(--bt-bg)' : preset.backgroundCss,
                  }}
                />
                <span className="text-xs font-semibold" style={{ color: 'var(--bt-text)' }}>{preset.label}</span>
                <span className="truncate text-[10px]" style={{ color: 'var(--bt-muted)' }}>{preset.tagline}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 rounded-2xl border p-3" style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold" style={{ color: 'var(--bt-text)' }}>Photo personnelle (fond d&apos;écran)</p>
            <p className="text-[10px]" style={{ color: 'var(--bt-muted)' }}>Stockée localement dans ton navigateur (compressée JPG).</p>
          </div>
          <div className="flex items-center gap-1.5">
            <input ref={fileRef} type="file" accept="image/*" onChange={(e) => void handleFileChange(e)} className="hidden" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="min-h-[36px] rounded-xl px-3 text-[11px] font-semibold"
              style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}
            >
              {busy ? 'Import…' : 'Choisir une photo'}
            </button>
            {prefs.customBackdropDataUrl && (
              <button
                type="button"
                onClick={() => onUpdate({ customBackdropDataUrl: null, goalBackdrop: 'NONE' })}
                className="min-h-[36px] rounded-xl border px-2.5 text-[11px] font-semibold"
                style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-danger)' }}
              >
                Retirer
              </button>
            )}
          </div>
        </div>
        {uploadError && <p className="text-[11px]" style={{ color: 'var(--bt-danger)' }}>{uploadError}</p>}
        {prefs.customBackdropDataUrl && (
          <img src={prefs.customBackdropDataUrl} alt="Aperçu fond personnel" className="h-24 w-full rounded-xl object-cover" />
        )}
      </div>

      <label className="block space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: 'var(--bt-text)' }}>Opacité &amp; lisibilité du fond</span>
          <span className="font-mono-tech font-semibold" style={{ color: 'var(--bt-accent-2)' }}>
            {Math.round(prefs.backdropOpacity * 100)} %
          </span>
        </div>
        <input
          type="range" min={0.1} max={0.55} step={0.05}
          value={prefs.backdropOpacity}
          onChange={(e) => onUpdate({ backdropOpacity: Number(e.target.value) })}
          className="w-full accent-[var(--bt-accent)]"
        />
      </label>
    </div>
  );
}

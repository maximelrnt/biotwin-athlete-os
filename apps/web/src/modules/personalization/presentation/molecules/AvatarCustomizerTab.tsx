'use client';

import React from 'react';
import type { BioTwinPersonalizationDto } from '@biotwin/shared-types';
import { AVATAR_PALETTES } from '../../domain/personalizationPresets';
import {
  BODY_TYPE_OPTIONS, HAIR_COLOR_OPTIONS, HAIR_STYLE_OPTIONS,
  OUTFIT_COLOR_OPTIONS, OUTFIT_OPTIONS, POSE_OPTIONS, SKIN_TONE_OPTIONS,
} from '../../domain/rpgAvatarPresets';
import { AvatarSwatchRow } from '../atoms/AvatarSwatchRow';

interface AvatarCustomizerTabProps {
  prefs: BioTwinPersonalizationDto;
  onUpdate: (patch: Partial<BioTwinPersonalizationDto>) => void;
}

function PillRow<T extends string>({ label, items, activeId, onSelect }: {
  label: string; items: readonly { id: T; label: string }[]; activeId: T; onSelect: (id: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => {
          const active = it.id === activeId;
          return (
            <button key={it.id} type="button" onClick={() => onSelect(it.id)} aria-pressed={active}
              className="min-h-[34px] rounded-full border px-3 text-[11px] font-semibold transition"
              style={{
                borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)',
                background: active ? 'var(--bt-accent)' : 'var(--bt-surface)',
                color: active ? 'var(--bt-bg)' : 'var(--bt-text)',
              }}>
              {it.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AvatarCustomizerTab({ prefs, onUpdate }: AvatarCustomizerTabProps) {
  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <PillRow label="Silhouette" items={BODY_TYPE_OPTIONS} activeId={prefs.avatarBodyType} onSelect={(v) => onUpdate({ avatarBodyType: v })} />
        <PillRow label="Posture" items={POSE_OPTIONS} activeId={prefs.avatarPose} onSelect={(v) => onUpdate({ avatarPose: v })} />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block space-y-1 rounded-2xl border px-3 py-2" style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface)' }}>
          <div className="flex justify-between text-[11px]">
            <span style={{ color: 'var(--bt-text)' }}>Taille</span>
            <span className="font-mono-tech font-semibold" style={{ color: 'var(--bt-accent-2)' }}>{prefs.avatarHeightCm} cm</span>
          </div>
          <input type="range" min={155} max={205} step={1} value={prefs.avatarHeightCm} onChange={(e) => onUpdate({ avatarHeightCm: Number(e.target.value) })} className="w-full accent-[var(--bt-accent)]" />
        </label>
        <label className="block space-y-1 rounded-2xl border px-3 py-2" style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface)' }}>
          <div className="flex justify-between text-[11px]">
            <span style={{ color: 'var(--bt-text)' }}>Masse musculaire</span>
            <span className="font-mono-tech font-semibold" style={{ color: 'var(--bt-accent-2)' }}>{Math.round(prefs.avatarMuscleMass * 100)} %</span>
          </div>
          <input type="range" min={0.75} max={1.35} step={0.02} value={prefs.avatarMuscleMass} onChange={(e) => onUpdate({ avatarMuscleMass: Number(e.target.value) })} className="w-full accent-[var(--bt-accent)]" />
        </label>
      </div>
      <AvatarSwatchRow label="Teint de peau" options={SKIN_TONE_OPTIONS} activeId={prefs.avatarSkinTone} onSelect={(v) => onUpdate({ avatarSkinTone: v })} />
      <PillRow label="Coiffure" items={HAIR_STYLE_OPTIONS} activeId={prefs.avatarHairStyle} onSelect={(v) => onUpdate({ avatarHairStyle: v })} />
      {prefs.avatarHairStyle !== 'BALD' && (
        <AvatarSwatchRow label="Couleur des cheveux" options={HAIR_COLOR_OPTIONS} activeId={prefs.avatarHairColor} onSelect={(v) => onUpdate({ avatarHairColor: v })} />
      )}
      <PillRow label="Tenue de sport" items={OUTFIT_OPTIONS} activeId={prefs.avatarOutfit} onSelect={(v) => onUpdate({ avatarOutfit: v })} />
      <AvatarSwatchRow label="Couleur tenue" options={OUTFIT_COLOR_OPTIONS} activeId={prefs.avatarOutfitColor} onSelect={(v) => onUpdate({ avatarOutfitColor: v })} />
      <AvatarSwatchRow label="Énergie BioTwin (halo & organes)" options={AVATAR_PALETTES.map((p) => ({ id: p.id, label: p.label, hex: p.dotCss }))} activeId={prefs.avatarPalette} onSelect={(v) => onUpdate({ avatarPalette: v })} />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <label className="flex min-h-[42px] cursor-pointer items-center justify-between rounded-2xl border px-3 text-xs" style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface)', color: 'var(--bt-text)' }}>
          <span>Rotation auto</span>
          <input type="checkbox" checked={prefs.autoRotate} onChange={(e) => onUpdate({ autoRotate: e.target.checked })} className="h-4 w-4 accent-[var(--bt-accent)]" />
        </label>
        <input type="text" maxLength={32} value={prefs.athleteTag} onChange={(e) => onUpdate({ athleteTag: e.target.value })} placeholder="Badge · Ex. Maxime 70.3"
          className="min-h-[42px] w-full rounded-2xl border px-3 text-xs outline-none"
          style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface-strong)', color: 'var(--bt-text)' }} />
      </div>
    </div>
  );
}

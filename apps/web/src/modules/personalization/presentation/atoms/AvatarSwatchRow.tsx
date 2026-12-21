'use client';

import React from 'react';
import type { SwatchOption } from '../../domain/rpgAvatarPresets';

interface AvatarSwatchRowProps<T extends string> {
  label: string;
  options: readonly SwatchOption<T>[];
  activeId: T;
  onSelect: (id: T) => void;
}

export function AvatarSwatchRow<T extends string>({
  label,
  options,
  activeId,
  onSelect,
}: AvatarSwatchRowProps<T>) {
  return (
    <div className="space-y-1.5">
      <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const active = opt.id === activeId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              title={opt.label}
              aria-pressed={active}
              className="flex min-h-[34px] items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition"
              style={{
                borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)',
                background: active ? 'var(--bt-surface-strong)' : 'var(--bt-surface)',
                color: 'var(--bt-text)',
              }}
            >
              <span className="h-3.5 w-3.5 rounded-full border border-white/30" style={{ backgroundColor: opt.hex }} />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

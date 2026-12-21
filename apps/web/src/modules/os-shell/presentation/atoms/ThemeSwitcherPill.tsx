'use client';

import React from 'react';
import { BIOTWIN_THEMES, type BioTwinThemeId } from '@biotwin/shared-types';

interface ThemeSwitcherPillProps {
  activeTheme: BioTwinThemeId;
  onSelectTheme: (id: BioTwinThemeId) => void;
}

export function ThemeSwitcherPill({ activeTheme, onSelectTheme }: ThemeSwitcherPillProps) {
  return (
    <div
      role="group"
      aria-label="Sélecteur de thème"
      data-bt-layer="ThemeSwitcher"
      data-bt-agent="ThemeAgent"
      className="bt-card inline-flex items-center gap-1 rounded-full p-1"
    >
      {BIOTWIN_THEMES.map((item) => {
        const isActive = item.id === activeTheme;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTheme(item.id)}
            title={`Thème ${item.label}`}
            className="flex min-h-[34px] min-w-[34px] items-center justify-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all sm:min-h-[28px] sm:min-w-0"
            style={{
              background: isActive ? 'var(--bt-accent)' : 'transparent',
              color: isActive ? (item.isLight ? '#0f172a' : '#020617') : 'var(--bt-muted)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full border border-white/40"
              style={{ backgroundColor: item.swatchHex }}
            />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

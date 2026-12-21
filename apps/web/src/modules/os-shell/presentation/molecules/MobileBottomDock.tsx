'use client';

import React from 'react';
import { OS_NAV_ITEMS, type OsModuleId } from '@biotwin/shared-types';
import { NavRailIcon } from '../atoms/NavRailIcon';

interface MobileBottomDockProps {
  activeModule: OsModuleId;
  onSelectModule: (id: OsModuleId) => void;
  onOpenQuickNav: () => void;
  unresolvedConflicts: number;
}

const MOBILE_PRIMARY_IDS: readonly OsModuleId[] = ['HOME', 'HEALTH', 'ANALYTICS', 'WORKOUTS'];

export function MobileBottomDock({
  activeModule,
  onSelectModule,
  onOpenQuickNav,
  unresolvedConflicts,
}: MobileBottomDockProps) {
  const primaryItems = OS_NAV_ITEMS.filter((item) => MOBILE_PRIMARY_IDS.includes(item.id));
  const menuActive = !MOBILE_PRIMARY_IDS.includes(activeModule);

  return (
    <nav
      aria-label="Navigation mobile BioTwin OS"
      className="bt-card-strong fixed bottom-2.5 left-3 right-3 z-40 grid grid-cols-5 items-center gap-1 rounded-2xl px-1.5 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:hidden"
    >
      {primaryItems.map((item) => {
        const isActive = item.id === activeModule;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectModule(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className="flex min-h-[46px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-medium transition-colors"
            style={{
              background: isActive ? 'var(--bt-surface)' : 'transparent',
              color: isActive ? 'var(--bt-accent)' : 'var(--bt-muted)',
            }}
          >
            <NavRailIcon id={item.id} active={isActive} />
            <span className="truncate">{item.shortLabel}</span>
          </button>
        );
      })}
      <button
        type="button"
        onClick={onOpenQuickNav}
        className="font-mono-tech relative flex min-h-[46px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl border px-1 text-[10px] font-bold"
        style={{
          borderColor: menuActive ? 'var(--bt-accent)' : 'var(--bt-border)',
          color: menuActive ? 'var(--bt-accent)' : 'var(--bt-text)',
          background: 'var(--bt-surface)',
        }}
        aria-label="Ouvrir tous les modules et fenêtres"
      >
        <span className="text-sm leading-none">⊞</span>
        <span>Menu</span>
        {unresolvedConflicts > 0 && (
          <span
            className="font-mono-tech absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[8px] font-bold"
            style={{ background: 'var(--bt-warn)', color: 'var(--bt-bg)' }}
          >
            {unresolvedConflicts}
          </span>
        )}
      </button>
    </nav>
  );
}

'use client';

import React from 'react';
import { OS_NAV_ITEMS, type OsModuleId } from '@biotwin/shared-types';
import { NavRailIcon } from '../atoms/NavRailIcon';

interface OsWorkspaceTabsProps {
  openTabs: OsModuleId[];
  activeModule: OsModuleId;
  openWindows: OsModuleId[];
  unresolvedConflicts: number;
  onSelectTab: (id: OsModuleId) => void;
  onCloseTab: (id: OsModuleId) => void;
  onOpenWindow: (id: OsModuleId) => void;
  onOpenQuickNav: () => void;
}

export function OsWorkspaceTabs({
  openTabs,
  activeModule,
  openWindows,
  unresolvedConflicts,
  onSelectTab,
  onCloseTab,
  onOpenWindow,
  onOpenQuickNav,
}: OsWorkspaceTabsProps) {
  return (
    <div
      data-bt-layer="OsWorkspaceTabs"
      data-bt-agent="ShellAgent"
      role="tablist"
      aria-label="Onglets ouverts"
      className="bt-card flex items-center justify-between gap-2 rounded-2xl px-2 py-1.5"
    >
      <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {openTabs.map((id) => {
          const meta = OS_NAV_ITEMS.find((item) => item.id === id);
          if (!meta) return null;
          const isActive = id === activeModule;
          const isPopped = openWindows.includes(id);
          const badge = id === 'CONNECTIONS_FUSION' ? unresolvedConflicts : 0;

          return (
            <div
              key={id}
              className="flex shrink-0 items-center gap-1 rounded-xl border px-2 py-1 transition"
              style={{
                background: isActive ? 'var(--bt-surface-strong)' : 'transparent',
                borderColor: isActive ? 'var(--bt-accent)' : 'var(--bt-border)',
                color: isActive ? 'var(--bt-text)' : 'var(--bt-muted)',
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(id)}
                className="flex min-h-[30px] items-center gap-1.5 text-xs font-medium"
                title={meta.hint}
              >
                <NavRailIcon id={id} active={isActive} />
                <span className="whitespace-nowrap">{meta.label}</span>
                {badge > 0 && (
                  <span
                    className="font-mono-tech rounded-full px-1.5 text-[9px] font-bold"
                    style={{ background: 'var(--bt-warn)', color: 'var(--bt-bg)' }}
                  >
                    {badge}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => onOpenWindow(id)}
                title={isPopped ? 'Afficher la fenêtre flottante' : 'Ouvrir en fenêtre flottante'}
                aria-label={`Ouvrir ${meta.label} en fenêtre`}
                className="rounded-md px-1 py-0.5 text-[10px] opacity-70 transition hover:opacity-100"
                style={{ color: isPopped ? 'var(--bt-accent-2)' : 'var(--bt-muted)' }}
              >
                ⧉
              </button>
              {openTabs.length > 1 && (
                <button
                  type="button"
                  onClick={() => onCloseTab(id)}
                  title={`Fermer l'onglet ${meta.label}`}
                  aria-label={`Fermer ${meta.label}`}
                  className="rounded-md px-1 py-0.5 text-xs opacity-65 transition hover:opacity-100"
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onOpenQuickNav}
        className="bt-card-strong font-mono-tech flex shrink-0 min-h-[36px] items-center gap-1.5 rounded-xl px-3 text-[11px] font-semibold transition hover:opacity-90"
        style={{ color: 'var(--bt-accent)' }}
        title="Ouvrir un onglet ou une fenêtre (Ctrl+K)"
      >
        <span>+ Fenêtre</span>
        <span className="hidden rounded border px-1 py-0.5 text-[9px] opacity-80 sm:inline" style={{ borderColor: 'var(--bt-border)' }}>
          Ctrl+K
        </span>
      </button>
    </div>
  );
}

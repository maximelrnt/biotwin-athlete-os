'use client';

import React, { useState } from 'react';
import { OS_NAV_ITEMS, type OsModuleId } from '@biotwin/shared-types';
import { NavRailIcon } from '../atoms/NavRailIcon';

interface FrostedNavRailProps {
  activeModule: OsModuleId;
  onSelectModule: (id: OsModuleId) => void;
  onOpenWindow: (id: OsModuleId) => void;
  unresolvedConflicts: number;
  readinessScore: number;
}

export function FrostedNavRail({ activeModule, onSelectModule, onOpenWindow, unresolvedConflicts, readinessScore }: FrostedNavRailProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label="Navigation BioTwin OS" data-bt-layer="FrostedNavRail" data-bt-agent="ShellAgent"
      className={`bt-card sticky top-4 hidden h-[calc(100vh-2rem)] shrink-0 flex-col justify-between rounded-3xl py-3 transition-all md:flex ${expanded ? 'w-[244px] px-3' : 'w-[82px] items-center px-1.5'}`}
    >
      <div className={`flex ${expanded ? 'items-center justify-between' : 'flex-col items-center gap-2'}`}>
        <div className="flex items-center gap-2.5">
          <button type="button" onClick={() => onSelectModule('HOME')} title="BioTwin Athlete OS v3"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold tracking-wider transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(135deg, var(--bt-accent), var(--bt-accent-2))', color: 'var(--bt-bg)' }}>
            BT
          </button>
          {expanded && (
            <div className="min-w-0">
              <div className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--bt-accent)' }}>BioTwin OS</div>
              <div className="font-mono-tech text-[10px]" style={{ color: 'var(--bt-accent-2)' }}>Readiness {Math.round(readinessScore)}</div>
            </div>
          )}
        </div>
        {!expanded && (
          <div className="font-mono-tech rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: 'var(--bt-surface-strong)', color: 'var(--bt-accent-2)' }} title="Score Readiness actuel">
            {Math.round(readinessScore)}
          </div>
        )}
      </div>

      <nav className={`flex flex-1 flex-col justify-center gap-1 overflow-x-hidden overflow-y-auto ${expanded ? 'w-full py-2' : 'items-center py-2'}`}>
        {OS_NAV_ITEMS.map((item) => {
          const isActive = item.id === activeModule;
          const badgeCount = item.id === 'CONNECTIONS_FUSION' ? unresolvedConflicts : 0;
          return (
            <div key={item.id} className={`flex min-w-0 items-center gap-1 ${expanded ? 'w-full' : ''}`}>
              <button type="button" onClick={() => onSelectModule(item.id)} title={`${item.label} — ${item.hint}`} aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-w-0 transition-all ${expanded ? 'min-h-[42px] flex-1 items-center gap-2.5 rounded-2xl px-2.5 py-1.5 text-left' : 'min-h-[46px] w-[62px] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1'}`}
                style={{ background: isActive ? 'var(--bt-surface-strong)' : 'transparent', border: isActive ? '1px solid var(--bt-border)' : '1px solid transparent', color: isActive ? 'var(--bt-accent)' : 'var(--bt-muted)' }}>
                <span className="shrink-0"><NavRailIcon id={item.id} active={isActive} /></span>
                {expanded ? (
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold" style={{ color: isActive ? 'var(--bt-text)' : 'var(--bt-muted)' }}>{item.label}</span>
                    <span className="block truncate text-[10px] opacity-75">{item.hint}</span>
                  </span>
                ) : (
                  <span className="truncate text-[9px] font-semibold">{item.shortLabel}</span>
                )}
                {badgeCount > 0 && (
                  <span className="font-mono-tech absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold" style={{ background: 'var(--bt-warn)', color: 'var(--bt-bg)' }}>
                    {badgeCount}
                  </span>
                )}
              </button>
              {expanded && (
                <button type="button" onClick={() => onOpenWindow(item.id)} title={`Ouvrir ${item.label} en fenêtre flottante`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-[11px] opacity-70 transition hover:opacity-100"
                  style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-accent-2)' }}>
                  ⧉
                </button>
              )}
            </div>
          );
        })}
      </nav>

      <button type="button" onClick={() => setExpanded((e) => !e)} title={expanded ? 'Réduire le menu' : 'Déplier les libellés'}
        className="font-mono-tech flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border px-2 text-[10px] font-semibold transition hover:opacity-90"
        style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-muted)', background: 'var(--bt-surface-strong)' }}>
        <span>{expanded ? '« Réduire' : '» Menu'}</span>
      </button>
    </aside>
  );
}

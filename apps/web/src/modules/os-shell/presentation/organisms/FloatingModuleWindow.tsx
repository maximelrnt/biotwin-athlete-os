'use client';

import React, { useState } from 'react';
import { OS_NAV_ITEMS, type OsModuleId } from '@biotwin/shared-types';
import { NavRailIcon } from '../atoms/NavRailIcon';

interface FloatingModuleWindowProps {
  moduleId: OsModuleId;
  offsetIndex: number;
  onClose: () => void;
  onPromoteToTab: () => void;
  children: React.ReactNode;
}

export function FloatingModuleWindow({
  moduleId,
  offsetIndex,
  onClose,
  onPromoteToTab,
  children,
}: FloatingModuleWindowProps) {
  const [maximized, setMaximized] = useState(false);
  const meta = OS_NAV_ITEMS.find((item) => item.id === moduleId);
  const desktopOffset = offsetIndex * 24;

  return (
    <section
      role="dialog"
      aria-label={`Fenêtre ${meta?.label ?? moduleId}`}
      data-bt-layer="FloatingModuleWindow"
      data-bt-agent="ShellAgent"
      className={`bt-card-strong fixed z-50 flex flex-col overflow-hidden rounded-3xl border shadow-2xl transition-all ${
        maximized
          ? 'inset-x-3 bottom-20 top-3 md:inset-x-6 md:bottom-16 md:top-6'
          : 'inset-x-3 bottom-20 top-16 md:inset-x-auto md:bottom-16 md:right-6 md:top-20 md:w-[min(780px,78vw)]'
      }`}
      style={{
        borderColor: 'var(--bt-accent)',
        transform: maximized ? undefined : `translate(-${desktopOffset}px, ${desktopOffset}px)`,
      }}
    >
      <header
        className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-2.5"
        style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface)' }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl" style={{ color: 'var(--bt-accent)', background: 'var(--bt-surface-strong)' }}>
            <NavRailIcon id={moduleId} active />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-xs font-semibold sm:text-sm" style={{ color: 'var(--bt-text)' }}>
              {meta?.label ?? moduleId} · Fenêtre flottante
            </h2>
            <p className="truncate text-[10px]" style={{ color: 'var(--bt-muted)' }}>
              {meta?.hint ?? 'Vue superposée'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onPromoteToTab}
            className="font-mono-tech min-h-[32px] rounded-lg border px-2 text-[10px] font-semibold transition hover:opacity-85"
            style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-accent-2)' }}
            title="Basculer en onglet principal"
          >
            Onglet ↗
          </button>
          <button
            type="button"
            onClick={() => setMaximized((m) => !m)}
            className="min-h-[32px] min-w-[32px] rounded-lg border text-xs transition hover:opacity-85"
            style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-text)' }}
            title={maximized ? 'Réduire la fenêtre' : 'Agrandir la fenêtre'}
            aria-label={maximized ? 'Réduire la fenêtre' : 'Agrandir la fenêtre'}
          >
            {maximized ? '❐' : '□'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[32px] min-w-[32px] rounded-lg border text-sm font-bold transition hover:opacity-85"
            style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-danger)' }}
            title="Fermer la fenêtre"
            aria-label="Fermer la fenêtre"
          >
            ×
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4">{children}</div>
    </section>
  );
}

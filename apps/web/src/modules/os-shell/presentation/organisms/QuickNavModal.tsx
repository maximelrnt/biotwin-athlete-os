'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { OS_NAV_ITEMS, type OsModuleId } from '@biotwin/shared-types';
import { GLOBAL_SITE_TABS } from '../../domain/siteRoutes';
import { NavRailIcon } from '../atoms/NavRailIcon';

interface QuickNavModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTab: (id: OsModuleId) => void;
  onOpenWindow: (id: OsModuleId) => void;
}

export function QuickNavModal({ isOpen, onClose, onOpenTab, onOpenWindow }: QuickNavModalProps) {
  const [query, setQuery] = useState('');
  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return OS_NAV_ITEMS;
    return OS_NAV_ITEMS.filter(
      (i) => i.label.toLowerCase().includes(q) || i.shortLabel.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q),
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Palette de navigation et fenêtres"
      data-bt-layer="QuickNavModal"
      data-bt-agent="ShellAgent"
      className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-16 backdrop-blur-sm sm:pt-24"
      style={{ background: 'rgba(2, 6, 23, 0.58)' }}
      onClick={onClose}
    >
      <div
        className="bt-card-strong w-full max-w-xl overflow-hidden rounded-3xl border shadow-2xl"
        style={{ borderColor: 'var(--bt-accent)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b px-4 py-3" style={{ borderColor: 'var(--bt-border)' }}>
          <input
            type="text" autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un module ou ouvrir une fenêtre…"
            className="w-full bg-transparent text-sm outline-none" style={{ color: 'var(--bt-text)' }}
          />
          <button type="button" onClick={onClose} className="font-mono-tech rounded-lg border px-2 py-1 text-[10px] font-semibold" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-muted)' }}>
            Esc
          </button>
        </div>

        <div className="max-h-[65vh] space-y-4 overflow-y-auto p-4">
          <div className="space-y-1.5">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-muted)' }}>
              Modules OS (onglet ou fenêtre flottante)
            </p>
            {filteredModules.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3 py-2" style={{ borderColor: 'var(--bt-border)', background: 'var(--bt-surface)' }}>
                <div className="flex min-w-0 items-center gap-2.5">
                  <span style={{ color: 'var(--bt-accent)' }}><NavRailIcon id={item.id} active /></span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold" style={{ color: 'var(--bt-text)' }}>{item.label}</div>
                    <div className="truncate text-[10px]" style={{ color: 'var(--bt-muted)' }}>{item.hint}</div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button type="button" onClick={() => { onOpenTab(item.id); onClose(); }} className="rounded-xl px-2.5 py-1 text-[11px] font-semibold" style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}>
                    Onglet
                  </button>
                  <button type="button" onClick={() => { onOpenWindow(item.id); onClose(); }} className="rounded-xl border px-2.5 py-1 text-[11px] font-semibold" style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-accent-2)' }}>
                    ⧉ Fenêtre
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-muted)' }}>
              Pages du site
            </p>
            <div className="flex flex-wrap gap-2">
              {GLOBAL_SITE_TABS.map((page) => (
                <Link key={page.matchPath} href={page.href} onClick={onClose} className="bt-card rounded-full px-3 py-1.5 text-xs font-medium transition hover:opacity-85" style={{ color: 'var(--bt-text)' }}>
                  {page.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface MetricInfoTooltipProps {
  label: string;
  explanation: string;
  target?: string;
  tip?: string;
  children?: React.ReactNode;
}

export function MetricInfoTooltip({ label, explanation, target, tip, children }: MetricInfoTooltipProps) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const reposition = useCallback(() => {
    const el = triggerRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const popW = Math.min(288, window.innerWidth - 24);
    const popH = 165;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left + rect.width / 2 - popW / 2));
    const showAbove = rect.top > popH + 18 || rect.bottom + popH + 18 > window.innerHeight;
    const top = showAbove ? Math.max(12, rect.top - popH - 10) : Math.min(window.innerHeight - popH - 12, rect.bottom + 10);
    setCoords({ top, left });
  }, []);

  const show = () => { reposition(); setOpen(true); };
  const hide = () => { if (!pinned) setOpen(false); };

  useEffect(() => {
    if (!open) return;
    reposition();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPinned(false); setOpen(false); } };
    const onOutside = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) { setPinned(false); setOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', reposition, true);
    window.addEventListener('resize', reposition);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', reposition, true);
      window.removeEventListener('resize', reposition);
      document.removeEventListener('mousedown', onOutside);
    };
  }, [open, reposition]);

  const popover = open && typeof document !== 'undefined' ? createPortal(
    <div
      role="tooltip"
      className="bt-card-strong fixed z-[90] w-[min(288px,calc(100vw-24px))] space-y-1.5 rounded-2xl border p-3.5 text-left text-[11px] leading-relaxed shadow-2xl"
      style={{ top: coords.top, left: coords.left, borderColor: 'var(--bt-accent)', color: 'var(--bt-text)' }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={hide}
    >
      <div className="flex items-start justify-between gap-2">
        <strong className="text-xs font-bold" style={{ color: 'var(--bt-accent)' }}>{label}</strong>
        {pinned && (
          <button type="button" onClick={() => { setPinned(false); setOpen(false); }} className="text-xs opacity-70 hover:opacity-100" aria-label="Fermer">×</button>
        )}
      </div>
      <p style={{ color: 'var(--bt-text)' }}>{explanation}</p>
      {target && (
        <div className="font-mono-tech rounded-lg px-2 py-1 text-[10px] font-semibold" style={{ background: 'var(--bt-surface)', color: 'var(--bt-accent-2)' }}>
          Cible : {target}
        </div>
      )}
      {tip && <p className="text-[10px]" style={{ color: 'var(--bt-muted)' }}>💡 {tip}</p>}
    </div>,
    document.body,
  ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        onClick={(e) => {
          e.stopPropagation();
          if (pinned) { setPinned(false); setOpen(false); }
          else { reposition(); setPinned(true); setOpen(true); }
        }}
        aria-label={`Comprendre ${label}`}
        className={children
          ? 'inline-flex cursor-help items-center gap-1 underline decoration-dotted underline-offset-4 transition hover:opacity-90'
          : 'font-mono-tech inline-flex h-5 w-5 shrink-0 cursor-help items-center justify-center rounded-full border text-[10px] font-bold transition hover:scale-105'}
        style={children ? undefined : { borderColor: 'var(--bt-border)', color: 'var(--bt-accent)', background: 'var(--bt-surface)' }}
      >
        {children ?? '?'}
      </button>
      {popover}
    </>
  );
}

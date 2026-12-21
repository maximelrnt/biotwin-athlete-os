'use client';

import React, { useEffect, useState } from 'react';

const BOOT_KEY = 'bt_booted_v2';

export function CinematicPreloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.sessionStorage.getItem(BOOT_KEY) === '1') {
      return;
    }

    setVisible(true);
    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.sessionStorage.setItem(BOOT_KEY, '1');
        setVisible(false);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const dismiss = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(BOOT_KEY, '1');
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 px-6"
      style={{ background: 'var(--bt-bg)' }}
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <span
          className="font-mono-tech text-[10px] uppercase tracking-[0.35em]"
          style={{ color: 'var(--bt-accent)' }}
        >
          BioTwin Athlete OS v2
        </span>
        <p className="font-serif-editorial text-3xl italic sm:text-4xl" style={{ color: 'var(--bt-text)' }}>
          Initialisation du jumeau physiologique…
        </p>
      </div>

      <div className="w-full max-w-xs space-y-2">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full transition-all duration-75"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, var(--bt-accent), var(--bt-accent-2))',
            }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono-tech" style={{ color: 'var(--bt-muted)' }}>
            {progress}% · SYNC
          </span>
          <button
            type="button"
            onClick={dismiss}
            className="font-mono-tech uppercase tracking-wider underline-offset-4 hover:underline"
            style={{ color: 'var(--bt-accent)' }}
          >
            Passer
          </button>
        </div>
      </div>
    </div>
  );
}

'use client';

import React from 'react';

interface ProConceptBadgeProps {
  label?: string;
}

export function ProConceptBadge({ label = 'Pro Concept' }: ProConceptBadgeProps) {
  return (
    <span
      className="font-mono-tech inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest"
      style={{
        borderColor: 'var(--bt-accent-2)',
        color: 'var(--bt-accent-2)',
        background: 'var(--bt-surface-strong)',
      }}
    >
      ✦ {label}
    </span>
  );
}

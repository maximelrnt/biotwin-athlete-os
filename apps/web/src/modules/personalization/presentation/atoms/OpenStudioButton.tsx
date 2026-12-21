'use client';

import React from 'react';
import { usePersonalization } from '../../application/PersonalizationContext';

export function OpenStudioButton() {
  const { openStudio } = usePersonalization();

  return (
    <button
      type="button"
      onClick={openStudio}
      className="bt-card font-mono-tech inline-flex min-h-[34px] items-center gap-1 whitespace-nowrap rounded-full px-3 text-[11px] font-semibold transition hover:opacity-85 sm:min-h-[30px]"
      style={{ color: 'var(--bt-accent)' }}
      title="Personnaliser le fond d'écran, la photo et l'avatar 3D"
    >
      <span>✦</span>
      <span>Studio</span>
    </button>
  );
}

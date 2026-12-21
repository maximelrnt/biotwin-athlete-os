'use client';

import React from 'react';
import type { BioTwinPersonalizationDto } from '@biotwin/shared-types';
import { GOAL_BACKDROP_PRESETS } from '../../domain/personalizationPresets';

interface GoalBackdropLayerProps {
  prefs: BioTwinPersonalizationDto;
}

export function GoalBackdropLayer({ prefs }: GoalBackdropLayerProps) {
  if (prefs.goalBackdrop === 'NONE' && !prefs.customBackdropDataUrl) return null;

  const isCustom = prefs.goalBackdrop === 'CUSTOM' && Boolean(prefs.customBackdropDataUrl);
  const preset = GOAL_BACKDROP_PRESETS.find((p) => p.id === prefs.goalBackdrop);
  const opacity = Math.max(0.1, Math.min(0.6, prefs.backdropOpacity));

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {isCustom && prefs.customBackdropDataUrl ? (
        <img
          src={prefs.customBackdropDataUrl}
          alt=""
          className="h-full w-full object-cover transition-opacity duration-300"
          style={{ opacity }}
        />
      ) : (
        preset && preset.backgroundCss !== 'none' && (
          <div
            className="h-full w-full transition-all duration-500"
            style={{ background: preset.backgroundCss, opacity: Math.min(0.95, opacity * 1.9) }}
          />
        )
      )}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(2,6,23,0.16), rgba(2,6,23,0.34))' }}
      />
    </div>
  );
}

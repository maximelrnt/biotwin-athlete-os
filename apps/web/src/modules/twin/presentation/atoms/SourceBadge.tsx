import React from 'react';
import type { ProviderId } from '@biotwin/shared-types';

interface SourceBadgeProps {
  provider: ProviderId;
  accentHex?: string;
  label?: string;
  muted?: boolean;
}

export const SourceBadge: React.FC<SourceBadgeProps> = ({
  provider,
  accentHex = '#38bdf8',
  label,
  muted = false,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        muted
          ? 'bg-slate-900/60 border-slate-800 text-slate-500 line-through'
          : 'bg-slate-950 border-slate-700 text-slate-200'
      }`}
    >
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: muted ? '#475569' : accentHex }}
      />
      <span>{label ?? provider}</span>
    </span>
  );
};

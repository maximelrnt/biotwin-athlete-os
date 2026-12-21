import React from 'react';

interface HrvValueDisplayProps {
  rmssdMs: number | null;
  baselineMs: number | null;
}

export const HrvValueDisplay: React.FC<HrvValueDisplayProps> = ({ rmssdMs, baselineMs }) => {
  const hasBaseline = rmssdMs !== null && baselineMs !== null && baselineMs > 0;
  const deviation = hasBaseline ? ((rmssdMs - baselineMs) / baselineMs) * 100 : null;
  const isOptimal = deviation !== null && Math.abs(deviation) <= 10;

  return (
    <div
      data-bt-layer="HrvKpiCard"
      data-bt-agent="BioAgent"
      className="bt-card flex flex-col rounded-2xl p-4"
    >
      <span
        className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em]"
        style={{ color: 'var(--bt-muted)' }}
      >
        VFC Nocturne (rMSSD)
      </span>
      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold" style={{ color: 'var(--bt-text)' }}>
          {rmssdMs ?? '--'}
        </span>
        <span className="text-sm font-medium" style={{ color: 'var(--bt-muted)' }}>
          ms
        </span>
      </div>
      {deviation !== null ? (
        <span
          className="mt-2 text-xs font-medium"
          style={{ color: isOptimal ? 'var(--bt-accent-2)' : 'var(--bt-warn)' }}
        >
          {deviation >= 0 ? `+${deviation.toFixed(1)}%` : `${deviation.toFixed(1)}%`} vs Référence ({baselineMs} ms)
        </span>
      ) : (
        <span className="mt-2 text-xs font-medium" style={{ color: 'var(--bt-muted)' }}>
          Aucun relevé de référence
        </span>
      )}
    </div>
  );
};

import React from 'react';
import type { TwinSummaryKpisDto } from '@biotwin/shared-types';
import { HrvValueDisplay } from '../../../biomarkers/presentation/components/hrv-analysis/atoms/HrvValueDisplay';
import { getGarminRestingHrZone } from '../../../health-bento/domain/garminColorScales';
import { MetricInfoTooltip } from '../../../os-shell/presentation/atoms/MetricInfoTooltip';
import { METRIC_GLOSSARY } from '../../../os-shell/domain/metricGlossary';

interface ReadinessKpiStripProps {
  summary: TwinSummaryKpisDto;
  totalCatalogCount: number;
  onOpenConflicts: () => void;
}

export const ReadinessKpiStrip: React.FC<ReadinessKpiStripProps> = ({
  summary,
  totalCatalogCount,
  onOpenConflicts,
}) => {
  const isPositiveReadiness = summary.readinessScore >= 0;

  return (
    <div
      data-bt-layer="ReadinessKpiStrip"
      data-bt-agent="BioAgent"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <HrvValueDisplay rmssdMs={summary.latestRmssdMs} baselineMs={summary.baselineRmssdMs} />

      <div className="bt-card flex flex-col rounded-2xl p-4">
        <span
          className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: 'var(--bt-muted)' }}
        >
          <MetricInfoTooltip {...METRIC_GLOSSARY.READINESS}><span>Readiness Banister</span></MetricInfoTooltip>
        </span>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold" style={{ color: 'var(--bt-text)' }}>
            {summary.readinessScore > 0 ? `+${summary.readinessScore}` : summary.readinessScore}
          </span>
          <span
            className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
            style={{
              borderColor: isPositiveReadiness ? 'var(--bt-accent-2)' : 'var(--bt-warn)',
              color: isPositiveReadiness ? 'var(--bt-accent-2)' : 'var(--bt-warn)',
            }}
          >
            {isPositiveReadiness ? 'Fraîcheur optimale' : 'Fatigue aiguë'}
          </span>
        </div>
        <span className="font-mono-tech mt-2 text-xs font-semibold" style={{ color: summary.latestRestingHrBpm !== null ? getGarminRestingHrZone(summary.latestRestingHrBpm).color : 'var(--bt-muted)' }}>
          FC repos : {summary.latestRestingHrBpm !== null ? `${summary.latestRestingHrBpm} bpm (${getGarminRestingHrZone(summary.latestRestingHrBpm).label})` : '--'}
        </span>
      </div>

      <div className="bt-card flex flex-col rounded-2xl p-4">
        <span
          className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: 'var(--bt-muted)' }}
        >
          Sources Connectées
        </span>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold" style={{ color: 'var(--bt-text)' }}>
            {summary.activeSourcesCount}
          </span>
          <span className="text-sm font-medium" style={{ color: 'var(--bt-muted)' }}>
            / {totalCatalogCount} apps
          </span>
        </div>
        <span className="mt-2 text-xs" style={{ color: 'var(--bt-muted)' }}>
          Synchronisation multi-capteurs SQLite
        </span>
      </div>

      <div className="bt-card flex flex-col rounded-2xl p-4">
        <span
          className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: 'var(--bt-muted)' }}
        >
          <MetricInfoTooltip {...METRIC_GLOSSARY.TRIMP}><span>Séances &amp; Charge TRIMP</span></MetricInfoTooltip>
        </span>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold" style={{ color: 'var(--bt-text)' }}>
            {summary.unifiedWorkoutsCount}
          </span>
          <span className="text-sm font-medium" style={{ color: 'var(--bt-muted)' }}>
            séance(s) · {summary.totalTrimpScore.toFixed(1)} TRIMP
          </span>
        </div>
        {summary.unresolvedConflictsCount > 0 ? (
          <button
            type="button"
            onClick={onOpenConflicts}
            className="mt-2 self-start text-xs font-semibold underline underline-offset-4"
            style={{ color: 'var(--bt-warn)' }}
          >
            {summary.unresolvedConflictsCount} conflit(s) à arbitrer →
          </button>
        ) : (
          <span className="mt-2 text-xs font-medium" style={{ color: 'var(--bt-accent-2)' }}>
            Doublons dédupliqués automatiquement
          </span>
        )}
      </div>
    </div>
  );
};

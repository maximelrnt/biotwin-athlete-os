import React from 'react';
import type {
  FusionStrategy,
  OverlapConflictDto,
  ProviderDescriptorDto,
  ProviderId,
} from '@biotwin/shared-types';
import { SourceBadge } from '../../../twin/presentation/atoms/SourceBadge';

interface ConflictResolutionCardProps {
  conflict: OverlapConflictDto;
  catalog: ProviderDescriptorDto[];
  disabled: boolean;
  onResolve: (
    conflictKey: string,
    strategy: FusionStrategy,
    preferredProvider: ProviderId | null,
  ) => void;
}

export const ConflictResolutionCard: React.FC<ConflictResolutionCardProps> = ({
  conflict,
  catalog,
  disabled,
  onResolve,
}) => {
  const catalogById = new Map<ProviderId, ProviderDescriptorDto>(catalog.map((c) => [c.id, c]));
  const providers: ProviderId[] =
    conflict.category === 'WORKOUTS'
      ? conflict.workoutCandidates.map((w) => w.provider)
      : conflict.hrvCandidates.map((h) => h.provider);
  const pill = (active: boolean, activeCls: string) =>
    `px-3 py-1.5 rounded-lg text-xs font-semibold border ${
      active ? activeCls : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
    }`;

  return (
    <article className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Chevauchement {conflict.category === 'WORKOUTS' ? `Séance (${conflict.sport})` : 'VFC Nocturne'}
          </span>
          <h4 className="text-sm font-bold text-white mt-0.5">Date : {conflict.date}</h4>
        </div>
        <span className="text-xs text-slate-400">
          Gagnant actif : <strong className="text-slate-200">{conflict.effectiveWinner ?? 'Fusion / Séparé'}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {conflict.workoutCandidates.map((w) => (
          <div key={`${w.provider}-${w.externalId}`} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <SourceBadge provider={w.provider} accentHex={catalogById.get(w.provider)?.accentHex} label={catalogById.get(w.provider)?.label} />
            <p className="text-xs font-semibold text-white pt-1">{w.title}</p>
            <p className="text-xs text-slate-400">
              {w.durationMin} min · FC {w.hrAvg ?? '--'} bpm · Z{w.intensityZone} · {w.trimpScore.toFixed(1)} TRIMP
            </p>
          </div>
        ))}
        {conflict.hrvCandidates.map((h) => (
          <div key={`${h.provider}-${h.externalId}`} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <SourceBadge provider={h.provider} accentHex={catalogById.get(h.provider)?.accentHex} label={catalogById.get(h.provider)?.label} />
            <p className="text-xs font-semibold text-white pt-1">{h.rmssdMs} ms rMSSD · SDNN {h.sdnnMs} ms</p>
            <p className="text-xs text-slate-400">FC repos {h.restingHrBpm} bpm · Stress {h.stressScore}/100</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button type="button" disabled={disabled} onClick={() => onResolve(conflict.conflictKey, 'PRIORITY_SOURCE', null)} className={pill(conflict.selectedStrategy === 'PRIORITY_SOURCE' && !conflict.preferredProvider, 'bg-sky-500 text-slate-950 border-sky-400')}>
          Source prioritaire
        </button>
        {Array.from(new Set(providers)).map((prov) => (
          <button key={prov} type="button" disabled={disabled} onClick={() => onResolve(conflict.conflictKey, 'PRIORITY_SOURCE', prov)} className={pill(conflict.selectedStrategy === 'PRIORITY_SOURCE' && conflict.preferredProvider === prov, 'bg-sky-500 text-slate-950 border-sky-400')}>
            Forcer {catalogById.get(prov)?.label ?? prov}
          </button>
        ))}
        <button type="button" disabled={disabled} onClick={() => onResolve(conflict.conflictKey, 'ENRICHED_MERGE', null)} className={pill(conflict.selectedStrategy === 'ENRICHED_MERGE', 'bg-emerald-500 text-slate-950 border-emerald-400')}>
          Fusionner les relevés
        </button>
        {conflict.category === 'WORKOUTS' && (
          <button type="button" disabled={disabled} onClick={() => onResolve(conflict.conflictKey, 'KEEP_SEPARATE', null)} className={pill(conflict.selectedStrategy === 'KEEP_SEPARATE', 'bg-amber-500 text-slate-950 border-amber-400')}>
            Garder séparés
          </button>
        )}
      </div>
    </article>
  );
};

import React from 'react';
import type {
  ProviderDescriptorDto,
  ProviderId,
  UnifiedHrvDto,
  UnifiedWorkoutDto,
} from '@biotwin/shared-types';
import { SourceBadge } from '../atoms/SourceBadge';

interface UnifiedFeedPanelProps {
  workouts: UnifiedWorkoutDto[];
  hrvReadings: UnifiedHrvDto[];
  catalog: ProviderDescriptorDto[];
  onGoToConnections: () => void;
}

const RESOLUTION_LABELS: Record<string, string> = {
  SINGLE_SOURCE: 'Source unique',
  PRIORITY_SOURCE: 'Prioritaire',
  ENRICHED_MERGE: 'Fusion enrichie',
  KEEP_SEPARATE: 'Séparé',
};

export const UnifiedFeedPanel: React.FC<UnifiedFeedPanelProps> = ({
  workouts,
  hrvReadings,
  catalog,
  onGoToConnections,
}) => {
  const catalogById = new Map<ProviderId, ProviderDescriptorDto>(catalog.map((c) => [c.id, c]));

  if (workouts.length === 0 && hrvReadings.length === 0) {
    return (
      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-lg font-semibold text-white">Aucune donnée physiologique synchronisée</h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Connectez Strava, Garmin, Oura, WHOOP ou importez un fichier CSV / lien URL pour générer votre jumeau numérique unifié.
        </p>
        <button type="button" onClick={onGoToConnections} className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm">
          Connecter mes applications
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <section className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-base font-bold text-white">Séances d&apos;entraînement unifiées</h2>
        {workouts.length === 0 ? (
          <p className="text-sm text-slate-500">Aucune séance enregistrée.</p>
        ) : (
          <div className="space-y-3">
            {workouts.map((w) => (
              <article key={w.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{w.title}</p>
                    <p className="text-xs text-slate-400">
                      {w.date} · {w.sport} · {w.durationMin} min · Zone {w.intensityZone}
                      {w.hrAvg !== null ? ` · FC moy ${w.hrAvg} bpm` : ''}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold text-sky-400">{w.trimpScore.toFixed(1)} TRIMP</span>
                    <p className="text-[11px] text-slate-400">{RESOLUTION_LABELS[w.resolution]}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {w.sources.map((src) => (
                    <SourceBadge key={src} provider={src} accentHex={catalogById.get(src)?.accentHex} label={catalogById.get(src)?.label} />
                  ))}
                  {w.suppressedSources.map((src) => (
                    <SourceBadge key={`sup-${src}`} provider={src} label={catalogById.get(src)?.label} muted />
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-base font-bold text-white">Relevés VFC nocturnes unifiés</h2>
        {hrvReadings.length === 0 ? (
          <p className="text-sm text-slate-500">Aucun relevé VFC enregistré.</p>
        ) : (
          <div className="space-y-3">
            {hrvReadings.map((h) => (
              <article key={h.date} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{h.date}</p>
                    <p className="text-xs text-slate-400">SDNN {h.sdnnMs} ms · FC repos {h.restingHrBpm} bpm · Stress {h.stressScore}/100</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-emerald-400">{h.rmssdMs} ms rMSSD</span>
                    <p className="text-[11px] text-slate-400">{RESOLUTION_LABELS[h.resolution]}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {h.sources.map((src) => (
                    <SourceBadge key={src} provider={src} accentHex={catalogById.get(src)?.accentHex} label={catalogById.get(src)?.label} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

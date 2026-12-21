import React from 'react';
import type { ProviderConnectionDto, ProviderDescriptorDto } from '@biotwin/shared-types';

interface ProviderCardProps {
  descriptor: ProviderDescriptorDto;
  connection: ProviderConnectionDto;
  onSelect: (descriptor: ProviderDescriptorDto) => void;
}

const METHOD_BADGES: Record<string, string> = {
  SAMPLE_SYNC: 'Exemple 1-clic',
  CSV_UPLOAD: 'Fichier CSV',
  REMOTE_URL: 'Lien URL',
  API_TOKEN: 'Token API',
};

export const ProviderCard: React.FC<ProviderCardProps> = ({
  descriptor,
  connection,
  onSelect,
}) => {
  return (
    <div className="flex flex-col justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: descriptor.accentHex }}
            />
            <h3 className="text-base font-bold text-white">{descriptor.label}</h3>
          </div>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
              connection.connected
                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            {connection.connected ? 'Connecté' : 'Disponible'}
          </span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">{descriptor.tagline}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {descriptor.categories.map((cat) => (
            <span
              key={cat}
              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300"
            >
              {cat === 'WORKOUTS' ? 'Séances TRIMP' : 'Biomarqueurs VFC'}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-800/80 space-y-2">
        {connection.connected ? (
          <p className="text-xs text-slate-300">
            {connection.workoutCount} séance(s) · {connection.hrvCount} VFC
            {connection.method ? ` · ${METHOD_BADGES[connection.method] ?? connection.method}` : ''}
          </p>
        ) : (
          <p className="text-xs text-slate-500">
            Canaux : {descriptor.enabledMethods.map((m) => METHOD_BADGES[m] ?? m).join(', ')}
          </p>
        )}
        <button
          type="button"
          onClick={() => onSelect(descriptor)}
          className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition"
        >
          {connection.connected ? 'Gérer / Importer' : 'Connecter la source'}
        </button>
      </div>
    </div>
  );
};

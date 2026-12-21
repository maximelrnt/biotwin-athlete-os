'use client';

import React, { useState } from 'react';
import type {
  IngestConnectionRequestDto,
  IngestionMethod,
  ProviderConnectionDto,
  ProviderDescriptorDto,
  ProviderId,
} from '@biotwin/shared-types';

interface ConnectionModalProps {
  descriptor: ProviderDescriptorDto;
  connection: ProviderConnectionDto;
  isMutating: boolean;
  onClose: () => void;
  onSubmit: (provider: ProviderId, payload: IngestConnectionRequestDto) => Promise<boolean>;
  onDisconnect: (provider: ProviderId) => Promise<boolean>;
}

const METHOD_LABELS: Record<IngestionMethod, string> = {
  SAMPLE_SYNC: 'Exemple 1-clic',
  CSV_UPLOAD: 'Fichier CSV',
  REMOTE_URL: 'Lien URL',
  API_TOKEN: 'Token API',
};

export const ConnectionModal: React.FC<ConnectionModalProps> = ({
  descriptor,
  connection,
  isMutating,
  onClose,
  onSubmit,
  onDisconnect,
}) => {
  const [method, setMethod] = useState<IngestionMethod>(descriptor.enabledMethods[0] ?? 'SAMPLE_SYNC');
  const [accountLabel, setAccountLabel] = useState<string>(connection.accountLabel ?? '');
  const [csvContent, setCsvContent] = useState<string>('');
  const [remoteUrl, setRemoteUrl] = useState<string>('');
  const [apiToken, setApiToken] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCsvContent(typeof reader.result === 'string' ? reader.result : '');
    reader.readAsText(file);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await onSubmit(descriptor.id, {
      method,
      accountLabel: accountLabel.trim() || undefined,
      csvContent: method === 'CSV_UPLOAD' ? csvContent : undefined,
      remoteUrl: method === 'REMOTE_URL' ? remoteUrl : undefined,
      apiToken: method === 'API_TOKEN' ? apiToken : undefined,
    });
    if (ok) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Connexion {descriptor.label}</h3>
          <button type="button" onClick={onClose} className="text-sm text-slate-400 hover:text-white">Fermer ✕</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {descriptor.enabledMethods.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                method === m ? 'bg-sky-500 text-slate-950' : 'bg-slate-950 text-slate-300 border border-slate-800'
              }`}
            >
              {METHOD_LABELS[m]}
            </button>
          ))}
        </div>
        <form onSubmit={handleFormSubmit} className="space-y-3">
          {method === 'SAMPLE_SYNC' && (
            <p className="text-xs text-slate-300 p-3 rounded-lg bg-slate-950 border border-slate-800">
              Synchronisation d&apos;exemple : injecte un jeu réaliste multi-capteurs pour tester la déduplication.
            </p>
          )}
          {method === 'CSV_UPLOAD' && (
            <div className="space-y-2">
              <input type="file" accept=".csv,.json" onChange={handleFileChange} className="text-xs text-slate-300" />
              <textarea rows={4} value={csvContent} onChange={(e) => setCsvContent(e.target.value)} placeholder="date,sport,duration_min,hr_avg ou date,rmssd_ms,resting_hr..." className="w-full rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-white" />
            </div>
          )}
          {method === 'REMOTE_URL' && (
            <input type="url" value={remoteUrl} onChange={(e) => setRemoteUrl(e.target.value)} placeholder="https://exemple.com/export-activites.csv" className="w-full rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-white" />
          )}
          {method === 'API_TOKEN' && (
            <input type="password" value={apiToken} onChange={(e) => setApiToken(e.target.value)} placeholder="Bearer Token personnel" className="w-full rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-white" />
          )}
          <input type="text" value={accountLabel} onChange={(e) => setAccountLabel(e.target.value)} placeholder="Libellé du compte (optionnel)" className="w-full rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-white" />
          <div className="flex items-center justify-between pt-2 gap-3">
            {connection.connected ? (
              <button type="button" disabled={isMutating} onClick={async () => { if (await onDisconnect(descriptor.id)) onClose(); }} className="px-3 py-2 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold">
                Déconnecter
              </button>
            ) : <span />}
            <button type="submit" disabled={isMutating} className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 text-xs font-bold">
              {isMutating ? 'Synchronisation...' : 'Importer & Synchroniser'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

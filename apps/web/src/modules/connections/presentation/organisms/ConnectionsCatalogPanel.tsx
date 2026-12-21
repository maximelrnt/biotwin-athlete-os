'use client';

import React, { useState } from 'react';
import type {
  IngestConnectionRequestDto,
  ProviderConnectionDto,
  ProviderDescriptorDto,
  ProviderId,
} from '@biotwin/shared-types';
import { ProviderCard } from '../molecules/ProviderCard';
import { ConnectionModal } from './ConnectionModal';

interface ConnectionsCatalogPanelProps {
  catalog: ProviderDescriptorDto[];
  connections: ProviderConnectionDto[];
  isMutating: boolean;
  onConnect: (provider: ProviderId, payload: IngestConnectionRequestDto) => Promise<boolean>;
  onDisconnect: (provider: ProviderId) => Promise<boolean>;
}

export const ConnectionsCatalogPanel: React.FC<ConnectionsCatalogPanelProps> = ({
  catalog,
  connections,
  isMutating,
  onConnect,
  onDisconnect,
}) => {
  const [selected, setSelected] = useState<ProviderDescriptorDto | null>(null);
  const connectionMap = new Map<ProviderId, ProviderConnectionDto>(
    connections.map((c) => [c.provider, c]),
  );

  const getConnection = (id: ProviderId): ProviderConnectionDto =>
    connectionMap.get(id) ?? {
      provider: id,
      connected: false,
      method: null,
      lastSyncedAt: null,
      accountLabel: null,
      workoutCount: 0,
      hrvCount: 0,
    };

  return (
    <section
      data-bt-layer="ConnectionsCatalog"
      data-bt-agent="SyncAgent"
      className="space-y-4"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif-editorial text-2xl" style={{ color: 'var(--bt-text)' }}>
            Catalogue d&apos;applications &amp; capteurs
          </h2>
          <p className="text-xs" style={{ color: 'var(--bt-muted)' }}>
            Connectez plusieurs sources simultanément : BioTwin détecte les chevauchements et unifie vos métriques.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {catalog.map((descriptor) => (
          <ProviderCard
            key={descriptor.id}
            descriptor={descriptor}
            connection={getConnection(descriptor.id)}
            onSelect={setSelected}
          />
        ))}
      </div>

      {selected && (
        <ConnectionModal
          descriptor={selected}
          connection={getConnection(selected.id)}
          isMutating={isMutating}
          onClose={() => setSelected(null)}
          onSubmit={onConnect}
          onDisconnect={onDisconnect}
        />
      )}
    </section>
  );
};

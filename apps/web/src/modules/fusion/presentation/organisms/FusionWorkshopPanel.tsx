import React from 'react';
import type {
  DataCategory,
  FusionPreferencesDto,
  FusionStrategy,
  OverlapConflictDto,
  ProviderDescriptorDto,
  ProviderId,
} from '@biotwin/shared-types';
import { PriorityOrderCard } from '../molecules/PriorityOrderCard';
import { ConflictResolutionCard } from '../molecules/ConflictResolutionCard';

interface FusionWorkshopPanelProps {
  catalog: ProviderDescriptorDto[];
  preferences: FusionPreferencesDto;
  conflicts: OverlapConflictDto[];
  isMutating: boolean;
  onUpdateOrder: (category: DataCategory, nextOrder: ProviderId[]) => Promise<boolean>;
  onResolveConflict: (
    conflictKey: string,
    strategy: FusionStrategy,
    preferredProvider: ProviderId | null,
  ) => Promise<boolean>;
}

export const FusionWorkshopPanel: React.FC<FusionWorkshopPanelProps> = ({
  catalog,
  preferences,
  conflicts,
  isMutating,
  onUpdateOrder,
  onResolveConflict,
}) => {
  return (
    <div data-bt-layer="FusionWorkshop" data-bt-agent="FusionAgent" className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PriorityOrderCard
          title="Ordre prioritaire Biomarqueurs VFC"
          subtitle="Détermine la source de référence nocturne en cas de relevés multiples le même jour."
          order={preferences.hrvPriorityOrder}
          catalog={catalog}
          disabled={isMutating}
          onReorder={(next) => {
            void onUpdateOrder('HRV', next);
          }}
        />
        <PriorityOrderCard
          title="Ordre prioritaire Séances TRIMP"
          subtitle="Évite le double comptage de charge lorsque plusieurs capteurs enregistrent la même activité."
          order={preferences.workoutPriorityOrder}
          catalog={catalog}
          disabled={isMutating}
          onReorder={(next) => {
            void onUpdateOrder('WORKOUTS', next);
          }}
        />
      </div>

      <section className="space-y-3">
        <div>
          <h3 className="font-serif-editorial text-2xl" style={{ color: 'var(--bt-text)' }}>
            Arbitrage des chevauchements détectés ({conflicts.length})
          </h3>
          <p className="text-xs" style={{ color: 'var(--bt-muted)' }}>
            Comparez les valeurs brutes par capteur et choisissez de privilégier une source, fusionner les métriques ou conserver les séances séparées.
          </p>
        </div>

        {conflicts.length === 0 ? (
          <div className="bt-card rounded-2xl p-6 text-center">
            <p className="text-sm" style={{ color: 'var(--bt-muted)' }}>
              Aucun chevauchement multi-capteurs détecté. Connectez deux applications sur des dates communes pour arbitrer.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {conflicts.map((conflict) => (
              <ConflictResolutionCard
                key={conflict.conflictKey}
                conflict={conflict}
                catalog={catalog}
                disabled={isMutating}
                onResolve={(key, strategy, pref) => {
                  void onResolveConflict(key, strategy, pref);
                }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  DataCategory,
  FusionStrategy,
  IngestConnectionRequestDto,
  ProviderId,
  UnifiedTwinSnapshotDto,
} from '@biotwin/shared-types';
import { createTwinApiAdapter } from '../../infrastructure/adapters/twinApiAdapter';

export function useUnifiedTwin() {
  const adapter = useMemo(() => createTwinApiAdapter(), []);
  const [snapshot, setSnapshot] = useState<UnifiedTwinSnapshotDto | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMutating, setIsMutating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setSnapshot(await adapter.fetchSnapshot());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Impossible de joindre le moteur physiologique.');
    } finally {
      setIsLoading(false);
    }
  }, [adapter]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const runMutation = useCallback(
    async (action: () => Promise<{ nextSnapshot: UnifiedTwinSnapshotDto; message: string }>): Promise<boolean> => {
      setIsMutating(true);
      setError(null);
      setNotice(null);
      try {
        const { nextSnapshot, message } = await action();
        setSnapshot(nextSnapshot);
        setNotice(message);
        return true;
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Échec de la mise à jour.');
        return false;
      } finally {
        setIsMutating(false);
      }
    },
    [],
  );

  const connectProvider = useCallback(
    (provider: ProviderId, payload: IngestConnectionRequestDto): Promise<boolean> =>
      runMutation(async () => {
        const res = await adapter.ingestProvider(provider, payload);
        const message = res.stats
          ? `${provider} synchronisé (${res.stats.importedWorkouts} séance(s), ${res.stats.importedHrv} relevé(s) VFC).`
          : `${provider} synchronisé avec succès.`;
        return { nextSnapshot: res.snapshot, message };
      }),
    [adapter, runMutation],
  );

  const disconnectProvider = useCallback(
    (provider: ProviderId): Promise<boolean> =>
      runMutation(async () => ({
        nextSnapshot: (await adapter.disconnectProvider(provider)).snapshot,
        message: `Source ${provider} déconnectée.`,
      })),
    [adapter, runMutation],
  );

  const updatePriorityOrder = useCallback(
    (category: DataCategory, nextOrder: ProviderId[]): Promise<boolean> => {
      if (!snapshot) return Promise.resolve(false);
      const hrvPriorityOrder = category === 'HRV' ? nextOrder : snapshot.preferences.hrvPriorityOrder;
      const workoutPriorityOrder = category === 'WORKOUTS' ? nextOrder : snapshot.preferences.workoutPriorityOrder;
      return runMutation(async () => ({
        nextSnapshot: (await adapter.updatePreferences({ hrvPriorityOrder, workoutPriorityOrder })).snapshot,
        message: 'Ordre de priorité mis à jour.',
      }));
    },
    [adapter, runMutation, snapshot],
  );

  const resolveConflict = useCallback(
    (conflictKey: string, strategy: FusionStrategy, preferredProvider: ProviderId | null = null): Promise<boolean> =>
      runMutation(async () => ({
        nextSnapshot: (await adapter.setOverride({ conflictKey, strategy, preferredProvider })).snapshot,
        message: 'Stratégie de fusion appliquée.',
      })),
    [adapter, runMutation],
  );

  return { snapshot, isLoading, isMutating, error, notice, connectProvider, disconnectProvider, updatePriorityOrder, resolveConflict, refresh };
}

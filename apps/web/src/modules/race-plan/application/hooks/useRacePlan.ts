'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { RacePlanOverviewDto, UpdateTestedZonesRequestDto } from '@biotwin/shared-types';
import { createRacePlanApiAdapter } from '../../infrastructure/adapters/racePlanApiAdapter';

export function useRacePlan() {
  const adapter = useMemo(() => createRacePlanApiAdapter(), []);
  const [plan, setPlan] = useState<RacePlanOverviewDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setPlan(await adapter.fetchOverview());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur chargement plan de course.');
    } finally {
      setIsLoading(false);
    }
  }, [adapter]);

  useEffect(() => { void reload(); }, [reload]);

  const updateZones = useCallback(async (payload: UpdateTestedZonesRequestDto) => {
    setIsSaving(true);
    try {
      const updated = await adapter.updateZones(payload);
      setPlan((prev) => (prev ? { ...prev, testedZones: updated } : prev));
    } finally {
      setIsSaving(false);
    }
  }, [adapter]);

  const toggleStep = useCallback(async (sessionId: string, stepNumber: number, completed: boolean) => {
    const updatedSession = await adapter.toggleStep(sessionId, stepNumber, completed);
    setPlan((prev) =>
      prev
        ? {
            ...prev,
            weeklySessions: prev.weeklySessions.map((s) => (s.id === sessionId ? updatedSession : s)),
          }
        : prev,
    );
  }, [adapter]);

  const seedDemo = useCallback(async () => {
    setIsSaving(true);
    try {
      const result = await adapter.seedDemo();
      await reload();
      return result;
    } finally {
      setIsSaving(false);
    }
  }, [adapter, reload]);

  return { plan, isLoading, isSaving, error, reload, updateZones, toggleStep, seedDemo };
}

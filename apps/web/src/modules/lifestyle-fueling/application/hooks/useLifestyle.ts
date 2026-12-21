'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { LifestyleOverviewDto } from '@biotwin/shared-types';
import { createLifestyleApiAdapter } from '../../infrastructure/adapters/lifestyleApiAdapter';

export function useLifestyle() {
  const adapter = useMemo(() => createLifestyleApiAdapter(), []);
  const [data, setData] = useState<LifestyleOverviewDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setData(await adapter.fetchOverview());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur chargement nutrition & habitudes.');
    } finally {
      setIsLoading(false);
    }
  }, [adapter]);

  useEffect(() => { void reload(); }, [reload]);

  const toggleHabit = useCallback(async (habitId: string, completed: boolean) => {
    const next = await adapter.toggleHabit({ habitId, completed });
    setData(next);
  }, [adapter]);

  const setHydration = useCallback(async (glasses: number) => {
    const next = await adapter.updateHydration(glasses);
    setData(next);
  }, [adapter]);

  return { data, isLoading, error, reload, toggleHabit, setHydration };
}

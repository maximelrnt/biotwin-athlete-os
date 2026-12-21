'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { EnduranceAnalyticsDto } from '@biotwin/shared-types';
import { createAnalyticsApiAdapter } from '../../infrastructure/adapters/analyticsApiAdapter';

export function useEnduranceAnalytics() {
  const adapter = useMemo(() => createAnalyticsApiAdapter(), []);
  const [data, setData] = useState<EnduranceAnalyticsDto | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const next = await adapter.fetchProAnalytics();
      setData(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les analytics.');
    } finally {
      setIsLoading(false);
    }
  }, [adapter]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { data, isLoading, error, reload };
}

'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { AthleteBrainDto, BrainQueryResponseDto } from '@biotwin/shared-types';
import { createBrainApiAdapter } from '../../infrastructure/adapters/brainApiAdapter';

export function useAthleteBrain() {
  const adapter = useMemo(() => createBrainApiAdapter(), []);
  const [brain, setBrain] = useState<AthleteBrainDto | null>(null);
  const [lastAnswer, setLastAnswer] = useState<BrainQueryResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWorking, setIsWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setBrain(await adapter.fetchBrain());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger Athlete Brain.');
    } finally {
      setIsLoading(false);
    }
  }, [adapter]);

  useEffect(() => { void reload(); }, [reload]);

  const addNote = useCallback(async (content: string) => {
    setIsWorking(true);
    try {
      setBrain(await adapter.addNote(content));
    } finally {
      setIsWorking(false);
    }
  }, [adapter]);

  const askCoach = useCallback(async (query: string) => {
    setIsWorking(true);
    try {
      setLastAnswer(await adapter.askCoach(query));
    } finally {
      setIsWorking(false);
    }
  }, [adapter]);

  return { brain, lastAnswer, isLoading, isWorking, error, reload, addNote, askCoach };
}

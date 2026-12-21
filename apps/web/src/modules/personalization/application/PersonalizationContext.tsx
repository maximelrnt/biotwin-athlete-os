'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_PERSONALIZATION, type BioTwinPersonalizationDto } from '@biotwin/shared-types';
import { GoalBackdropLayer } from '../presentation/atoms/GoalBackdropLayer';
import { PersonalizationStudioModal } from '../presentation/organisms/PersonalizationStudioModal';

const STORAGE_KEY = 'biotwin.personalization.v1';

interface PersonalizationContextValue {
  prefs: BioTwinPersonalizationDto;
  storageError: string | null;
  isStudioOpen: boolean;
  openStudio: () => void;
  closeStudio: () => void;
  updatePrefs: (patch: Partial<BioTwinPersonalizationDto>) => void;
  resetPrefs: () => void;
}

const PersonalizationContext = createContext<PersonalizationContextValue | null>(null);

export function PersonalizationProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<BioTwinPersonalizationDto>(DEFAULT_PERSONALIZATION);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [isStudioOpen, setStudioOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<BioTwinPersonalizationDto>;
      setPrefs({ ...DEFAULT_PERSONALIZATION, ...parsed });
    } catch {
      setStorageError(null);
    }
  }, []);

  const persist = useCallback((next: BioTwinPersonalizationDto) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setStorageError(null);
    } catch {
      setStorageError('Image trop lourde pour le stockage local — essaie une photo plus légère.');
    }
  }, []);

  const updatePrefs = useCallback((patch: Partial<BioTwinPersonalizationDto>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      persist(next);
      return next;
    });
  }, [persist]);

  const resetPrefs = useCallback(() => {
    setPrefs(DEFAULT_PERSONALIZATION);
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setStorageError(null);
  }, []);

  return (
    <PersonalizationContext.Provider
      value={{
        prefs, storageError, isStudioOpen,
        openStudio: () => setStudioOpen(true),
        closeStudio: () => setStudioOpen(false),
        updatePrefs, resetPrefs,
      }}
    >
      <GoalBackdropLayer prefs={prefs} />
      {children}
      <PersonalizationStudioModal />
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization(): PersonalizationContextValue {
  const ctx = useContext(PersonalizationContext);
  if (!ctx) {
    return {
      prefs: DEFAULT_PERSONALIZATION, storageError: null, isStudioOpen: false,
      openStudio: () => undefined, closeStudio: () => undefined,
      updatePrefs: () => undefined, resetPrefs: () => undefined,
    };
  }
  return ctx;
}

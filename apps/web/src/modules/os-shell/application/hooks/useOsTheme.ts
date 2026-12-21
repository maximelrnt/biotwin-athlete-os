'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  BIOTWIN_THEMES,
  DEFAULT_BIOTWIN_THEME,
  type BioTwinThemeId,
} from '@biotwin/shared-types';

const STORAGE_KEY = 'biotwin_os_theme_v2';

function isThemeId(value: string | null): value is BioTwinThemeId {
  return BIOTWIN_THEMES.some((item) => item.id === value);
}

export function useOsTheme(): {
  theme: BioTwinThemeId;
  setTheme: (id: BioTwinThemeId) => void;
} {
  const [theme, setThemeState] = useState<BioTwinThemeId>(DEFAULT_BIOTWIN_THEME);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isThemeId(saved)) {
      setThemeState(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', DEFAULT_BIOTWIN_THEME);
    }
  }, []);

  const setTheme = useCallback((id: BioTwinThemeId) => {
    setThemeState(id);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, id);
      document.documentElement.setAttribute('data-theme', id);
    }
  }, []);

  return { theme, setTheme };
}

'use client';

import { useCallback, useEffect, useState } from 'react';
import { OS_NAV_ITEMS, type OsModuleId } from '@biotwin/shared-types';

const DEFAULT_OPEN_TABS: OsModuleId[] = ['HOME', 'HEALTH', 'ANALYTICS'];
const MAX_OPEN_WINDOWS = 2;

function isValidModuleId(value: string | null): value is OsModuleId {
  return Boolean(value && OS_NAV_ITEMS.some((item) => item.id === value));
}

export function useWorkspaceWindows() {
  const [activeModule, setActiveModuleState] = useState<OsModuleId>('HOME');
  const [openTabs, setOpenTabs] = useState<OsModuleId[]>(DEFAULT_OPEN_TABS);
  const [openWindows, setOpenWindows] = useState<OsModuleId[]>([]);
  const [isQuickNavOpen, setQuickNavOpen] = useState(false);

  const syncUrlModule = useCallback((id: OsModuleId) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('module', id);
    window.history.replaceState({}, '', url.toString());
  }, []);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('module');
    if (isValidModuleId(param)) {
      setActiveModuleState(param);
      setOpenTabs((prev) => (prev.includes(param) ? prev : [...prev, param]));
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setQuickNavOpen((open) => !open);
      } else if (event.key === 'Escape') {
        setQuickNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectModule = useCallback(
    (id: OsModuleId) => {
      setOpenTabs((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setActiveModuleState(id);
      syncUrlModule(id);
    },
    [syncUrlModule],
  );

  const closeTab = useCallback(
    (id: OsModuleId) => {
      setOpenTabs((prev) => {
        if (prev.length <= 1) return prev;
        const idx = prev.indexOf(id);
        const next = prev.filter((item) => item !== id);
        if (activeModule === id) {
          const fallback = next[Math.max(0, idx - 1)] ?? next[0];
          setActiveModuleState(fallback);
          syncUrlModule(fallback);
        }
        return next;
      });
    },
    [activeModule, syncUrlModule],
  );

  const openWindow = useCallback((id: OsModuleId) => {
    setOpenWindows((prev) => {
      if (prev.includes(id)) return [...prev.filter((w) => w !== id), id];
      const trimmed = prev.length >= MAX_OPEN_WINDOWS ? prev.slice(1) : prev;
      return [...trimmed, id];
    });
  }, []);

  const closeWindow = useCallback((id: OsModuleId) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
  }, []);

  const promoteWindowToTab = useCallback(
    (id: OsModuleId) => {
      selectModule(id);
      closeWindow(id);
    },
    [selectModule, closeWindow],
  );

  return {
    activeModule,
    openTabs,
    openWindows,
    isQuickNavOpen,
    setQuickNavOpen,
    selectModule,
    closeTab,
    openWindow,
    closeWindow,
    promoteWindowToTab,
  };
}

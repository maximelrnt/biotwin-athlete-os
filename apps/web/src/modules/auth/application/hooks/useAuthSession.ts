'use client';

import { useCallback, useMemo, useState } from 'react';
import type { AuthActionResponseDto } from '@biotwin/shared-types';
import { createAuthApiAdapter } from '../../infrastructure/adapters/authApiAdapter';

export function useAuthSession() {
  const adapter = useMemo(() => createAuthApiAdapter(), []);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<AuthActionResponseDto | null>(null);

  const run = useCallback(async (fn: () => Promise<AuthActionResponseDto>) => {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fn();
      setFeedback(res);
      return res;
    } finally {
      setBusy(false);
    }
  }, []);

  return {
    busy,
    feedback,
    login: (email: string, password: string, next?: string) => run(() => adapter.login(email, password, next)),
    signup: (name: string, email: string, password: string) => run(() => adapter.signup(name, email, password)),
    resetPassword: (email: string) => run(() => adapter.resetPassword(email)),
    enterDemoMode: () => run(() => adapter.enterDemoMode()),
  };
}

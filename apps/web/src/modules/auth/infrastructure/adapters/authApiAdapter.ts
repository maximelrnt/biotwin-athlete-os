import type { AuthActionResponseDto } from '@biotwin/shared-types';

export interface AuthApiAdapter {
  getSession: () => Promise<AuthActionResponseDto>;
  login: (email: string, password: string, next?: string) => Promise<AuthActionResponseDto>;
  signup: (displayName: string, email: string, password: string) => Promise<AuthActionResponseDto>;
  resetPassword: (email: string) => Promise<AuthActionResponseDto>;
  enterDemoMode: () => Promise<AuthActionResponseDto>;
  logout: () => Promise<AuthActionResponseDto>;
}

async function sendJson(url: string, init?: RequestInit): Promise<AuthActionResponseDto> {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
  });
  const data = (await res.json().catch(() => ({ ok: false, message: 'Réponse invalide.' }))) as AuthActionResponseDto;
  return data;
}

export function createAuthApiAdapter(): AuthApiAdapter {
  return {
    getSession: () => sendJson('/api/auth/session'),
    login: (email, password, next) =>
      sendJson('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password, next }) }),
    signup: (displayName, email, password) =>
      sendJson('/api/auth/signup', { method: 'POST', body: JSON.stringify({ displayName, email, password }) }),
    resetPassword: (email) =>
      sendJson('/api/auth/reset', { method: 'POST', body: JSON.stringify({ email }) }),
    enterDemoMode: () => sendJson('/api/auth/demo', { method: 'POST' }),
    logout: () => sendJson('/api/auth/logout', { method: 'POST' }),
  };
}

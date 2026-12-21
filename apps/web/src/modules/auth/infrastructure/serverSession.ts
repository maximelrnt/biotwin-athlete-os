import crypto from 'node:crypto';
import type { NextResponse } from 'next/server';
import type { AuthSessionDto } from '@biotwin/shared-types';

export const SESSION_COOKIE_NAME = 'biotwin_session_v3';

function getSecret(): string {
  return process.env.BIOTWIN_SESSION_SECRET || 'biotwin-local-demo-hmac-key-rotate-in-prod';
}

export function isRealAuthConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.AUTH_DATABASE_URL ||
      (process.env.OAUTH_CLIENT_ID && process.env.OAUTH_CLIENT_SECRET),
  );
}

export function signSessionToken(session: AuthSessionDto): string {
  const payload = Buffer.from(JSON.stringify(session), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AuthSessionDto | null {
  if (!token) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as AuthSessionDto;
    if (Date.parse(parsed.expiresAt) < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function buildDemoSession(): AuthSessionDto {
  return {
    authenticated: true,
    mode: 'DEMO',
    authProviderConfigured: isRealAuthConfigured(),
    athleteId: 'demo-70-3',
    email: 'demo@biotwin.local',
    displayName: 'Athlète Démo 70.3',
    goalType: 'MARATHON_RACE',
    preferredTheme: 'GLASS',
    onboardingComplete: true,
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
  };
}

export function attachSessionCookie(res: NextResponse, session: AuthSessionDto): NextResponse {
  res.cookies.set(SESSION_COOKIE_NAME, signSessionToken(session), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export function clearSessionCookie(res: NextResponse): NextResponse {
  res.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return res;
}

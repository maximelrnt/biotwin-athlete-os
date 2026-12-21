import { NextRequest, NextResponse } from 'next/server';
import {
  sanitizeRedirectPath,
  validateEmail,
  validatePassword,
} from '../../../../modules/auth/domain/authValidation';
import {
  attachSessionCookie,
  buildDemoSession,
  isRealAuthConfigured,
} from '../../../../modules/auth/infrastructure/serverSession';

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as {
    email?: string;
    password?: string;
    next?: string;
  };
  const emailErr = validateEmail(body.email ?? '');
  const pwdErr = validatePassword(body.password ?? '', false);
  if (emailErr || pwdErr) {
    return NextResponse.json({ ok: false, message: emailErr ?? pwdErr }, { status: 400 });
  }

  const realAuth = isRealAuthConfigured();
  const safeNext = sanitizeRedirectPath(body.next, '/app');
  const email = (body.email ?? '').trim().toLowerCase();
  const session = {
    ...buildDemoSession(),
    mode: realAuth ? ('AUTH' as const) : ('DEMO' as const),
    authProviderConfigured: realAuth,
    athleteId: `ath-${email.slice(0, 6).replace(/[^a-z0-9]/g, 'x')}`,
    email,
    displayName: email.split('@')[0] || 'Athlète',
  };

  const res = NextResponse.json({
    ok: true,
    session,
    redirectTo: safeNext,
    message: realAuth
      ? 'Connexion réussie.'
      : 'DB/OAuth non configurés : session ouverte en Mode Démo local Portfolio-First.',
  });
  return attachSessionCookie(res, session);
}

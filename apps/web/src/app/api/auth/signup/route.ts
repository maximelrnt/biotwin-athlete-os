import { NextRequest, NextResponse } from 'next/server';
import {
  validateDisplayName,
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
    displayName?: string;
    email?: string;
    password?: string;
  };
  const nameErr = validateDisplayName(body.displayName ?? '');
  const emailErr = validateEmail(body.email ?? '');
  const pwdErr = validatePassword(body.password ?? '', true);
  if (nameErr || emailErr || pwdErr) {
    return NextResponse.json({ ok: false, message: nameErr ?? emailErr ?? pwdErr }, { status: 400 });
  }

  const realAuth = isRealAuthConfigured();
  const email = (body.email ?? '').trim().toLowerCase();
  const session = {
    ...buildDemoSession(),
    mode: realAuth ? ('AUTH' as const) : ('DEMO' as const),
    authProviderConfigured: realAuth,
    email,
    displayName: (body.displayName ?? '').trim(),
    onboardingComplete: false,
  };

  const res = NextResponse.json({
    ok: true,
    session,
    redirectTo: '/onboarding',
    message: realAuth
      ? 'Compte créé. Finalise ton profil en 3 étapes.'
      : 'Mode Démo actif (aucune DB configurée). Poursuite vers l’onboarding.',
  });
  return attachSessionCookie(res, session);
}

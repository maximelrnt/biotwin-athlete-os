import { NextResponse } from 'next/server';
import { attachSessionCookie, buildDemoSession } from '../../../../modules/auth/infrastructure/serverSession';

export async function POST() {
  const session = buildDemoSession();
  const res = NextResponse.json({
    ok: true,
    session,
    redirectTo: '/app?demo=1',
    message: 'Accès Invité Démo Portfolio activé (profil Triathlon 70.3).',
  });
  return attachSessionCookie(res, session);
}

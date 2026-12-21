import { NextRequest, NextResponse } from 'next/server';
import {
  buildDemoSession,
  isRealAuthConfigured,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from '../../../../modules/auth/infrastructure/serverSession';

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);
  if (session) {
    return NextResponse.json({ ok: true, session, message: 'Session active.' });
  }
  return NextResponse.json({
    ok: true,
    session: {
      ...buildDemoSession(),
      authenticated: false,
      authProviderConfigured: isRealAuthConfigured(),
    },
    message: 'Mode démo disponible sans configuration DB/OAuth.',
  });
}

import { NextResponse } from 'next/server';
import { clearSessionCookie } from '../../../../modules/auth/infrastructure/serverSession';

export async function POST() {
  const res = NextResponse.json({ ok: true, redirectTo: '/', message: 'Session fermée.' });
  return clearSessionCookie(res);
}

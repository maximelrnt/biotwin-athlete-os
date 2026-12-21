import { NextRequest, NextResponse } from 'next/server';
import { validateEmail } from '../../../../modules/auth/domain/authValidation';

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { email?: string };
  const err = validateEmail(body.email ?? '');
  if (err) {
    return NextResponse.json({ ok: false, message: err }, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    message:
      'Si un compte correspond à cette adresse, un lien de réinitialisation a été envoyé (simulation en mode démo).',
  });
}

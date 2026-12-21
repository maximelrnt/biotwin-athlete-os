'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuthSession } from '../../application/hooks/useAuthSession';
import { validateEmail } from '../../domain/authValidation';

export function ResetPasswordCard() {
  const { busy, feedback, resetPassword } = useAuthSession();
  const [email, setEmail] = useState('');
  const [clientErr, setClientErr] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setClientErr(err);
      return;
    }
    setClientErr(null);
    await resetPassword(email);
  };

  return (
    <section data-bt-layer="ResetPasswordCard" data-bt-agent="ShellAgent" className="bt-card space-y-5 rounded-3xl p-6 sm:p-8">
      <div className="space-y-1.5">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>
          Récupération d&apos;accès
        </span>
        <h1 className="font-serif-editorial text-4xl" style={{ color: 'var(--bt-text)' }}>
          Mot de passe oublié
        </h1>
        <p className="text-xs" style={{ color: 'var(--bt-muted)' }}>
          Entre ton email pour recevoir les instructions (réponse neutre sécurisée anti-énumération).
        </p>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4" noValidate>
        <label className="block space-y-1 text-xs" style={{ color: 'var(--bt-muted)' }}>
          Adresse email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="athlete@exemple.fr"
            className="min-h-[44px] w-full rounded-xl border px-3.5 text-sm outline-none"
            style={{ background: 'var(--bt-surface-strong)', borderColor: 'var(--bt-border)', color: 'var(--bt-text)' }}
          />
        </label>

        {clientErr && <p className="text-xs" style={{ color: 'var(--bt-danger)' }}>{clientErr}</p>}
        {feedback && (
          <p className="rounded-xl border px-3 py-2 text-xs" style={{ borderColor: feedback.ok ? 'var(--bt-accent-2)' : 'var(--bt-danger)', color: feedback.ok ? 'var(--bt-accent-2)' : 'var(--bt-danger)' }}>
            {feedback.message}
          </p>
        )}

        <button type="submit" disabled={busy} className="min-h-[46px] w-full rounded-full text-xs font-bold" style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}>
          {busy ? 'Envoi…' : 'Envoyer le lien'}
        </button>
      </form>

      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--bt-muted)' }}>
        <Link href="/login" className="hover:underline" style={{ color: 'var(--bt-accent)' }}>
          ← Retour à la connexion
        </Link>
        <Link href="/app?demo=1" className="hover:underline">
          Accès Démo
        </Link>
      </div>
    </section>
  );
}

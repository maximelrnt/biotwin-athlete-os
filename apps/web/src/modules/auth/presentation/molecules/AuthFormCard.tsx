'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthSession } from '../../application/hooks/useAuthSession';
import { validateDisplayName, validateEmail, validatePassword } from '../../domain/authValidation';

interface AuthFormCardProps {
  mode: 'LOGIN' | 'SIGNUP';
}

export function AuthFormCard({ mode }: AuthFormCardProps) {
  const router = useRouter();
  const { busy, feedback, login, signup, enterDemoMode } = useAuthSession();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clientErr, setClientErr] = useState<string | null>(null);
  const isSignup = mode === 'SIGNUP';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = (isSignup ? validateDisplayName(displayName) : null) ?? validateEmail(email) ?? validatePassword(password, isSignup);
    if (err) { setClientErr(err); return; }
    setClientErr(null);
    const res = isSignup ? await signup(displayName, email, password) : await login(email, password);
    if (res.ok && res.redirectTo) router.push(res.redirectTo);
  };

  const handleDemo = async () => {
    const res = await enterDemoMode();
    if (res.ok) router.push('/app?demo=1');
  };

  const inputStyle = { background: 'var(--bt-surface-strong)', borderColor: 'var(--bt-border)', color: 'var(--bt-text)' };

  return (
    <section data-bt-layer="AuthFormCard" data-bt-agent="ShellAgent" className="bt-card space-y-5 rounded-3xl p-6 sm:p-8">
      <div className="space-y-1.5">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>
          {isSignup ? 'Créer un compte' : 'Connexion'}
        </span>
        <h1 className="font-serif-editorial text-4xl" style={{ color: 'var(--bt-text)' }}>
          {isSignup ? 'Rejoins BioTwin OS' : 'Bon retour parmi nous'}
        </h1>
        <p className="text-xs" style={{ color: 'var(--bt-muted)' }}>
          Sans DB/OAuth configurés, l&apos;accès bascule automatiquement en Mode Démo Portfolio.
        </p>
      </div>

      <button type="button" onClick={() => void handleDemo()} disabled={busy}
        className="flex min-h-[46px] w-full items-center justify-center rounded-full px-4 text-xs font-bold transition hover:opacity-90 disabled:opacity-50"
        style={{ background: 'linear-gradient(135deg, var(--bt-accent), var(--bt-accent-2))', color: 'var(--bt-bg)' }}>
        Accès Invité / Démo Portfolio →
      </button>

      <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest" style={{ color: 'var(--bt-muted)' }}>
        <span className="h-px flex-1" style={{ background: 'var(--bt-border)' }} />
        ou par email
        <span className="h-px flex-1" style={{ background: 'var(--bt-border)' }} />
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5" noValidate>
        {isSignup && (
          <label className="block space-y-1 text-xs" style={{ color: 'var(--bt-muted)' }}>
            Prénom ou pseudo
            <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="min-h-[44px] w-full rounded-xl border px-3.5 text-sm outline-none" style={inputStyle} placeholder="Ex. Alex" />
          </label>
        )}
        <label className="block space-y-1 text-xs" style={{ color: 'var(--bt-muted)' }}>
          Adresse email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-[44px] w-full rounded-xl border px-3.5 text-sm outline-none" style={inputStyle} placeholder="athlete@exemple.fr" />
        </label>
        <label className="block space-y-1 text-xs" style={{ color: 'var(--bt-muted)' }}>
          Mot de passe
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="min-h-[44px] w-full rounded-xl border px-3.5 text-sm outline-none" style={inputStyle} placeholder={isSignup ? '8 caractères minimum' : '••••••••'} />
        </label>

        {(clientErr || (feedback && !feedback.ok)) && (
          <p className="rounded-xl border px-3 py-2 text-xs" style={{ borderColor: 'var(--bt-danger)', color: 'var(--bt-danger)' }}>
            {clientErr ?? feedback?.message}
          </p>
        )}
        {feedback?.ok && (
          <p className="rounded-xl border px-3 py-2 text-xs" style={{ borderColor: 'var(--bt-accent-2)', color: 'var(--bt-accent-2)' }}>
            {feedback.message}
          </p>
        )}
        <button type="submit" disabled={busy} className="bt-card-strong min-h-[46px] w-full rounded-full text-xs font-bold transition hover:opacity-85 disabled:opacity-50" style={{ color: 'var(--bt-text)' }}>
          {busy ? 'Traitement…' : isSignup ? 'Créer mon compte' : 'Se connecter'}
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--bt-muted)' }}>
        <Link href={isSignup ? '/login' : '/signup'} className="underline-offset-4 hover:underline" style={{ color: 'var(--bt-accent)' }}>
          {isSignup ? 'Déjà inscrit ? Connexion' : 'Créer un compte'}
        </Link>
        {!isSignup && <Link href="/reset-password" className="underline-offset-4 hover:underline">Mot de passe oublié ?</Link>}
      </div>
    </section>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return 'Adresse email invalide.';
  }
  return null;
}

export function validatePassword(raw: string, requireStrong: boolean): string | null {
  if (!raw || raw.length < (requireStrong ? 8 : 1)) {
    return requireStrong
      ? 'Le mot de passe doit contenir au moins 8 caractères.'
      : 'Mot de passe requis.';
  }
  if (raw.length > 128) return 'Mot de passe trop long.';
  return null;
}

export function validateDisplayName(raw: string): string | null {
  const clean = raw.trim();
  if (clean.length < 2 || clean.length > 60) {
    return 'Indique un prénom ou pseudo (2 à 60 caractères).';
  }
  return null;
}

export function sanitizeRedirectPath(raw: string | null | undefined, fallback = '/app'): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  return trimmed;
}

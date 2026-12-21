export interface GlobalSiteTabDto {
  href: string;
  matchPath: string;
  label: string;
  hint: string;
}

export const GLOBAL_SITE_TABS: readonly GlobalSiteTabDto[] = [
  { href: '/', matchPath: '/', label: 'Accueil', hint: 'Page de garde interactive' },
  { href: '/app?demo=1', matchPath: '/app', label: 'App OS', hint: 'Cockpit & 8 modules' },
  { href: '/showcase', matchPath: '/showcase', label: 'Étude de cas', hint: 'Architecture & démos' },
  { href: '/onboarding', matchPath: '/onboarding', label: 'Onboarding', hint: 'Configuration guidée' },
  { href: '/login', matchPath: '/login', label: 'Connexion', hint: 'Compte & accès invité' },
] as const;

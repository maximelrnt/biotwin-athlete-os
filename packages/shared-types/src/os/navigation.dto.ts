export type OsModuleId =
  | 'HOME'
  | 'HEALTH'
  | 'ANALYTICS'
  | 'WORKOUTS'
  | 'RACE_PLAN'
  | 'FUELING_HABITS'
  | 'BRAIN'
  | 'CONNECTIONS_FUSION';

export interface OsNavItemDto {
  id: OsModuleId;
  label: string;
  shortLabel: string;
  hint: string;
}

export const OS_NAV_ITEMS: readonly OsNavItemDto[] = [
  { id: 'HOME', label: 'Accueil', shortLabel: 'OS', hint: 'Cockpit & Jumeau 3D' },
  { id: 'HEALTH', label: 'Santé', shortLabel: 'Santé', hint: 'VO2, Sommeil & Prédicteur' },
  { id: 'ANALYTICS', label: 'Analytics', shortLabel: 'Pro', hint: 'PMC, ACWR, Radar & Météo' },
  { id: 'WORKOUTS', label: 'Séances', shortLabel: 'LED', hint: 'Intervalles Dot-Matrix LED' },
  { id: 'RACE_PLAN', label: 'Plan Course', shortLabel: 'Plan', hint: 'Macrocycle 27 semaines' },
  { id: 'FUELING_HABITS', label: 'Nutrition', shortLabel: 'Fuel', hint: 'Fuel Rule, Habitudes & Lettre' },
  { id: 'BRAIN', label: 'Cerveau', shortLabel: 'Brain', hint: 'Graphe causal & Coach' },
  { id: 'CONNECTIONS_FUSION', label: 'Sources', shortLabel: 'Sync', hint: 'Connexions & Fusion' },
] as const;

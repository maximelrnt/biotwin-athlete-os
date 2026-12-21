import type { AnatomicalLoadDto, OsModuleId } from '@biotwin/shared-types';

export interface LandingModuleItem {
  id: OsModuleId;
  tag: string;
  title: string;
  benefit: string;
  metricPreview: string;
}

export const HERO_DEMO_LOAD: AnatomicalLoadDto = {
  pulseHz: 0.82,
  restingHrBpm: 49,
  regions: [
    { regionId: 'HEAD_CNS', label: 'SNC / Récupération', fatigueRatio: 0.24, status: 'FRAIS', recommendation: 'VFC stable : prêt pour la qualité.' },
    { regionId: 'CARDIO_THORAX', label: 'Système Cardio', fatigueRatio: 0.48, status: 'ACTIF', recommendation: 'Charge aérobie bien assimilée.' },
    { regionId: 'CORE', label: 'Gainage / Tronc', fatigueRatio: 0.30, status: 'FRAIS', recommendation: 'Stabilité posturale optimale.' },
    { regionId: 'UPPER_BODY', label: 'Haut du corps', fatigueRatio: 0.22, status: 'FRAIS', recommendation: 'Disponible pour la natation.' },
    { regionId: 'QUADS_GLUTES', label: 'Quadriceps & Fessiers', fatigueRatio: 0.64, status: 'ACTIF', recommendation: 'Sortie vélo en cours d’absorption.' },
    { regionId: 'CALVES_HAMSTRINGS', label: 'Mollets & Ischios', fatigueRatio: 0.76, status: 'SURCHARGE', recommendation: 'Alléger la piste 24 h.' },
  ],
};

export const LANDING_MODULES: readonly LandingModuleItem[] = [
  { id: 'HOME', tag: '01 · Cockpit', title: 'Jumeau 3D Multi-Couches', benefit: 'Explore ta fatigue réelle sur 5 calques anatomiques (Holo, Mesh, Muscle, Cardio, Neuro).', metricPreview: '49 bpm · 0.82 Hz' },
  { id: 'HEALTH', tag: '02 · Santé', title: 'Health Bento & VO2max', benefit: 'Sommeil 7 nuits, stress quotidien, Body Battery et prédictions de course 5 km → 70.3.', metricPreview: 'VO2 59.4 · +12 pts' },
  { id: 'ANALYTICS', tag: '03 · Science', title: 'Analytics Pro SVG', benefit: 'PMC CTL/ATL/TSB, ACWR, monotonie, radar 6 axes, dérive point de rosée et météo 7 j.', metricPreview: 'ACWR 1.04 · R² 0.79' },
  { id: 'WORKOUTS', tag: '04 · Exécution', title: 'Carte LED Dot-Matrix', benefit: 'Un écran tactile haute visibilité pensé pour la piste et la validation de tes intervalles.', metricPreview: "4'12 /km · ✓ 1..6" },
  { id: 'RACE_PLAN', tag: '05 · Objectif', title: 'THE BLOCK · 27 Semaines', benefit: 'Macrocycle Base / Build / Peak / Taper, semaine LUN–DIM et zones testées éditables.', metricPreview: 'W7 / 27 · 70.3' },
  { id: 'FUELING_HABITS', tag: '06 · Quotidien', title: 'Fueling, Habitudes & Lettre', benefit: 'Règle glucidique 30→90 g/h, impact de chaque routine sur ta VFC et bilan éditorial.', metricPreview: '90 g/h · +5.2 ms' },
  { id: 'BRAIN', tag: '07 · Mémoire', title: 'Athlete Brain Graph', benefit: 'Graphe causal interactif reliant séances, alertes VFC, habitudes et coach hors-ligne.', metricPreview: '11 nœuds · SQLite' },
  { id: 'CONNECTIONS_FUSION', tag: '08 · Sources', title: 'Hub 8 Apps & Fusion', benefit: 'Connecte Strava, Garmin, Oura, WHOOP, Apple Santé, Polar, COROS et Zwift sans doublon.', metricPreview: '8 sources · 0 doublon' },
] as const;

export interface ValueRow {
  feature: string;
  free: string;
  pro: string;
}

export const VALUE_TIERS: readonly ValueRow[] = [
  { feature: 'Mode Démo 1 clic (profil Triathlon 70.3)', free: 'Inclus', pro: 'Inclus' },
  { feature: 'Hub 8 sources & déduplication SQLite WAL', free: 'Inclus', pro: 'Inclus' },
  { feature: '5 thèmes live & Jumeau 3D (Holo / Mesh)', free: 'Inclus', pro: '5 calques complets' },
  { feature: 'Analytics Pro (PMC, ACWR, Dew Point, Météo)', free: 'Aperçu 30 j', pro: 'Illimité + export' },
  { feature: 'Macrocycle 27 semaines & Simulateur de charge', free: 'Plan standard', pro: 'Personnalisation complète' },
  { feature: 'Lettre hebdomadaire & corrélations Habitudes → VFC', free: 'Dernière semaine', pro: 'Archives complètes' },
] as const;

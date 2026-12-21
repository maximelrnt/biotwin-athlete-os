export interface ModulePreviewMeta {
  title: string;
  subtitle: string;
  sprintTag: string;
}

export const MODULE_PREVIEWS: Record<string, ModulePreviewMeta> = {
  HEALTH: {
    title: "Ton corps s'adapte",
    subtitle: 'VO2max, âge physiologique, sommeil 7 nuits et prédicteur de course.',
    sprintTag: 'Sprint 2 · D04',
  },
  ANALYTICS: {
    title: 'Analytics d’endurance pro',
    subtitle: 'PMC CTL/ATL/TSB, ACWR, Radar 6 axes, Dew Point et fenêtres météo.',
    sprintTag: 'Sprint 3 · D05-D06',
  },
  WORKOUTS: {
    title: 'Compagnon Dot-Matrix LED',
    subtitle: 'Intervalles tactiles terracotta, allure cible et validation étape par étape.',
    sprintTag: 'Sprint 5 · D10',
  },
  RACE_PLAN: {
    title: 'THE BLOCK · 27 semaines',
    subtitle: 'Macrocycle Triathlon 70.3, semaines LUN–DIM et zones testées éditables.',
    sprintTag: 'Sprint 5 · D09-D10',
  },
  FUELING_HABITS: {
    title: 'Nutrition, Habitudes & Lettre',
    subtitle: 'Fuel Rule 30→90 g/h, corrélation Habitude → VFC et lettre hebdomadaire.',
    sprintTag: 'Sprint 6 · D11-D12',
  },
  BRAIN: {
    title: 'Athlete Brain Graph',
    subtitle: 'Graphe causal force-directed et moteur de requête coach local.',
    sprintTag: 'Sprint 7 · D13',
  },
};

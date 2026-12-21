import type { AthleteBrainDto, LifestyleOverviewDto, RacePlanOverviewDto } from '@biotwin/shared-types';

export function buildDemoRacePlan(): RacePlanOverviewDto {
  const steps = [1, 2, 3, 4, 5, 6].map((n) => ({ stepNumber: n, label: `1000 m #${n}`, targetPace: "4'05/km", completed: n <= 3 }));
  return {
    goalId: 'goal-70-3', goalName: 'Sub-5:00 · Triathlon 70.3', raceDate: '2027-05-09', currentWeek: 7, totalWeeks: 27, retestWeeks: [4, 10, 16],
    phases: [
      { phaseKey: 'BASE', label: 'Base Aérobie', startWeek: 1, endWeek: 9, focus: 'Volume Z2', accentHex: '#38bdf8' },
      { phaseKey: 'BUILD', label: 'Build Spécifique', startWeek: 10, endWeek: 19, focus: 'Seuil & FTP', accentHex: '#f97316' },
      { phaseKey: 'PEAK', label: 'Peak Race', startWeek: 20, endWeek: 25, focus: 'Allure 70.3', accentHex: '#e11d48' },
      { phaseKey: 'TAPER', label: 'Affûtage', startWeek: 26, endWeek: 27, focus: 'Fraîcheur', accentHex: '#34d399' },
    ],
    weeklySessions: [
      { id: 'sess-mon-swim', weekNumber: 7, weekdayIndex: 0, weekdayLabel: 'LUN', sport: 'SWIM', title: 'Natation Technique', subtitle: '2 400 m CSS', durationMin: 50, targetPaceLabel: "1'52/100m", plannedTrimp: 58, status: 'DONE', steps: [] },
      { id: 'sess-tue-run', weekNumber: 7, weekdayIndex: 1, weekdayLabel: 'MAR', sport: 'RUN', title: 'Seuil Piste · 6 × 1000 m', subtitle: 'Récup 90 s trot', durationMin: 65, targetPaceLabel: "4'12/km", plannedTrimp: 112, status: 'PLANNED', steps },
      { id: 'sess-wed-bike', weekNumber: 7, weekdayIndex: 2, weekdayLabel: 'MER', sport: 'BIKE', title: 'Sweet Spot HT', subtitle: '3 × 15 min @ 90% FTP', durationMin: 75, targetPaceLabel: '204 W', plannedTrimp: 94, status: 'PLANNED', steps: [] },
      { id: 'sess-thu-str', weekNumber: 7, weekdayIndex: 3, weekdayLabel: 'JEU', sport: 'STRENGTH', title: 'Renfo & Mobilité', subtitle: 'Gainage & ischios', durationMin: 45, targetPaceLabel: 'RPE 6', plannedTrimp: 42, status: 'PLANNED', steps: [] },
      { id: 'sess-fri-swim', weekNumber: 7, weekdayIndex: 4, weekdayLabel: 'VEN', sport: 'SWIM', title: 'Aérobie Continue', subtitle: '3 000 m', durationMin: 60, targetPaceLabel: "1'55/100m", plannedTrimp: 68, status: 'PLANNED', steps: [] },
      { id: 'sess-sat-brick', weekNumber: 7, weekdayIndex: 5, weekdayLabel: 'SAM', sport: 'BRICK', title: 'Sortie Longue + Brick', subtitle: '3 h vélo + 25 min CAP', durationMin: 205, targetPaceLabel: "4'28/km", plannedTrimp: 195, status: 'PLANNED', steps: [] },
      { id: 'sess-sun-rest', weekNumber: 7, weekdayIndex: 6, weekdayLabel: 'DIM', sport: 'REST', title: 'Récupération Active', subtitle: 'Marche & sauna', durationMin: 30, targetPaceLabel: 'Z1', plannedTrimp: 12, status: 'PLANNED', steps: [] },
    ],
    testedZones: { ftpWatts: 226, thresholdPaceLabel: "4'12/km", thresholdHrBpm: 167, cssSwimLabel: "1'52/100m", updatedAt: new Date().toISOString() },
    loadMixPct: { swim: 22, bike: 40, run: 28, strength: 10 },
  };
}

export function buildDemoLifestyle(): LifestyleOverviewDto {
  return {
    nutrition: {
      date: new Date().toISOString().slice(0, 10), proteinGrams: 212, proteinTargetGrams: 195, carbsGrams: 340, carbsTargetGrams: 380, hydrationGlasses: 6, hydrationTargetGlasses: 8,
      fuelRule: { sessionDurationMin: 135, carbsPerHourGrams: 90, label: '60 → 90 g/h · Dual-source 2:1', dualSource: true, sodiumMgPerHour: 750, rationale: 'Sortie longue 70.3 : ratio glucose/fructose 2:1 pour maximiser l’absorption.' },
    },
    habits: [
      { habitId: 'hab-hydration', label: 'Hydratation 8 verres', category: 'HYDRATION', completedToday: true, streakDays: 9, hrvDeltaMs: 2.4 },
      { habitId: 'hab-magnesium', label: 'Magnésium bisglycinate', category: 'NUTRITION', completedToday: true, streakDays: 12, hrvDeltaMs: 3.1 },
      { habitId: 'hab-mobility', label: 'Mobilité 10 min', category: 'RECOVERY', completedToday: false, streakDays: 4, hrvDeltaMs: 2.8 },
      { habitId: 'hab-sleep', label: 'Coucher avant 22h45', category: 'SLEEP', completedToday: true, streakDays: 6, hrvDeltaMs: 5.2 },
    ],
    lifeBalance: [
      { axis: 'SLEEP', label: 'Sommeil', score: 88, colorHex: '#a78bfa' },
      { axis: 'CHARGE', label: 'Charge', score: 78, colorHex: '#f97316' },
      { axis: 'NUTRITION', label: 'Nutrition', score: 89, colorHex: '#34d399' },
      { axis: 'RECOVERY', label: 'Récupération', score: 76, colorHex: '#38bdf8' },
      { axis: 'DISCIPLINE', label: 'Discipline', score: 86, colorHex: '#f472b6' },
    ],
    weeklyLetter: {
      title: 'Ta Semaine, en Une Lettre',
      salutation: 'Cher athlète,',
      paragraphs: [
        "J'ai observé ta physiologie cette semaine. Ta VFC nocturne s'établit à 71.0 ms avec un Readiness à +8.4 et un ratio ACWR à 1.04.",
        "Tu entres dans une fenêtre de fraîcheur favorable : la charge accumulée se transforme en adaptation.",
        "Ta routine « Coucher avant 22h45 » reste ton meilleur levier autonome (+5.2 ms de VFC le lendemain).",
      ],
      signature: '— Ton Jumeau Physiologique BioTwin (Mode Démo Vercel)',
      generatedAt: new Date().toISOString(),
    },
  };
}

export function buildDemoBrain(): AthleteBrainDto {
  return {
    nodes: [
      { id: 'goal-main', label: 'Sub-5:00 · 70.3', kind: 'RACE_MILESTONE', weight: 1.0, detail: 'Objectif principal 27 semaines' },
      { id: 'hrv-state', label: 'VFC 71 ms', kind: 'HRV_ALERT', weight: 0.92, detail: 'Readiness +8.4' },
      { id: 'load-acwr', label: 'ACWR 1.04', kind: 'WORKOUT', weight: 0.85, detail: 'Zone optimale' },
      { id: 'w-threshold', label: 'Seuil 6×1000m', kind: 'WORKOUT', weight: 0.78, detail: "Mardi · 4'05/km" },
      { id: 'hab-sleep', label: 'Coucher 22h45', kind: 'HABIT', weight: 0.7, detail: '+5.2 ms VFC' },
      { id: 'note-1', label: 'Glucides 75 g/h', kind: 'NOTE', weight: 0.58, detail: 'Bonne tolérance vélo' },
    ],
    edges: [
      { source: 'load-acwr', target: 'hrv-state', relation: 'impacte', strength: 0.9 },
      { source: 'hrv-state', target: 'goal-main', relation: 'conditionne', strength: 0.85 },
      { source: 'w-threshold', target: 'load-acwr', relation: 'alimente', strength: 0.75 },
      { source: 'hab-sleep', target: 'hrv-state', relation: 'améliore', strength: 0.75 },
      { source: 'note-1', target: 'goal-main', relation: 'mémoire', strength: 0.6 },
    ],
    notes: [
      { id: 'note-1', content: 'Excellente tolérance aux glucides à 75 g/h sur la sortie longue vélo.', createdAt: new Date().toISOString() },
      { id: 'note-2', content: 'Coucher avant 22h45 fait remonter ma VFC rMSSD de +5 ms le lendemain.', createdAt: new Date().toISOString() },
    ],
  };
}

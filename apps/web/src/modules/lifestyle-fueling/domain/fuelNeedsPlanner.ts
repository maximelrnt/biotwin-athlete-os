import type { FuelingProtocolDto } from '@biotwin/shared-types';

export type FuelSessionTypeId = 'REST' | 'EASY_Z2' | 'THRESHOLD' | 'LONG' | 'RACE_BRICK';
export type PrepPhaseId = 'BASE' | 'BUILD' | 'PEAK' | 'TAPER';

export interface FuelPersonalProfile {
  weightKg: number;
  weeklyHours: number;
  prepPhase: PrepPhaseId;
  sessionType: FuelSessionTypeId;
  sessionMinutes: number;
}

export const DEFAULT_FUEL_PROFILE: FuelPersonalProfile = {
  weightKg: 70,
  weeklyHours: 9,
  prepPhase: 'BUILD',
  sessionType: 'THRESHOLD',
  sessionMinutes: 75,
};

export const FUEL_SESSION_OPTIONS: readonly { id: FuelSessionTypeId; label: string; carbsPerKg: number; kcalPerMin: number; defaultMin: number }[] = [
  { id: 'REST', label: 'Repos', carbsPerKg: 3.4, kcalPerMin: 0, defaultMin: 0 },
  { id: 'EASY_Z2', label: 'Footing Z2', carbsPerKg: 4.8, kcalPerMin: 9.5, defaultMin: 60 },
  { id: 'THRESHOLD', label: 'Seuil / Qualité', carbsPerKg: 6.0, kcalPerMin: 12.0, defaultMin: 75 },
  { id: 'LONG', label: 'Sortie longue', carbsPerKg: 7.4, kcalPerMin: 10.8, defaultMin: 135 },
  { id: 'RACE_BRICK', label: 'Brick / Course', carbsPerKg: 8.6, kcalPerMin: 13.0, defaultMin: 180 },
] as const;

export const PREP_PHASE_OPTIONS: readonly { id: PrepPhaseId; label: string; carbMult: number; proteinPerKg: number }[] = [
  { id: 'BASE', label: 'Base', carbMult: 0.94, proteinPerKg: 1.65 },
  { id: 'BUILD', label: 'Build', carbMult: 1.04, proteinPerKg: 1.85 },
  { id: 'PEAK', label: 'Peak', carbMult: 1.12, proteinPerKg: 1.9 },
  { id: 'TAPER', label: 'Affûtage', carbMult: 1.18, proteinPerKg: 1.55 },
] as const;

export interface CalculatedFuelPlan {
  proteinTargetGrams: number;
  carbsTargetGrams: number;
  fatsTargetGrams: number;
  dailyKcal: number;
  weeklyKcalEst: number;
  hydrationTargetGlasses: number;
  fuelRule: FuelingProtocolDto;
}

export function calculateFuelPlan(profile: FuelPersonalProfile): CalculatedFuelPlan {
  const weight = Math.max(45, Math.min(125, profile.weightKg));
  const sess = FUEL_SESSION_OPTIONS.find((s) => s.id === profile.sessionType) ?? FUEL_SESSION_OPTIONS[2];
  const phase = PREP_PHASE_OPTIONS.find((p) => p.id === profile.prepPhase) ?? PREP_PHASE_OPTIONS[1];
  const minutes = profile.sessionType === 'REST' ? 0 : Math.max(20, Math.min(300, profile.sessionMinutes));
  const weeklyBonus = Math.min(1.15, Math.max(0.88, 0.88 + (profile.weeklyHours / 20) * 0.27));

  const proteinTargetGrams = Math.round(weight * phase.proteinPerKg);
  const carbsTargetGrams = Math.round(weight * sess.carbsPerKg * phase.carbMult * weeklyBonus);
  const fatsTargetGrams = Math.round(weight * (profile.prepPhase === 'TAPER' ? 0.8 : 1.0));
  const dailyKcal = Math.round(proteinTargetGrams * 4 + carbsTargetGrams * 4 + fatsTargetGrams * 9);

  const bmr = weight * 24;
  const weeklyKcalEst = Math.round(bmr * 7 * 1.2 + profile.weeklyHours * 620 * phase.carbMult);
  const hydrationTargetGlasses = Math.max(7, Math.min(14, Math.round(8 + minutes / 45)));

  const dualSource = minutes >= 90 || profile.sessionType === 'RACE_BRICK';
  const carbsPerHourGrams = minutes === 0 ? 0 : minutes < 50 ? 30 : minutes < 90 ? 55 : profile.sessionType === 'RACE_BRICK' ? 90 : 75;
  const sodiumMgPerHour = minutes === 0 ? 0 : dualSource ? 700 : 450;
  const label = minutes === 0
    ? 'Journée récupération · Glucides modérés'
    : `${sess.label} (${minutes} min) · ${carbsPerHourGrams} g/h`;
  const rationale = minutes === 0
    ? `Phase ${phase.label} (${profile.weeklyHours} h/sem) : reconstitue le glycogène progressivement sans excès.`
    : dualSource
      ? `Séance longue en phase ${phase.label} : ratio 2:1 glucose/fructose recommandé pour absorber ${carbsPerHourGrams} g/h sans inconfort digestif.`
      : `Apport mono-source simple (${carbsPerHourGrams} g/h) suffisant pour soutenir l'intensité de la séance ${sess.label.toLowerCase()}.`;

  return {
    proteinTargetGrams,
    carbsTargetGrams,
    fatsTargetGrams,
    dailyKcal,
    weeklyKcalEst,
    hydrationTargetGlasses,
    fuelRule: {
      label,
      dualSource,
      carbsPerHourGrams,
      sodiumMgPerHour,
      sessionDurationMin: minutes,
      rationale,
    },
  };
}

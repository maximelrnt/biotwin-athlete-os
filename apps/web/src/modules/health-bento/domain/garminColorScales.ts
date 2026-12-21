export interface GarminZoneMeta {
  zoneId: string;
  label: string;
  color: string;
  index: number;
}

export const GARMIN_VO2_SEGMENTS: readonly { label: string; color: string }[] = [
  { label: 'Faible', color: 'rgb(239, 68, 68)' },
  { label: 'Moyen', color: 'rgb(249, 115, 22)' },
  { label: 'Bon', color: 'rgb(34, 197, 94)' },
  { label: 'Excellent', color: 'rgb(59, 130, 246)' },
  { label: 'Supérieur', color: 'rgb(168, 85, 247)' },
] as const;

export const GARMIN_HR_SEGMENTS: readonly { zone: string; label: string; color: string }[] = [
  { zone: 'Z1', label: 'Récup.', color: 'rgb(148, 163, 184)' },
  { zone: 'Z2', label: 'Endurance', color: 'rgb(59, 130, 246)' },
  { zone: 'Z3', label: 'Aérobie', color: 'rgb(34, 197, 94)' },
  { zone: 'Z4', label: 'Seuil', color: 'rgb(249, 115, 22)' },
  { zone: 'Z5', label: 'Max', color: 'rgb(239, 68, 68)' },
] as const;

export function getGarminVo2MaxZone(vo2: number): GarminZoneMeta {
  if (vo2 >= 56) return { zoneId: 'SUPERIOR', label: 'Supérieur', color: GARMIN_VO2_SEGMENTS[4].color, index: 4 };
  if (vo2 >= 50) return { zoneId: 'EXCELLENT', label: 'Excellent', color: GARMIN_VO2_SEGMENTS[3].color, index: 3 };
  if (vo2 >= 44) return { zoneId: 'GOOD', label: 'Bon', color: GARMIN_VO2_SEGMENTS[2].color, index: 2 };
  if (vo2 >= 38) return { zoneId: 'FAIR', label: 'Moyen', color: GARMIN_VO2_SEGMENTS[1].color, index: 1 };
  return { zoneId: 'POOR', label: 'Faible', color: GARMIN_VO2_SEGMENTS[0].color, index: 0 };
}

export function getGarminRestingHrZone(bpm: number): GarminZoneMeta {
  if (bpm <= 52) return { zoneId: 'ATHLETE', label: 'Athlète', color: 'rgb(59, 130, 246)', index: 0 };
  if (bpm <= 60) return { zoneId: 'GOOD', label: 'Bonne', color: 'rgb(34, 197, 94)', index: 1 };
  if (bpm <= 70) return { zoneId: 'NORMAL', label: 'Normale', color: 'rgb(249, 115, 22)', index: 2 };
  return { zoneId: 'HIGH', label: 'Élevée', color: 'rgb(239, 68, 68)', index: 3 };
}

export function getGarminHrZone(bpm: number, maxHr = 192): GarminZoneMeta {
  const pct = (bpm / Math.max(120, maxHr)) * 100;
  if (pct >= 90) return { zoneId: 'Z5', label: 'Z5 Max', color: GARMIN_HR_SEGMENTS[4].color, index: 4 };
  if (pct >= 80) return { zoneId: 'Z4', label: 'Z4 Seuil', color: GARMIN_HR_SEGMENTS[3].color, index: 3 };
  if (pct >= 70) return { zoneId: 'Z3', label: 'Z3 Aérobie', color: GARMIN_HR_SEGMENTS[2].color, index: 2 };
  if (pct >= 60) return { zoneId: 'Z2', label: 'Z2 Endurance', color: GARMIN_HR_SEGMENTS[1].color, index: 1 };
  return { zoneId: 'Z1', label: 'Z1 Récup.', color: GARMIN_HR_SEGMENTS[0].color, index: 0 };
}

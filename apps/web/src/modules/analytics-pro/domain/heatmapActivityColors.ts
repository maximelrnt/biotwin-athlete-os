import type { CalendarHeatmapDayDto, DoseResponsePointDto } from '@biotwin/shared-types';

export type HeatmapSportId = 'REST' | 'RUN' | 'BIKE' | 'SWIM' | 'HYBRID';

export interface HeatmapSportMeta {
  id: HeatmapSportId;
  label: string;
  color: string;
}

export const HEATMAP_SPORTS: readonly HeatmapSportMeta[] = [
  { id: 'REST', label: 'Repos', color: 'rgba(148, 163, 184, 0.22)' },
  { id: 'RUN', label: 'Course', color: 'rgb(249, 115, 22)' },
  { id: 'BIKE', label: 'Vélo', color: 'rgb(59, 130, 246)' },
  { id: 'SWIM', label: 'Natation', color: 'rgb(45, 212, 191)' },
  { id: 'HYBRID', label: 'Renfo / Multi', color: 'rgb(168, 85, 247)' },
] as const;

export function getSportMeta(id: HeatmapSportId): HeatmapSportMeta {
  return HEATMAP_SPORTS.find((s) => s.id === id) ?? HEATMAP_SPORTS[0];
}

function normalizeSportLabel(raw: string): HeatmapSportId {
  const s = raw.toUpperCase();
  if (s.includes('RUN') || s.includes('TRAIL') || s.includes('CAP') || s.includes('COURSE')) return 'RUN';
  if (s.includes('CYCL') || s.includes('BIKE') || s.includes('VELO') || s.includes('VÉLO') || s.includes('ZWIFT')) return 'BIKE';
  if (s.includes('SWIM') || s.includes('NAT')) return 'SWIM';
  return 'HYBRID';
}

export function resolveDaySport(
  day: CalendarHeatmapDayDto,
  sportByDate: Map<string, string>,
): HeatmapSportId {
  if (day.trimp <= 0 || day.intensityLevel === 0) return 'REST';
  const mapped = sportByDate.get(day.date);
  if (mapped) return normalizeSportLabel(mapped);
  // Deterministic athletic mix when date has no explicit sport label
  const hash = day.date.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  if (day.intensityLevel >= 4) return hash % 2 === 0 ? 'RUN' : 'BIKE';
  if (day.sessionCount >= 2) return 'HYBRID';
  const cycle: readonly HeatmapSportId[] = ['RUN', 'BIKE', 'SWIM', 'RUN', 'BIKE', 'HYBRID'];
  return cycle[hash % cycle.length];
}

export function buildSportByDateMap(points: DoseResponsePointDto[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const pt of points) {
    if (pt.sport) map.set(pt.date, pt.sport);
  }
  return map;
}

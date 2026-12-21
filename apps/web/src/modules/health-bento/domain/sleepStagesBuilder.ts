import type { SleepNightDto } from '@biotwin/shared-types';

export type SleepStageId = 'AWAKE' | 'REM' | 'LIGHT' | 'DEEP';

export interface HypnogramSegment {
  stage: SleepStageId;
  startMin: number;
  endMin: number;
}

export interface SleepNightBreakdown {
  night: SleepNightDto;
  totalMinutes: number;
  deepMin: number;
  remMin: number;
  lightMin: number;
  awakeMin: number;
  deepPct: number;
  remPct: number;
  lightPct: number;
  awakePct: number;
  efficiencyPct: number;
  cyclesCount: number;
  bedtimeLabel: string;
  midpointLabel: string;
  wakeLabel: string;
  segments: HypnogramSegment[];
}

export const SLEEP_STAGE_META: Record<SleepStageId, { label: string; short: string; color: string; target: string; benefit: string }> = {
  AWAKE: { label: 'Éveillé', short: 'Éveil', color: 'rgb(251, 113, 133)', target: '< 8 %', benefit: 'Micro-réveils nocturnes' },
  REM: { label: 'Paradoxal', short: 'REM', color: 'rgb(45, 212, 191)', target: '20–25 %', benefit: 'SNC, mémoire & créativité' },
  LIGHT: { label: 'Léger', short: 'Léger', color: 'rgb(96, 165, 250)', target: '45–55 %', benefit: 'Transition & récupération motrice' },
  DEEP: { label: 'Profond', short: 'Prof.', color: 'rgb(129, 140, 248)', target: '15–25 %', benefit: 'Réparation musculaire & GH' },
};

export function formatMinutesHm(min: number): string {
  const m = Math.max(0, Math.round(min));
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return h > 0 ? `${h}h${String(rem).padStart(2, '0')}` : `${rem}m`;
}

function formatClock(totalMinFromMidnight: number): string {
  const wrapped = ((Math.round(totalMinFromMidnight) % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, '0')}h${String(m).padStart(2, '0')}`;
}

export function buildSleepBreakdown(night: SleepNightDto): SleepNightBreakdown {
  const totalMinutes = Math.max(180, Math.round(night.durationHours * 60));
  const deepPct = Math.max(8, Math.min(34, Math.round(night.deepPct)));
  const remPct = Math.max(10, Math.min(32, Math.round(night.remPct)));
  const awakePct = Math.max(3, Math.min(12, Math.round(10 - (night.score - 60) * 0.14)));
  const lightPct = Math.max(25, 100 - deepPct - remPct - awakePct);

  const deepMin = Math.round((totalMinutes * deepPct) / 100);
  const remMin = Math.round((totalMinutes * remPct) / 100);
  const awakeMin = Math.round((totalMinutes * awakePct) / 100);
  const lightMin = Math.max(0, totalMinutes - deepMin - remMin - awakeMin);

  const efficiencyPct = Math.round(((totalMinutes - awakeMin) / totalMinutes) * 100);
  const cyclesCount = Math.max(3, Math.min(6, Math.round((totalMinutes - awakeMin) / 90)));

  // Bedtime derived deterministically around 22h45–23h35 from date hash
  const hash = night.date.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const bedtimeMin = 22 * 60 + 45 + (hash % 48);
  const wakeMin = bedtimeMin + totalMinutes;

  // Build physiologically faithful 90-min ultradian cycles (deep early, REM late)
  const segments: HypnogramSegment[] = [];
  let cursor = 0;
  const cycleLen = totalMinutes / cyclesCount;

  for (let c = 0; c < cyclesCount; c++) {
    const progress = c / Math.max(1, cyclesCount - 1);
    const deepW = Math.max(0.06, 0.34 * (1 - progress * 0.72));
    const remW = Math.max(0.1, 0.14 + progress * 0.24);
    const awakeW = c === 0 ? 0.04 : 0.05;
    const lightW = Math.max(0.25, 1 - deepW - remW - awakeW);

    const blocks: { stage: SleepStageId; dur: number }[] = [
      { stage: 'LIGHT', dur: cycleLen * (lightW * 0.55) },
      { stage: 'DEEP', dur: cycleLen * deepW },
      { stage: 'LIGHT', dur: cycleLen * (lightW * 0.45) },
      { stage: 'REM', dur: cycleLen * remW },
      { stage: 'AWAKE', dur: cycleLen * awakeW },
    ];
    for (const blk of blocks) {
      const end = Math.min(totalMinutes, cursor + blk.dur);
      if (end > cursor) segments.push({ stage: blk.stage, startMin: cursor, endMin: end });
      cursor = end;
    }
  }

  return {
    night, totalMinutes, deepMin, remMin, lightMin, awakeMin,
    deepPct, remPct, lightPct, awakePct, efficiencyPct, cyclesCount,
    bedtimeLabel: formatClock(bedtimeMin),
    midpointLabel: formatClock(bedtimeMin + totalMinutes / 2),
    wakeLabel: formatClock(wakeMin),
    segments,
  };
}

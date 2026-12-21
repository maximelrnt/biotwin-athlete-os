export type LoadMixGoalId = 'TRI_703' | 'MARATHON' | 'TEN_K' | 'TRAIL' | 'HYBRID';
export type LoadSportKey = 'bike' | 'run' | 'swim' | 'strength';

export interface LoadMixPct {
  swim: number;
  bike: number;
  run: number;
  strength: number;
}

export interface LoadMixGoalPreset {
  id: LoadMixGoalId;
  label: string;
  targetTrimp: number;
  recommendedMix: LoadMixPct;
}

export const SPORT_META: Record<LoadSportKey, { label: string; color: string }> = {
  bike: { label: 'Vélo', color: 'rgb(59, 130, 246)' },
  run: { label: 'Course', color: 'rgb(249, 115, 22)' },
  swim: { label: 'Natation', color: 'rgb(45, 212, 191)' },
  strength: { label: 'Renfo', color: 'rgb(168, 85, 247)' },
};

export const LOAD_MIX_GOALS: readonly LoadMixGoalPreset[] = [
  { id: 'TRI_703', label: '70.3', targetTrimp: 620, recommendedMix: { bike: 45, run: 30, swim: 18, strength: 7 } },
  { id: 'MARATHON', label: 'Marathon', targetTrimp: 560, recommendedMix: { bike: 10, run: 75, swim: 5, strength: 10 } },
  { id: 'TEN_K', label: '10 km', targetTrimp: 430, recommendedMix: { bike: 8, run: 72, swim: 5, strength: 15 } },
  { id: 'TRAIL', label: 'Trail', targetTrimp: 590, recommendedMix: { bike: 15, run: 65, swim: 2, strength: 18 } },
  { id: 'HYBRID', label: 'Hybride', targetTrimp: 380, recommendedMix: { bike: 25, run: 35, swim: 15, strength: 25 } },
] as const;

export function getGoalPreset(id: LoadMixGoalId): LoadMixGoalPreset {
  return LOAD_MIX_GOALS.find((g) => g.id === id) ?? LOAD_MIX_GOALS[0];
}

export function rebalanceMix(prev: LoadMixPct, key: LoadSportKey, nextRaw: number): LoadMixPct {
  const clamped = Math.max(0, Math.min(100, Math.round(nextRaw)));
  const others: LoadSportKey[] = (['bike', 'run', 'swim', 'strength'] as const).filter((k) => k !== key);
  const remaining = 100 - clamped;
  const currentOtherSum = others.reduce((acc, k) => acc + prev[k], 0);
  const next: LoadMixPct = { ...prev, [key]: clamped };

  let allocated = clamped;
  others.forEach((k, idx) => {
    if (idx === others.length - 1) {
      next[k] = Math.max(0, 100 - allocated);
    } else {
      const share = currentOtherSum > 0 ? Math.round((prev[k] / currentOtherSum) * remaining) : Math.round(remaining / others.length);
      next[k] = share;
      allocated += share;
    }
  });
  return next;
}

export interface LoadMixEvaluation {
  score: number;
  grade: 'OPTIMAL' | 'SOLIDE' | 'AJUSTER' | 'RISQUE';
  color: string;
  advice: string;
}

export function evaluateLoadMix(goalId: LoadMixGoalId, volumeTrimp: number, mix: LoadMixPct): LoadMixEvaluation {
  const preset = getGoalPreset(goalId);
  const volRatio = volumeTrimp / preset.targetTrimp;
  const volDiffPct = Math.abs(volRatio - 1);
  const volPenalty = Math.min(42, volDiffPct * (volRatio > 1 ? 85 : 65));

  const keys: readonly LoadSportKey[] = ['bike', 'run', 'swim', 'strength'];
  let l1Diff = 0;
  let worstKey: LoadSportKey = 'run';
  let worstDelta = 0;

  for (const k of keys) {
    const delta = mix[k] - preset.recommendedMix[k];
    l1Diff += Math.abs(delta);
    if (Math.abs(delta) > Math.abs(worstDelta)) {
      worstDelta = delta;
      worstKey = k;
    }
  }

  const mixPenalty = Math.min(58, l1Diff * 0.9);
  const score = Math.max(15, Math.min(100, Math.round(100 - volPenalty - mixPenalty)));

  let advice = `Répartition et volume alignés pour ton objectif ${preset.label}.`;
  if (volRatio > 1.2) advice = `Volume +${Math.round((volRatio - 1) * 100)}% au-dessus du plan ${preset.label} : risque de fatigue aiguë.`;
  else if (volRatio < 0.78) advice = `Volume sous le seuil recommandé (${preset.targetTrimp} TRIMP/sem) pour progresser.`;
  else if (Math.abs(worstDelta) >= 10) {
    const sp = SPORT_META[worstKey].label;
    advice = worstDelta > 0
      ? `Part de ${sp} trop élevée (+${Math.round(worstDelta)} pts) pour un objectif ${preset.label}.`
      : `Ajoute ~${Math.round(Math.abs(worstDelta))} pts de ${sp} pour mieux coller au plan ${preset.label}.`;
  }

  if (score >= 86) return { score, grade: 'OPTIMAL', color: 'rgb(34, 197, 94)', advice };
  if (score >= 70) return { score, grade: 'SOLIDE', color: 'rgb(59, 130, 246)', advice };
  if (score >= 52) return { score, grade: 'AJUSTER', color: 'rgb(249, 115, 22)', advice };
  return { score, grade: 'RISQUE', color: 'rgb(239, 68, 68)', advice };
}

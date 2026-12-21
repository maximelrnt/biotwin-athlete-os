import type { EnduranceAnalyticsDto } from '@biotwin/shared-types';

const isoDaysAgo = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
};

export function buildDemoAnalytics(): EnduranceAnalyticsDto {
  const pmcSeries = Array.from({ length: 42 }, (_, idx) => {
    const day = isoDaysAgo(41 - idx);
    const trimp = idx % 7 === 6 ? 25 : idx % 3 === 0 ? 128 : 82;
    const ctl = Number((44 + idx * 0.36).toFixed(1));
    const atl = Number((48 + idx * 0.28 + Math.sin(idx) * 8).toFixed(1));
    return { date: day, trimp, ctl, atl, tsb: Number((ctl - atl).toFixed(1)) };
  });

  const calendarHeatmap90d = Array.from({ length: 90 }, (_, idx) => {
    const trimp = idx % 5 === 0 ? 0 : 40 + ((idx * 17) % 105);
    const level = (trimp === 0 ? 0 : trimp < 55 ? 1 : trimp < 90 ? 2 : trimp < 125 ? 3 : 4) as 0 | 1 | 2 | 3 | 4;
    return { date: isoDaysAgo(89 - idx), trimp, sessionCount: trimp > 0 ? 1 : 0, intensityLevel: level };
  });

  return {
    generatedAt: new Date().toISOString(),
    pmcSeries,
    workloadRatios: { acwr: 1.04, zone: 'SWEET_SPOT', monotony: 1.85, strain: 1240, weeklyLoad: 670, acuteLoad: 95, chronicLoad: 91 },
    racePredictions: [
      { distanceKey: '5K', label: '5 km', distanceKm: 5, predictedSeconds: 1185, formattedTime: '19:45', paceLabel: "3'57/km" },
      { distanceKey: '10K', label: '10 km', distanceKm: 10, predictedSeconds: 2475, formattedTime: '41:15', paceLabel: "4'08/km" },
      { distanceKey: 'SEMI', label: 'Semi-marathon', distanceKm: 21.1, predictedSeconds: 5490, formattedTime: '1h31:30', paceLabel: "4'20/km" },
      { distanceKey: 'MARATHON', label: 'Marathon', distanceKm: 42.2, predictedSeconds: 11700, formattedTime: '3h15:00', paceLabel: "4'37/km" },
      { distanceKey: 'HALF_IRONMAN_70_3', label: 'Triathlon 70.3', distanceKm: 113, predictedSeconds: 17640, formattedTime: '4h54:00', paceLabel: '1.9k · 90k · 21.1k' },
    ],
    radarAxes: [
      { axis: 'ENDURANCE', label: 'Endurance', score: 85, detail: 'CTL 59' },
      { axis: 'THRESHOLD', label: 'Seuil', score: 80, detail: "4'12/km" },
      { axis: 'RECOVERY', label: 'Récupération', score: 78, detail: 'VFC 71 ms' },
      { axis: 'CONSISTENCY', label: 'Régularité', score: 88, detail: '6 séances/7j' },
      { axis: 'EFFICIENCY', label: 'Efficacité', score: 81, detail: 'EF stable' },
      { axis: 'LOAD_CONTROL', label: 'Charge ACWR', score: 91, detail: 'ACWR 1.04' },
    ],
    dewPointRegression: {
      samples: [8, 10, 12, 14, 16, 18, 20].map((dp, i) => ({
        date: isoDaysAgo(21 - i * 3), dewPointC: dp, efficiencyFactor: Number((1.55 - (dp - 8) * 0.014).toFixed(3)), sport: 'RUNNING',
      })),
      slope: -0.014, intercept: 1.66, rSquared: 0.79,
      interpretation: 'Sensibilité thermique modérée : privilégier les sorties matinales quand le point de rosée dépasse 16 °C.',
    },
    windRose: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'].map((direction, i) => ({
      direction, angleDeg: i * 45, sessionCount: 3 + (i % 4) * 2, avgSpeedKmh: 10 + (i % 3) * 4,
    })),
    weatherWindows: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map((d, i) => ({
      date: isoDaysAgo(-i), dayLabel: `${d} +${i}j`, tempC: 14 + (i % 5), dewPointC: 9.5 + (i % 4),
      windKmh: 8 + (i % 3) * 4, rainProbPct: (i * 15) % 45, optimalWindow: '07h00–09h30', score: 86 - (i % 3) * 10,
      verdict: i % 3 === 2 ? 'CORRECT' : 'OPTIMAL',
    })),
    calendarHeatmap90d,
    doseResponse: Array.from({ length: 12 }, (_, i) => ({
      date: isoDaysAgo(24 - i * 2), weeklyLoad: 420 + (i * 35) % 240, rmssdDeltaPct: Number((6 - (i % 5) * 2.8).toFixed(1)), sport: 'MULTI',
    })),
    healthBento: {
      vo2maxEstimate: 59.4, fitnessAgeYears: 22, chronologicalAgeYears: 29, bodyBattery: 82,
      latestRmssdMs: 71, restingHrBpm: 49, readinessScore: 8.4,
      adaptationHeadline: "Ton corps s'adapte",
      adaptationSubcopy: 'Fraîcheur neuromusculaire favorable : fenêtre idéale pour une séance clé au seuil.',
      sleep7Nights: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((dayLabel, i) => ({
        date: isoDaysAgo(6 - i), dayLabel, durationHours: 7.1 + (i % 3) * 0.4, deepPct: 19, remPct: 22, score: 80 + (i % 12),
      })),
      stressSamples: [6, 9, 12, 15, 18, 21].map((h, i) => ({
        hourLabel: `${String(h).padStart(2, '0')}h`, stressLevel: [20, 42, 58, 49, 72, 26][i], phase: i === 4 ? 'EFFORT' : i < 2 ? 'REPOS' : 'RECUP',
      })),
    },
    anatomicalLoad: {
      pulseHz: 0.82, restingHrBpm: 49,
      regions: [
        { regionId: 'HEAD_CNS', label: 'SNC / Récupération', fatigueRatio: 0.24, status: 'FRAIS', recommendation: 'VFC alignée : bonne récupération.' },
        { regionId: 'CARDIO_THORAX', label: 'Système Cardio', fatigueRatio: 0.48, status: 'ACTIF', recommendation: 'Capacité aérobie disponible.' },
        { regionId: 'CORE', label: 'Gainage / Tronc', fatigueRatio: 0.30, status: 'FRAIS', recommendation: 'Stabilité posturale optimale.' },
        { regionId: 'UPPER_BODY', label: 'Haut du corps', fatigueRatio: 0.22, status: 'FRAIS', recommendation: 'Épaules et dorsaux frais.' },
        { regionId: 'QUADS_GLUTES', label: 'Quadriceps & Fessiers', fatigueRatio: 0.64, status: 'ACTIF', recommendation: 'Sortie vélo en cours d’absorption.' },
        { regionId: 'CALVES_HAMSTRINGS', label: 'Mollets & Ischios', fatigueRatio: 0.76, status: 'SURCHARGE', recommendation: 'Alléger la piste 24 h.' },
      ],
    },
  };
}

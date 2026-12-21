import type { UnifiedTwinSnapshotDto } from '@biotwin/shared-types';

const isoDaysAgo = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
};

export function buildDemoTwinSnapshot(): UnifiedTwinSnapshotDto {
  const d0 = isoDaysAgo(0);
  const d1 = isoDaysAgo(1);
  const d2 = isoDaysAgo(2);

  return {
    catalog: [
      { id: 'STRAVA', label: 'Strava', tagline: 'Activités GPS & segments', categories: ['WORKOUTS'], enabledMethods: ['API_TOKEN', 'REMOTE_URL', 'CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#f97316' },
      { id: 'GARMIN', label: 'Garmin Connect', tagline: 'TRIMP, FC & sommeil', categories: ['WORKOUTS', 'HRV'], enabledMethods: ['REMOTE_URL', 'CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#38bdf8' },
      { id: 'APPLE_HEALTH', label: 'Apple Santé', tagline: 'Export XML/CSV iOS', categories: ['WORKOUTS', 'HRV'], enabledMethods: ['CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#fb7185' },
      { id: 'OURA', label: 'Oura Ring', tagline: 'VFC nocturne rMSSD', categories: ['HRV'], enabledMethods: ['API_TOKEN', 'CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#a78bfa' },
      { id: 'WHOOP', label: 'WHOOP', tagline: 'Strain & récupération', categories: ['WORKOUTS', 'HRV'], enabledMethods: ['REMOTE_URL', 'CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#34d399' },
      { id: 'POLAR', label: 'Polar Flow', tagline: 'Séances endurance', categories: ['WORKOUTS'], enabledMethods: ['CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#60a5fa' },
      { id: 'COROS', label: 'COROS', tagline: 'Charge & allure seuil', categories: ['WORKOUTS'], enabledMethods: ['CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#fbbf24' },
      { id: 'ZWIFT', label: 'Zwift', tagline: 'Home trainer watts', categories: ['WORKOUTS'], enabledMethods: ['CSV_UPLOAD', 'SAMPLE_SYNC'], accentHex: '#fb923c' },
    ],
    connections: [
      { provider: 'GARMIN', connected: true, method: 'SAMPLE_SYNC', lastSyncedAt: d0, accountLabel: 'Garmin Forerunner 965 (Démo)', workoutCount: 28, hrvCount: 28 },
      { provider: 'STRAVA', connected: true, method: 'SAMPLE_SYNC', lastSyncedAt: d0, accountLabel: 'Strava 70.3 (Démo)', workoutCount: 14, hrvCount: 0 },
      { provider: 'OURA', connected: true, method: 'SAMPLE_SYNC', lastSyncedAt: d0, accountLabel: 'Oura Ring Gen 3 (Démo)', workoutCount: 0, hrvCount: 42 },
    ],
    preferences: {
      hrvPriorityOrder: ['OURA', 'GARMIN', 'WHOOP', 'APPLE_HEALTH', 'POLAR', 'COROS', 'STRAVA', 'ZWIFT'],
      workoutPriorityOrder: ['GARMIN', 'STRAVA', 'COROS', 'POLAR', 'ZWIFT', 'WHOOP', 'APPLE_HEALTH', 'OURA'],
    },
    unifiedWorkouts: [
      { id: 'dw-1', date: d0, sport: 'RUNNING', title: 'Seuil Piste · 6 × 1000 m', durationMin: 65, trimpScore: 112, hrAvg: 162, intensityZone: 4, conflictKey: `W:${d0}:RUN`, sources: ['GARMIN', 'STRAVA'], suppressedSources: ['STRAVA'], resolution: 'PRIORITY_SOURCE' },
      { id: 'dw-2', date: d1, sport: 'CYCLING', title: 'Endurance Vélo Aero 70.3', durationMin: 120, trimpScore: 148, hrAvg: 145, intensityZone: 3, conflictKey: null, sources: ['GARMIN'], suppressedSources: [], resolution: 'SINGLE_SOURCE' },
      { id: 'dw-3', date: d2, sport: 'SWIMMING', title: 'Natation 2 500 m CSS', durationMin: 52, trimpScore: 64, hrAvg: 141, intensityZone: 3, conflictKey: null, sources: ['GARMIN'], suppressedSources: [], resolution: 'SINGLE_SOURCE' },
    ],
    unifiedHrv: [
      { date: d0, rmssdMs: 71, sdnnMs: 84, restingHrBpm: 49, stressScore: 26, conflictKey: `H:${d0}`, sources: ['OURA', 'GARMIN'], resolution: 'PRIORITY_SOURCE' },
      { date: d1, rmssdMs: 66, sdnnMs: 79, restingHrBpm: 50, stressScore: 31, conflictKey: null, sources: ['OURA'], resolution: 'SINGLE_SOURCE' },
      { date: d2, rmssdMs: 69, sdnnMs: 82, restingHrBpm: 49, stressScore: 28, conflictKey: null, sources: ['OURA'], resolution: 'SINGLE_SOURCE' },
    ],
    conflicts: [],
    summary: {
      latestRmssdMs: 71, baselineRmssdMs: 67, latestRestingHrBpm: 49,
      readinessScore: 8.4, activeSourcesCount: 3, unifiedWorkoutsCount: 42,
      totalTrimpScore: 3840, unresolvedConflictsCount: 0,
    },
  };
}

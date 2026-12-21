import type {
  DemoSeedResultDto,
  PlannedSessionDto,
  RacePlanOverviewDto,
  TestedZonesDto,
  UpdateTestedZonesRequestDto,
} from '@biotwin/shared-types';
import { buildDemoRacePlan } from '../../../demo-fallback/domain/demoOsExtraData';
import { fetchWithDemoFallback } from '../../../demo-fallback/infrastructure/fetchWithDemoFallback';

export interface RacePlanApiAdapter {
  fetchOverview: () => Promise<RacePlanOverviewDto>;
  updateZones: (payload: UpdateTestedZonesRequestDto) => Promise<TestedZonesDto>;
  toggleStep: (sessionId: string, stepNumber: number, completed: boolean) => Promise<PlannedSessionDto>;
  seedDemo: () => Promise<DemoSeedResultDto>;
}

export function createRacePlanApiAdapter(
  baseUrl: string = process.env.NEXT_PUBLIC_ENGINE_URL ?? '',
): RacePlanApiAdapter {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const demoSeed = (): DemoSeedResultDto => ({
    seeded: true, workoutsAdded: 42, hrvAdded: 42, sessionsTotal: 7,
    message: 'Profil démo Triathlon 70.3 chargé (moteur local déterministe).',
  });

  return {
    fetchOverview: () =>
      cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/race-plan`, undefined, buildDemoRacePlan)
        : Promise.resolve(buildDemoRacePlan()),
    updateZones: (payload) => {
      const fb = (): TestedZonesDto => ({ ...payload, updatedAt: new Date().toISOString() });
      return cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/race-plan/zones`, { method: 'PUT', body: JSON.stringify(payload) }, fb)
        : Promise.resolve(fb());
    },
    toggleStep: (sessionId, stepNumber, completed) => {
      const fb = (): PlannedSessionDto => {
        const s = buildDemoRacePlan().weeklySessions.find((x) => x.id === sessionId) ?? buildDemoRacePlan().weeklySessions[1];
        return { ...s, steps: s.steps.map((st) => (st.stepNumber === stepNumber ? { ...st, completed } : st)) };
      };
      return cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/race-plan/sessions/${sessionId}/steps`, { method: 'PATCH', body: JSON.stringify({ stepNumber, completed }) }, fb)
        : Promise.resolve(fb());
    },
    seedDemo: () =>
      cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/os/seed-demo`, { method: 'POST' }, demoSeed)
        : Promise.resolve(demoSeed()),
  };
}

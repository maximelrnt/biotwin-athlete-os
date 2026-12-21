import type { LifestyleOverviewDto, ToggleHabitRequestDto } from '@biotwin/shared-types';
import { buildDemoLifestyle } from '../../../demo-fallback/domain/demoOsExtraData';
import { fetchWithDemoFallback } from '../../../demo-fallback/infrastructure/fetchWithDemoFallback';

export interface LifestyleApiAdapter {
  fetchOverview: () => Promise<LifestyleOverviewDto>;
  toggleHabit: (payload: ToggleHabitRequestDto) => Promise<LifestyleOverviewDto>;
  updateHydration: (glasses: number) => Promise<LifestyleOverviewDto>;
}

export function createLifestyleApiAdapter(
  baseUrl: string = process.env.NEXT_PUBLIC_ENGINE_URL ?? '',
): LifestyleApiAdapter {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return {
    fetchOverview: () =>
      cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/lifestyle`, undefined, buildDemoLifestyle)
        : Promise.resolve(buildDemoLifestyle()),
    toggleHabit: (payload) => {
      const fb = (): LifestyleOverviewDto => {
        const d = buildDemoLifestyle();
        return { ...d, habits: d.habits.map((h) => (h.habitId === payload.habitId ? { ...h, completedToday: payload.completed } : h)) };
      };
      return cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/lifestyle/habits/toggle`, { method: 'POST', body: JSON.stringify(payload) }, fb)
        : Promise.resolve(fb());
    },
    updateHydration: (glasses) => {
      const fb = (): LifestyleOverviewDto => {
        const d = buildDemoLifestyle();
        return { ...d, nutrition: { ...d.nutrition, hydrationGlasses: glasses } };
      };
      return cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/lifestyle/hydration`, { method: 'PUT', body: JSON.stringify({ glasses }) }, fb)
        : Promise.resolve(fb());
    },
  };
}

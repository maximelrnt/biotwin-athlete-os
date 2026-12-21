import type { EnduranceAnalyticsDto } from '@biotwin/shared-types';
import { buildDemoAnalytics } from '../../../demo-fallback/domain/demoAnalyticsData';
import { fetchWithDemoFallback } from '../../../demo-fallback/infrastructure/fetchWithDemoFallback';

export interface AnalyticsApiAdapter {
  fetchProAnalytics: () => Promise<EnduranceAnalyticsDto>;
}

export function createAnalyticsApiAdapter(
  baseUrl: string = process.env.NEXT_PUBLIC_ENGINE_URL ?? '',
): AnalyticsApiAdapter {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return {
    fetchProAnalytics: async (): Promise<EnduranceAnalyticsDto> => {
      if (!cleanBase) return buildDemoAnalytics();
      return fetchWithDemoFallback(`${cleanBase}/api/v1/analytics/pro`, undefined, buildDemoAnalytics);
    },
  };
}

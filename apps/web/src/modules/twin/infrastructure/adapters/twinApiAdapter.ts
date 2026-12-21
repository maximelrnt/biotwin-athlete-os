import type {
  IngestConnectionRequestDto,
  MutationSnapshotResponseDto,
  ProviderId,
  SetFusionOverrideDto,
  UnifiedTwinSnapshotDto,
  UpdateFusionPreferencesDto,
} from '@biotwin/shared-types';
import { buildDemoTwinSnapshot } from '../../../demo-fallback/domain/demoTwinData';
import { fetchWithDemoFallback } from '../../../demo-fallback/infrastructure/fetchWithDemoFallback';

export interface TwinApiAdapter {
  fetchSnapshot: () => Promise<UnifiedTwinSnapshotDto>;
  ingestProvider: (provider: ProviderId, payload: IngestConnectionRequestDto) => Promise<MutationSnapshotResponseDto>;
  disconnectProvider: (provider: ProviderId) => Promise<MutationSnapshotResponseDto>;
  updatePreferences: (payload: UpdateFusionPreferencesDto) => Promise<MutationSnapshotResponseDto>;
  setOverride: (payload: SetFusionOverrideDto) => Promise<MutationSnapshotResponseDto>;
}

export function createTwinApiAdapter(
  baseUrl: string = process.env.NEXT_PUBLIC_ENGINE_URL ?? '',
): TwinApiAdapter {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const demoMutation = (): MutationSnapshotResponseDto => ({ snapshot: buildDemoTwinSnapshot() });

  const send = <T>(path: string, init: RequestInit | undefined, fallback: () => T): Promise<T> =>
    cleanBase ? fetchWithDemoFallback(`${cleanBase}${path}`, init, fallback) : Promise.resolve(fallback());

  return {
    fetchSnapshot: () => send('/api/v1/twin/snapshot', undefined, buildDemoTwinSnapshot),
    ingestProvider: (provider, payload) =>
      send(`/api/v1/connections/${provider}/ingest`, { method: 'POST', body: JSON.stringify(payload) }, demoMutation),
    disconnectProvider: (provider) =>
      send(`/api/v1/connections/${provider}`, { method: 'DELETE' }, demoMutation),
    updatePreferences: (payload) =>
      send('/api/v1/fusion/preferences', { method: 'PUT', body: JSON.stringify(payload) }, demoMutation),
    setOverride: (payload) =>
      send('/api/v1/fusion/overrides', { method: 'PUT', body: JSON.stringify(payload) }, demoMutation),
  };
}

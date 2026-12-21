import type { AthleteBrainDto, BrainQueryResponseDto } from '@biotwin/shared-types';
import { buildDemoBrain } from '../../../demo-fallback/domain/demoOsExtraData';
import { fetchWithDemoFallback } from '../../../demo-fallback/infrastructure/fetchWithDemoFallback';

export interface BrainApiAdapter {
  fetchBrain: () => Promise<AthleteBrainDto>;
  addNote: (content: string) => Promise<AthleteBrainDto>;
  askCoach: (query: string) => Promise<BrainQueryResponseDto>;
}

export function createBrainApiAdapter(
  baseUrl: string = process.env.NEXT_PUBLIC_ENGINE_URL ?? '',
): BrainApiAdapter {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return {
    fetchBrain: () =>
      cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/brain`, undefined, buildDemoBrain)
        : Promise.resolve(buildDemoBrain()),
    addNote: (content) => {
      const fb = (): AthleteBrainDto => {
        const d = buildDemoBrain();
        return { ...d, notes: [{ id: `note-${Date.now()}`, content, createdAt: new Date().toISOString() }, ...d.notes] };
      };
      return cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/brain/notes`, { method: 'POST', body: JSON.stringify({ content }) }, fb)
        : Promise.resolve(fb());
    },
    askCoach: (query) => {
      const fb = (): BrainQueryResponseDto => ({
        query,
        answer: 'Mode démo local : ta VFC rMSSD est stable à 71 ms (ACWR 1.04). Tu peux valider le seuil 6×1000 m en gardant 90 g/h sur la sortie longue.',
        referencedNodeIds: ['hrv-state', 'load-acwr'],
      });
      return cleanBase
        ? fetchWithDemoFallback(`${cleanBase}/api/v1/brain/query`, { method: 'POST', body: JSON.stringify({ query }) }, fb)
        : Promise.resolve(fb());
    },
  };
}

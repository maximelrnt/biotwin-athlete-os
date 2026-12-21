import type { ProviderId } from '../connections/provider.dto';

export type FusionStrategy = 'PRIORITY_SOURCE' | 'ENRICHED_MERGE' | 'KEEP_SEPARATE';

export interface FusionPreferencesDto {
  hrvPriorityOrder: ProviderId[];
  workoutPriorityOrder: ProviderId[];
}

export interface UpdateFusionPreferencesDto {
  hrvPriorityOrder: ProviderId[];
  workoutPriorityOrder: ProviderId[];
}

export interface SetFusionOverrideDto {
  conflictKey: string;
  strategy: FusionStrategy;
  preferredProvider?: ProviderId | null;
}

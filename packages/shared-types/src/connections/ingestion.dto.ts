import type { IngestionMethod, ProviderId } from './provider.dto';

export interface IngestConnectionRequestDto {
  method: IngestionMethod;
  apiToken?: string;
  remoteUrl?: string;
  csvContent?: string;
  accountLabel?: string;
}

export interface IngestionStatsDto {
  provider: ProviderId;
  importedWorkouts: number;
  importedHrv: number;
}

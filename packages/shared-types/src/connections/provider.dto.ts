export type ProviderId =
  | 'STRAVA'
  | 'GARMIN'
  | 'APPLE_HEALTH'
  | 'WHOOP'
  | 'OURA'
  | 'POLAR'
  | 'COROS'
  | 'ZWIFT';

export type DataCategory = 'WORKOUTS' | 'HRV';

export type IngestionMethod = 'API_TOKEN' | 'REMOTE_URL' | 'CSV_UPLOAD' | 'SAMPLE_SYNC';

export interface ProviderDescriptorDto {
  id: ProviderId;
  label: string;
  tagline: string;
  categories: DataCategory[];
  enabledMethods: IngestionMethod[];
  accentHex: string;
}

export interface ProviderConnectionDto {
  provider: ProviderId;
  connected: boolean;
  method: IngestionMethod | null;
  lastSyncedAt: string | null;
  accountLabel: string | null;
  workoutCount: number;
  hrvCount: number;
}

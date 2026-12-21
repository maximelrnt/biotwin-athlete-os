import type { IngestionStatsDto } from '../connections/ingestion.dto';
import type {
  ProviderConnectionDto,
  ProviderDescriptorDto,
  ProviderId,
} from '../connections/provider.dto';
import type { OverlapConflictDto } from '../fusion/conflict.dto';
import type { FusionPreferencesDto, FusionStrategy } from '../fusion/fusion-strategy.dto';
import type { SportType } from '../training/workout.dto';

export interface UnifiedWorkoutDto {
  id: string;
  conflictKey: string | null;
  date: string;
  sport: SportType;
  durationMin: number;
  hrAvg: number | null;
  intensityZone: 1 | 2 | 3 | 4 | 5;
  trimpScore: number;
  title: string;
  sources: ProviderId[];
  suppressedSources: ProviderId[];
  resolution: 'SINGLE_SOURCE' | FusionStrategy;
}

export interface UnifiedHrvDto {
  date: string;
  conflictKey: string | null;
  rmssdMs: number;
  sdnnMs: number;
  restingHrBpm: number;
  stressScore: number;
  sources: ProviderId[];
  resolution: 'SINGLE_SOURCE' | 'PRIORITY_SOURCE' | 'ENRICHED_MERGE';
}

export interface TwinSummaryKpisDto {
  latestRmssdMs: number | null;
  baselineRmssdMs: number | null;
  latestRestingHrBpm: number | null;
  readinessScore: number;
  activeSourcesCount: number;
  unifiedWorkoutsCount: number;
  totalTrimpScore: number;
  unresolvedConflictsCount: number;
}

export interface UnifiedTwinSnapshotDto {
  catalog: ProviderDescriptorDto[];
  connections: ProviderConnectionDto[];
  preferences: FusionPreferencesDto;
  conflicts: OverlapConflictDto[];
  unifiedWorkouts: UnifiedWorkoutDto[];
  unifiedHrv: UnifiedHrvDto[];
  summary: TwinSummaryKpisDto;
}

export interface MutationSnapshotResponseDto {
  snapshot: UnifiedTwinSnapshotDto;
  stats?: IngestionStatsDto;
}

import type { DataCategory, ProviderId } from '../connections/provider.dto';
import type { SportType } from '../training/workout.dto';
import type { FusionStrategy } from './fusion-strategy.dto';

export interface RawWorkoutCandidateDto {
  provider: ProviderId;
  externalId: string;
  date: string;
  sport: SportType;
  durationMin: number;
  hrAvg: number | null;
  intensityZone: 1 | 2 | 3 | 4 | 5;
  trimpScore: number;
  title: string;
}

export interface RawHrvCandidateDto {
  provider: ProviderId;
  externalId: string;
  date: string;
  rmssdMs: number;
  sdnnMs: number;
  restingHrBpm: number;
  stressScore: number;
}

export interface OverlapConflictDto {
  conflictKey: string;
  category: DataCategory;
  date: string;
  sport: SportType | null;
  selectedStrategy: FusionStrategy;
  preferredProvider: ProviderId | null;
  effectiveWinner: ProviderId | null;
  workoutCandidates: RawWorkoutCandidateDto[];
  hrvCandidates: RawHrvCandidateDto[];
}

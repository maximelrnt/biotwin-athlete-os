export type SportType = 'RUNNING' | 'CYCLING' | 'SWIMMING' | 'STRENGTH';

export interface StructuredWorkoutDto {
  id: string;
  date: string;
  sport: SportType;
  targetDurationMinutes: number;
  intensityZone: 1 | 2 | 3 | 4 | 5;
  prescribedLoadScore: number;
  rationale: string;
}

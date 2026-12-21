export interface HeartRateVariabilityReadingDto {
  timestampUtc: string;
  rmssdMs: number;
  sdnnMs: number;
  restingHeartRateBpm: number;
  stressScore: number;
}

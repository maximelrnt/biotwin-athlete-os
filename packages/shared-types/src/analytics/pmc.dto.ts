export interface PmcPointDto {
  date: string;
  trimp: number;
  ctl: number;
  atl: number;
  tsb: number;
}

export type AcwrZone = 'UNDERTRAINED' | 'SWEET_SPOT' | 'CAUTION' | 'DANGER';

export interface WorkloadRatiosDto {
  acwr: number;
  zone: AcwrZone;
  monotony: number;
  strain: number;
  weeklyLoad: number;
  acuteLoad: number;
  chronicLoad: number;
}

export interface RacePredictionDto {
  distanceKey: '5K' | '10K' | 'SEMI' | 'MARATHON' | 'HALF_IRONMAN_70_3';
  label: string;
  distanceKm: number;
  predictedSeconds: number;
  formattedTime: string;
  paceLabel: string;
}

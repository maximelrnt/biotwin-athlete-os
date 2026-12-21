import type { PmcPointDto, RacePredictionDto, WorkloadRatiosDto } from './pmc.dto';
import type { AnatomicalLoadDto } from '../twin/anatomical-load.dto';

export interface RadarAxisDto {
  axis: string;
  label: string;
  score: number;
  detail: string;
}

export interface DewPointSampleDto {
  date: string;
  dewPointC: number;
  efficiencyFactor: number;
  sport: string;
}

export interface DewPointRegressionDto {
  samples: DewPointSampleDto[];
  slope: number;
  intercept: number;
  rSquared: number;
  interpretation: string;
}

export interface WindRoseSectorDto {
  direction: string;
  angleDeg: number;
  sessionCount: number;
  avgSpeedKmh: number;
}

export interface WeatherWindowDayDto {
  date: string;
  dayLabel: string;
  tempC: number;
  dewPointC: number;
  windKmh: number;
  rainProbPct: number;
  optimalWindow: string;
  score: number;
  verdict: 'OPTIMAL' | 'CORRECT' | 'PRUDENCE';
}

export interface SleepNightDto {
  date: string;
  dayLabel: string;
  durationHours: number;
  deepPct: number;
  remPct: number;
  score: number;
}

export interface StressSampleDto {
  hourLabel: string;
  stressLevel: number;
  phase: 'REPOS' | 'EFFORT' | 'RECUP';
}

export interface HealthBentoSummaryDto {
  vo2maxEstimate: number;
  fitnessAgeYears: number;
  chronologicalAgeYears: number;
  bodyBattery: number;
  latestRmssdMs: number | null;
  restingHrBpm: number | null;
  readinessScore: number;
  adaptationHeadline: string;
  adaptationSubcopy: string;
  sleep7Nights: SleepNightDto[];
  stressSamples: StressSampleDto[];
}

export interface CalendarHeatmapDayDto {
  date: string;
  trimp: number;
  sessionCount: number;
  intensityLevel: 0 | 1 | 2 | 3 | 4;
}

export interface DoseResponsePointDto {
  date: string;
  weeklyLoad: number;
  rmssdDeltaPct: number;
  sport: string;
}

export interface EnduranceAnalyticsDto {
  generatedAt: string;
  pmcSeries: PmcPointDto[];
  workloadRatios: WorkloadRatiosDto;
  racePredictions: RacePredictionDto[];
  radarAxes: RadarAxisDto[];
  dewPointRegression: DewPointRegressionDto;
  windRose: WindRoseSectorDto[];
  weatherWindows: WeatherWindowDayDto[];
  calendarHeatmap90d: CalendarHeatmapDayDto[];
  doseResponse: DoseResponsePointDto[];
  healthBento: HealthBentoSummaryDto;
  anatomicalLoad: AnatomicalLoadDto;
}

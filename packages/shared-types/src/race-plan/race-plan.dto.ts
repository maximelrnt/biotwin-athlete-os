export interface TestedZonesDto {
  ftpWatts: number;
  thresholdPaceLabel: string;
  thresholdHrBpm: number;
  cssSwimLabel: string;
  updatedAt: string;
}

export interface MacrocyclePhaseDto {
  phaseKey: 'BASE' | 'BUILD' | 'PEAK' | 'TAPER';
  label: string;
  startWeek: number;
  endWeek: number;
  focus: string;
  accentHex: string;
}

export interface IntervalStepDto {
  stepNumber: number;
  label: string;
  targetPace: string;
  completed: boolean;
}

export interface PlannedSessionDto {
  id: string;
  weekNumber: number;
  weekdayIndex: number; // 0 = LUN .. 6 = DIM
  weekdayLabel: string;
  sport: 'SWIM' | 'BIKE' | 'RUN' | 'BRICK' | 'STRENGTH' | 'REST';
  title: string;
  subtitle: string;
  durationMin: number;
  targetPaceLabel: string;
  plannedTrimp: number;
  status: 'PLANNED' | 'DONE' | 'SKIPPED';
  steps: IntervalStepDto[];
}

export interface RacePlanOverviewDto {
  goalId: string;
  goalName: string;
  raceDate: string;
  currentWeek: number;
  totalWeeks: number;
  retestWeeks: number[];
  phases: MacrocyclePhaseDto[];
  weeklySessions: PlannedSessionDto[];
  testedZones: TestedZonesDto;
  loadMixPct: { swim: number; bike: number; run: number; strength: number };
}

export interface UpdateTestedZonesRequestDto {
  ftpWatts: number;
  thresholdPaceLabel: string;
  thresholdHrBpm: number;
  cssSwimLabel: string;
}

export interface DemoSeedResultDto {
  seeded: boolean;
  workoutsAdded: number;
  hrvAdded: number;
  sessionsTotal: number;
  message: string;
}

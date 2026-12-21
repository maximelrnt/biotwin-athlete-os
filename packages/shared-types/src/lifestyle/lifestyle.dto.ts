export interface FuelingProtocolDto {
  sessionDurationMin: number;
  carbsPerHourGrams: number;
  label: string;
  dualSource: boolean;
  sodiumMgPerHour: number;
  rationale: string;
}

export interface DailyNutritionDto {
  date: string;
  proteinGrams: number;
  proteinTargetGrams: number;
  carbsGrams: number;
  carbsTargetGrams: number;
  hydrationGlasses: number;
  hydrationTargetGlasses: number;
  fuelRule: FuelingProtocolDto;
}

export interface HabitItemDto {
  habitId: string;
  label: string;
  category: 'HYDRATION' | 'NUTRITION' | 'RECOVERY' | 'SLEEP';
  completedToday: boolean;
  streakDays: number;
  hrvDeltaMs: number;
}

export interface LifeBalanceAxisDto {
  axis: string;
  label: string;
  score: number;
  colorHex: string;
}

export interface WeeklyLetterDto {
  title: string;
  salutation: string;
  paragraphs: string[];
  signature: string;
  generatedAt: string;
}

export interface LifestyleOverviewDto {
  nutrition: DailyNutritionDto;
  habits: HabitItemDto[];
  lifeBalance: LifeBalanceAxisDto[];
  weeklyLetter: WeeklyLetterDto;
}

export interface ToggleHabitRequestDto {
  habitId: string;
  completed: boolean;
}

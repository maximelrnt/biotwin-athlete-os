export type AuthMode = 'AUTH' | 'DEMO';

export type AthleteGoalType = 'ENDURANCE' | 'MARATHON_RACE' | 'HEALTH_RECOVERY' | 'HYBRID';

export interface AuthSessionDto {
  authenticated: boolean;
  mode: AuthMode;
  authProviderConfigured: boolean;
  athleteId: string;
  email: string;
  displayName: string;
  goalType: AthleteGoalType;
  preferredTheme: 'GLASS' | 'NIGHT' | 'KINETIC' | 'EDITORIAL' | 'CALM';
  onboardingComplete: boolean;
  expiresAt: string;
}

export interface AuthActionResponseDto {
  ok: boolean;
  session?: AuthSessionDto;
  message: string;
  redirectTo?: string;
}

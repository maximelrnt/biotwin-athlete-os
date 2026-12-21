import type { AvatarBuildId, AvatarPaletteId, GoalBackdropId } from '@biotwin/shared-types';

export interface GoalBackdropPreset {
  id: Exclude<GoalBackdropId, 'CUSTOM'>;
  label: string;
  tagline: string;
  backgroundCss: string;
}

export const GOAL_BACKDROP_PRESETS: readonly GoalBackdropPreset[] = [
  { id: 'NONE', label: 'Thème pur', tagline: 'Fond natif minimaliste', backgroundCss: 'none' },
  {
    id: 'MARATHON',
    label: 'Marathon',
    tagline: 'Aube urbaine & tempo route',
    backgroundCss: 'radial-gradient(circle at 18% 20%, rgba(251,146,60,0.42), transparent 48%), radial-gradient(circle at 82% 78%, rgba(56,189,248,0.34), transparent 52%), linear-gradient(160deg, rgba(15,23,42,0.9), rgba(30,41,59,0.72))',
  },
  {
    id: 'TRIATHLON',
    label: 'Triathlon 70.3',
    tagline: 'Océan, bitume & cadence',
    backgroundCss: 'radial-gradient(circle at 20% 80%, rgba(14,165,233,0.48), transparent 50%), radial-gradient(circle at 80% 18%, rgba(45,212,191,0.36), transparent 48%), linear-gradient(145deg, rgba(4,47,46,0.78), rgba(7,17,31,0.88))',
  },
  {
    id: 'TRAIL',
    label: 'Trail / Sommets',
    tagline: 'Altitude, pinède & D+',
    backgroundCss: 'radial-gradient(circle at 50% 12%, rgba(52,211,153,0.38), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16,185,129,0.3), transparent 46%), linear-gradient(180deg, rgba(6,78,59,0.58), rgba(15,23,42,0.86))',
  },
  {
    id: 'RECOVERY',
    label: 'Récupération',
    tagline: 'Calme profond & VFC',
    backgroundCss: 'radial-gradient(circle at 25% 25%, rgba(167,139,250,0.38), transparent 48%), radial-gradient(circle at 75% 75%, rgba(96,165,250,0.32), transparent 50%), linear-gradient(160deg, rgba(30,27,75,0.68), rgba(15,23,42,0.86))',
  },
  {
    id: 'HYBRID',
    label: 'Hybride / Force',
    tagline: 'Contraste studio & puissance',
    backgroundCss: 'radial-gradient(circle at 78% 22%, rgba(251,113,133,0.4), transparent 46%), radial-gradient(circle at 20% 78%, rgba(249,115,22,0.34), transparent 50%), linear-gradient(155deg, rgba(40,12,24,0.72), rgba(10,10,16,0.9))',
  },
] as const;

export interface AvatarBuildSpec {
  id: AvatarBuildId;
  label: string;
  hint: string;
  xScale: number;
  yScale: number;
  zScale: number;
}

export const AVATAR_BUILD_SPECS: readonly AvatarBuildSpec[] = [
  { id: 'ENDURANCE', label: 'Endurance', hint: 'Affûté · longue distance', xScale: 0.88, yScale: 1.03, zScale: 0.92 },
  { id: 'ATHLETIC', label: 'Athlétique', hint: 'Équilibré · polyvalent', xScale: 1.0, yScale: 1.0, zScale: 1.0 },
  { id: 'POWER', label: 'Puissance', hint: 'Épaules & quads larges', xScale: 1.15, yScale: 0.99, zScale: 1.1 },
] as const;

export interface AvatarPaletteSpec {
  id: AvatarPaletteId;
  label: string;
  rgb: [number, number, number];
  dotCss: string;
}

export const AVATAR_PALETTES: readonly AvatarPaletteSpec[] = [
  { id: 'CYAN', label: 'Cyan Holo', rgb: [56, 189, 248], dotCss: 'rgb(56, 189, 248)' },
  { id: 'EMERALD', label: 'Émeraude', rgb: [52, 211, 153], dotCss: 'rgb(52, 211, 153)' },
  { id: 'AMBER', label: 'Or Kinetic', rgb: [251, 191, 36], dotCss: 'rgb(251, 191, 36)' },
  { id: 'VIOLET', label: 'Indigo SNC', rgb: [167, 139, 250], dotCss: 'rgb(167, 139, 250)' },
  { id: 'CRIMSON', label: 'Rubis Cardio', rgb: [251, 113, 133], dotCss: 'rgb(251, 113, 133)' },
] as const;

export function getBuildSpec(id: AvatarBuildId): AvatarBuildSpec {
  return AVATAR_BUILD_SPECS.find((b) => b.id === id) ?? AVATAR_BUILD_SPECS[1];
}

export function getPaletteSpec(id: AvatarPaletteId): AvatarPaletteSpec {
  return AVATAR_PALETTES.find((p) => p.id === id) ?? AVATAR_PALETTES[0];
}

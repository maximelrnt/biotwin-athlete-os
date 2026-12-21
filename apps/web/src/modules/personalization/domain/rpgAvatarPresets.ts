import type {
  AvatarBodyTypeId,
  AvatarHairColorId,
  AvatarHairStyleId,
  AvatarOutfitColorId,
  AvatarOutfitId,
  AvatarPoseId,
  AvatarSkinToneId,
} from '@biotwin/shared-types';

export interface SwatchOption<T extends string> {
  id: T;
  label: string;
  hex: string;
}

export const SKIN_TONE_OPTIONS: readonly SwatchOption<AvatarSkinToneId>[] = [
  { id: 'FAIR', label: 'Clair', hex: '#f2ccb0' },
  { id: 'LIGHT', label: 'Beige', hex: '#e0ad87' },
  { id: 'OLIVE', label: 'Olive', hex: '#c89268' },
  { id: 'TAN', label: 'Hâlé', hex: '#aa7047' },
  { id: 'BROWN', label: 'Brun', hex: '#7d4d2f' },
  { id: 'DEEP', label: 'Ébène', hex: '#4d2e1e' },
] as const;

export const HAIR_COLOR_OPTIONS: readonly SwatchOption<AvatarHairColorId>[] = [
  { id: 'BLACK', label: 'Noir', hex: '#18181b' },
  { id: 'DARK_BROWN', label: 'Brun', hex: '#3d281b' },
  { id: 'CHESTNUT', label: 'Châtain', hex: '#754629' },
  { id: 'BLONDE', label: 'Blond', hex: '#cfa963' },
  { id: 'RED', label: 'Roux', hex: '#9c3e24' },
  { id: 'SILVER', label: 'Argent', hex: '#bfc6d1' },
] as const;

export const OUTFIT_COLOR_OPTIONS: readonly SwatchOption<AvatarOutfitColorId>[] = [
  { id: 'OBSIDIAN', label: 'Noir', hex: '#1e2430' },
  { id: 'COBALT', label: 'Cobalt', hex: '#2563eb' },
  { id: 'EMERALD', label: 'Émeraude', hex: '#059669' },
  { id: 'SOLAR', label: 'Orange', hex: '#ea580c' },
  { id: 'CRIMSON', label: 'Rubis', hex: '#be123c' },
  { id: 'SNOW', label: 'Blanc', hex: '#e2e8f0' },
] as const;

export const BODY_TYPE_OPTIONS: readonly { id: AvatarBodyTypeId; label: string }[] = [
  { id: 'MALE', label: 'Homme' },
  { id: 'FEMALE', label: 'Femme' },
  { id: 'NEUTRAL', label: 'Neutre' },
] as const;

export const HAIR_STYLE_OPTIONS: readonly { id: AvatarHairStyleId; label: string }[] = [
  { id: 'BALD', label: 'Chauve' },
  { id: 'BUZZ', label: 'Rase' },
  { id: 'SHORT', label: 'Court' },
  { id: 'LONG', label: 'Long' },
  { id: 'PONYTAIL', label: 'Attaché' },
] as const;

export const OUTFIT_OPTIONS: readonly { id: AvatarOutfitId; label: string }[] = [
  { id: 'TRISUIT', label: 'Tri-suit' },
  { id: 'COMPRESSION', label: 'Compress.' },
  { id: 'SINGLET', label: 'Débardeur' },
  { id: 'TRAIL', label: 'Trail' },
  { id: 'CYBER', label: 'Holo Pro' },
] as const;

export const POSE_OPTIONS: readonly { id: AvatarPoseId; label: string }[] = [
  { id: 'IDLE', label: 'Neutre' },
  { id: 'ATHLETIC', label: 'Athlète' },
  { id: 'RUN', label: 'Foulée' },
] as const;

export interface BodyProportions {
  shoulder: number;
  chest: number;
  waist: number;
  hip: number;
  limb: number;
}

export function getBodyProportions(bodyType: AvatarBodyTypeId, muscleMass: number): BodyProportions {
  const m = Math.max(0.75, Math.min(1.35, muscleMass));
  if (bodyType === 'FEMALE') {
    return { shoulder: 0.9 * m, chest: 0.95 * m, waist: 0.8 * Math.sqrt(m), hip: 1.07 * Math.sqrt(m), limb: 0.91 * m };
  }
  if (bodyType === 'NEUTRAL') {
    return { shoulder: 0.98 * m, chest: 0.96 * m, waist: 0.9 * Math.sqrt(m), hip: 0.98 * Math.sqrt(m), limb: 0.96 * m };
  }
  return { shoulder: 1.08 * m, chest: 1.05 * m, waist: 0.92 * Math.sqrt(m), hip: 0.94 * Math.sqrt(m), limb: 1.04 * m };
}

export const getSwatchHex = <T extends string>(list: readonly SwatchOption<T>[], id: T): string =>
  (list.find((item) => item.id === id) ?? list[0]).hex;

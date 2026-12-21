export type GoalBackdropId = 'NONE' | 'MARATHON' | 'TRIATHLON' | 'TRAIL' | 'RECOVERY' | 'HYBRID' | 'CUSTOM';
export type AvatarBuildId = 'ENDURANCE' | 'ATHLETIC' | 'POWER';
export type AvatarPaletteId = 'CYAN' | 'EMERALD' | 'AMBER' | 'VIOLET' | 'CRIMSON';
export type AvatarBodyTypeId = 'MALE' | 'FEMALE' | 'NEUTRAL';
export type AvatarSkinToneId = 'FAIR' | 'LIGHT' | 'OLIVE' | 'TAN' | 'BROWN' | 'DEEP';
export type AvatarHairStyleId = 'BALD' | 'BUZZ' | 'SHORT' | 'LONG' | 'PONYTAIL';
export type AvatarHairColorId = 'BLACK' | 'DARK_BROWN' | 'CHESTNUT' | 'BLONDE' | 'RED' | 'SILVER';
export type AvatarOutfitId = 'COMPRESSION' | 'SINGLET' | 'TRISUIT' | 'TRAIL' | 'CYBER';
export type AvatarOutfitColorId = 'OBSIDIAN' | 'COBALT' | 'EMERALD' | 'SOLAR' | 'CRIMSON' | 'SNOW';
export type AvatarPoseId = 'IDLE' | 'ATHLETIC' | 'RUN';

export interface BioTwinPersonalizationDto {
  goalBackdrop: GoalBackdropId;
  customBackdropDataUrl: string | null;
  backdropOpacity: number;
  avatarBuild: AvatarBuildId;
  avatarPalette: AvatarPaletteId;
  avatarBodyType: AvatarBodyTypeId;
  avatarHeightCm: number;
  avatarMuscleMass: number;
  avatarSkinTone: AvatarSkinToneId;
  avatarHairStyle: AvatarHairStyleId;
  avatarHairColor: AvatarHairColorId;
  avatarOutfit: AvatarOutfitId;
  avatarOutfitColor: AvatarOutfitColorId;
  avatarPose: AvatarPoseId;
  autoRotate: boolean;
  pulseScale: number;
  athleteTag: string;
}

export const DEFAULT_PERSONALIZATION: BioTwinPersonalizationDto = {
  goalBackdrop: 'NONE',
  customBackdropDataUrl: null,
  backdropOpacity: 0.34,
  avatarBuild: 'ATHLETIC',
  avatarPalette: 'CYAN',
  avatarBodyType: 'MALE',
  avatarHeightCm: 178,
  avatarMuscleMass: 1.02,
  avatarSkinTone: 'LIGHT',
  avatarHairStyle: 'SHORT',
  avatarHairColor: 'DARK_BROWN',
  avatarOutfit: 'TRISUIT',
  avatarOutfitColor: 'COBALT',
  avatarPose: 'ATHLETIC',
  autoRotate: true,
  pulseScale: 1.0,
  athleteTag: '',
};

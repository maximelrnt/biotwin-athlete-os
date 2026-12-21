export type BioTwinThemeId = 'GLASS' | 'NIGHT' | 'KINETIC' | 'EDITORIAL' | 'CALM';

export interface BioTwinThemeMetaDto {
  id: BioTwinThemeId;
  label: string;
  swatchHex: string;
  isLight: boolean;
}

export const BIOTWIN_THEMES: readonly BioTwinThemeMetaDto[] = [
  { id: 'GLASS', label: 'Glass', swatchHex: '#38bdf8', isLight: false },
  { id: 'NIGHT', label: 'Night', swatchHex: '#a78bfa', isLight: false },
  { id: 'KINETIC', label: 'Kinetic', swatchHex: '#e85d38', isLight: false },
  { id: 'EDITORIAL', label: 'Editorial', swatchHex: '#d4a373', isLight: false },
  { id: 'CALM', label: 'Calm', swatchHex: '#0ea5e9', isLight: true },
] as const;

export const DEFAULT_BIOTWIN_THEME: BioTwinThemeId = 'GLASS';

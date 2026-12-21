import * as THREE from 'three';
import type { AnatomicalRegionId, BioTwinPersonalizationDto } from '@biotwin/shared-types';
import { getPaletteSpec } from '../../../personalization/domain/personalizationPresets';
import {
  getSwatchHex,
  HAIR_COLOR_OPTIONS,
  OUTFIT_COLOR_OPTIONS,
  SKIN_TONE_OPTIONS,
} from '../../../personalization/domain/rpgAvatarPresets';
import type { TwinRenderLayer } from '../../domain/twinTypes';

export interface HumanoidMaterials {
  skin: THREE.MeshPhysicalMaterial;
  hair: THREE.MeshStandardMaterial;
  kitPrimary: THREE.MeshPhysicalMaterial;
  kitDark: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  shoeSole: THREE.MeshStandardMaterial;
  eyeWhite: THREE.MeshStandardMaterial;
  iris: THREE.MeshStandardMaterial;
  heart: THREE.MeshStandardMaterial;
  lung: THREE.MeshStandardMaterial;
  brain: THREE.MeshStandardMaterial;
  bone: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createHumanoidMaterials(
  prefs: BioTwinPersonalizationDto,
  layer: TwinRenderLayer,
): HumanoidMaterials {
  const skinHex = getSwatchHex(SKIN_TONE_OPTIONS, prefs.avatarSkinTone);
  const hairHex = getSwatchHex(HAIR_COLOR_OPTIONS, prefs.avatarHairColor);
  const outfitHex = getSwatchHex(OUTFIT_COLOR_OPTIONS, prefs.avatarOutfitColor);
  const [pr, pg, pb] = getPaletteSpec(prefs.avatarPalette).rgb;
  const accentColor = new THREE.Color(pr / 255, pg / 255, pb / 255);

  const isCyber = prefs.avatarOutfit === 'CYBER';
  const isXrayLayer = layer === 'VASCULAR' || layer === 'NEURAL';
  const isWire = layer === 'WIREFRAME';
  const skinOpacity = isXrayLayer ? 0.24 : isCyber ? 0.86 : 1.0;

  const skin = new THREE.MeshPhysicalMaterial({
    color: isXrayLayer ? accentColor : new THREE.Color(skinHex),
    roughness: isCyber ? 0.32 : 0.56,
    metalness: isCyber ? 0.25 : 0.02,
    clearcoat: isCyber ? 0.45 : 0.12,
    clearcoatRoughness: 0.45,
    transparent: skinOpacity < 1,
    opacity: skinOpacity,
    wireframe: isWire,
  });

  const hair = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hairHex),
    roughness: 0.72,
    metalness: 0.08,
    transparent: isXrayLayer,
    opacity: isXrayLayer ? 0.22 : 1,
    wireframe: isWire,
  });

  const kitPrimary = new THREE.MeshPhysicalMaterial({
    color: isCyber ? new THREE.Color('#0f172a') : new THREE.Color(outfitHex),
    roughness: 0.44,
    metalness: isCyber ? 0.4 : 0.08,
    clearcoat: isCyber ? 0.6 : 0.08,
    emissive: isCyber ? accentColor : new THREE.Color('#000000'),
    emissiveIntensity: isCyber ? 0.22 : 0,
    transparent: isXrayLayer,
    opacity: isXrayLayer ? 0.2 : 1,
    wireframe: isWire,
  });

  const kitDark = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.62, metalness: 0.1, transparent: isXrayLayer, opacity: isXrayLayer ? 0.18 : 1, wireframe: isWire });
  const accent = new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.65, roughness: 0.25, metalness: 0.3 });
  const shoeSole = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.5, metalness: 0.05 });
  const eyeWhite = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.2, transparent: isXrayLayer, opacity: isXrayLayer ? 0.15 : 1 });
  const iris = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.15, transparent: isXrayLayer, opacity: isXrayLayer ? 0.15 : 1 });
  const heart = new THREE.MeshStandardMaterial({ color: '#f43f5e', emissive: '#e11d48', emissiveIntensity: 1.2, roughness: 0.3 });
  const lung = new THREE.MeshStandardMaterial({ color: '#7dd3fc', emissive: '#38bdf8', emissiveIntensity: 0.35, transparent: true, opacity: 0.38 });
  const brain = new THREE.MeshStandardMaterial({ color: '#a78bfa', emissive: '#8b5cf6', emissiveIntensity: 0.75, transparent: true, opacity: 0.78 });
  const bone = new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#94a3b8', emissiveIntensity: 0.25, roughness: 0.4 });

  return {
    skin, hair, kitPrimary, kitDark, accent, shoeSole, eyeWhite, iris, heart, lung, brain, bone,
    dispose: () => {
      [skin, hair, kitPrimary, kitDark, accent, shoeSole, eyeWhite, iris, heart, lung, brain, bone].forEach((m) => m.dispose());
    },
  };
}

export function tagRegion(obj: THREE.Object3D, region: AnatomicalRegionId): void {
  obj.userData.regionId = region;
  obj.traverse((child) => { child.userData.regionId = region; });
}

export function fatigueHex(ratio: number): number {
  if (ratio < 0.38) return 0x34d399;
  if (ratio < 0.72) return 0xfbbf24;
  return 0xfb7185;
}

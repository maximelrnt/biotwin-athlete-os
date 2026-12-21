import * as THREE from 'three';
import type { AnatomicalRegionId, BioTwinPersonalizationDto } from '@biotwin/shared-types';
import { getPaletteSpec } from '../../../personalization/domain/personalizationPresets';

export interface WorldRegionTarget {
  y: number;
  dist: number;
}

export const THREE_REGION_TARGETS: Record<AnatomicalRegionId | 'FULL', WorldRegionTarget> = {
  FULL: { y: 0.96, dist: 3.15 },
  HEAD_CNS: { y: 1.66, dist: 0.92 },
  CARDIO_THORAX: { y: 1.34, dist: 1.25 },
  UPPER_BODY: { y: 1.38, dist: 1.48 },
  CORE: { y: 1.1, dist: 1.28 },
  QUADS_GLUTES: { y: 0.68, dist: 1.42 },
  CALVES_HAMSTRINGS: { y: 0.28, dist: 1.34 },
};

export function createStudioLightingAndFloor(scene: THREE.Scene, prefs: BioTwinPersonalizationDto): THREE.Group {
  const group = new THREE.Group();
  const [pr, pg, pb] = getPaletteSpec(prefs.avatarPalette).rgb;
  const accent = new THREE.Color(pr / 255, pg / 255, pb / 255);

  const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x0f172a, 1.4);
  const key = new THREE.DirectionalLight(0xfff7ed, 1.95);
  key.position.set(2.4, 3.6, 3.2);
  const rim = new THREE.DirectionalLight(accent, 1.5);
  rim.position.set(-2.6, 2.2, -2.5);
  const fill = new THREE.DirectionalLight(0x93c5fd, 0.72);
  fill.position.set(-2.0, 1.1, 2.4);

  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.5, 64),
    new THREE.MeshBasicMaterial({ color: accent, side: THREE.DoubleSide, transparent: true, opacity: 0.58 }),
  );
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = 0.002;
  const floorDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 48),
    new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.09 }),
  );
  floorDisc.rotation.x = -Math.PI / 2;

  group.add(hemi, key, rim, fill, floorRing, floorDisc);
  scene.add(group);
  return group;
}

import * as THREE from 'three';
import type { AnatomicalRegionId, AvatarPoseId, BioTwinPersonalizationDto } from '@biotwin/shared-types';
import { getBodyProportions } from '../../../personalization/domain/rpgAvatarPresets';
import type { TwinRenderLayer } from '../../domain/twinTypes';
import { buildAnatomyOverlay, type AnatomyOverlayRefs } from './humanoidAnatomyOverlay';
import { buildLimbs, type LimbRig } from './humanoidLimbs';
import { createHumanoidMaterials } from './humanoidMaterials';
import { buildTorsoAndHead } from './humanoidTorsoAndHead';
export { createStudioLightingAndFloor, THREE_REGION_TARGETS } from './humanoidStudioSetup';

export interface BuiltHumanoid {
  root: THREE.Group;
  headPivot: THREE.Group;
  limbs: LimbRig;
  overlay: AnatomyOverlayRefs;
  dispose: () => void;
}

export function buildHumanoidAvatar(
  prefs: BioTwinPersonalizationDto,
  layer: TwinRenderLayer,
  loadMap: Map<AnatomicalRegionId, number>,
  selectedRegionId: AnatomicalRegionId | null,
): BuiltHumanoid {
  const mats = createHumanoidMaterials(prefs, layer);
  const props = getBodyProportions(prefs.avatarBodyType, prefs.avatarMuscleMass);
  const heightScale = Math.max(0.84, Math.min(1.18, prefs.avatarHeightCm / 178));

  const root = new THREE.Group();
  const { torsoGroup, headPivot } = buildTorsoAndHead(props, prefs.avatarBodyType, prefs.avatarHairStyle, prefs.avatarOutfit, mats);
  const limbs = buildLimbs(props, prefs.avatarOutfit, mats);
  const overlay = buildAnatomyOverlay(layer, loadMap, selectedRegionId, mats);
  root.add(torsoGroup, limbs.shoulderL, limbs.shoulderR, limbs.hipL, limbs.hipR, overlay.group);
  root.scale.setScalar(heightScale);

  const dispose = () => {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (obj.material instanceof THREE.Material) obj.material.dispose();
      }
    });
    mats.dispose();
  };
  return { root, headPivot, limbs, overlay, dispose };
}

export function applyHumanoidAnimation(
  avatar: BuiltHumanoid,
  pose: AvatarPoseId,
  timeSec: number,
  pulseHz: number,
  pulseScale: number,
): void {
  const breath = Math.sin(timeSec * 1.55);
  const pulse = (Math.max(0, Math.sin(timeSec * Math.PI * 2 * pulseHz)) ** 3) * pulseScale;
  avatar.overlay.heartMesh.scale.set(0.95 + pulse * 0.22, 1.15 + pulse * 0.26, 0.9 + pulse * 0.22);
  avatar.headPivot.rotation.x = breath * 0.02;

  const { shoulderL, shoulderR, elbowL, elbowR, hipL, hipR, kneeL, kneeR } = avatar.limbs;
  if (pose === 'RUN') {
    const stride = Math.sin(timeSec * 4.4);
    hipL.rotation.set(stride * 0.42, 0, -0.04); hipR.rotation.set(-stride * 0.42, 0, 0.04);
    kneeL.rotation.x = Math.max(0, -stride * 0.52); kneeR.rotation.x = Math.max(0, stride * 0.52);
    shoulderL.rotation.set(-stride * 0.48, 0, -0.18); shoulderR.rotation.set(stride * 0.48, 0, 0.18);
    elbowL.rotation.x = -1.15; elbowR.rotation.x = -1.15;
  } else if (pose === 'ATHLETIC') {
    shoulderL.rotation.set(-0.08 + breath * 0.02, 0, -0.2); shoulderR.rotation.set(-0.08 + breath * 0.02, 0, 0.2);
    elbowL.rotation.x = -0.32; elbowR.rotation.x = -0.32;
    hipL.rotation.set(0, 0, -0.05); hipR.rotation.set(0, 0, 0.05);
    kneeL.rotation.x = 0.04; kneeR.rotation.x = 0.04;
  } else {
    shoulderL.rotation.set(0, 0, -0.14 - breath * 0.015); shoulderR.rotation.set(0, 0, 0.14 + breath * 0.015);
    elbowL.rotation.x = -0.12; elbowR.rotation.x = -0.12;
    hipL.rotation.set(0, 0, -0.03); hipR.rotation.set(0, 0, 0.03);
    kneeL.rotation.x = 0; kneeR.rotation.x = 0;
  }
}

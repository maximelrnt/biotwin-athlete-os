import * as THREE from 'three';
import type { AvatarOutfitId } from '@biotwin/shared-types';
import type { BodyProportions } from '../../../personalization/domain/rpgAvatarPresets';
import { tagRegion, type HumanoidMaterials } from './humanoidMaterials';

export interface LimbRig {
  shoulderL: THREE.Group; shoulderR: THREE.Group;
  elbowL: THREE.Group; elbowR: THREE.Group;
  hipL: THREE.Group; hipR: THREE.Group;
  kneeL: THREE.Group; kneeR: THREE.Group;
}

function buildArm(side: -1 | 1, p: BodyProportions, outfit: AvatarOutfitId, mats: HumanoidMaterials): { shoulder: THREE.Group; elbow: THREE.Group } {
  const shoulder = new THREE.Group();
  shoulder.position.set(side * 0.228 * p.shoulder, 1.46, 0);
  const sleeve = outfit === 'COMPRESSION' || outfit === 'CYBER';
  const deltoid = new THREE.Mesh(new THREE.SphereGeometry(0.064 * p.limb, 22, 18), sleeve ? mats.kitPrimary : mats.skin);
  const upperArm = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0.041 * p.limb, -0.28),
      new THREE.Vector2(0.054 * p.limb, -0.14),
      new THREE.Vector2(0.06 * p.limb, -0.01),
    ], 24),
    sleeve ? mats.kitPrimary : mats.skin,
  );
  shoulder.add(deltoid, upperArm);

  const elbow = new THREE.Group();
  elbow.position.y = -0.28;
  const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.04 * p.limb, 18, 14), sleeve ? mats.kitPrimary : mats.skin);
  const forearm = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0.026 * p.limb, -0.25),
      new THREE.Vector2(0.042 * p.limb, -0.09),
      new THREE.Vector2(0.039 * p.limb, 0),
    ], 22),
    outfit === 'CYBER' ? mats.kitPrimary : mats.skin,
  );
  // Sculpted rounded hand + thumb
  const palm = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.048, 8, 14), mats.skin);
  palm.scale.set(0.68, 1.0, 1.15); palm.position.set(0, -0.285, 0.008);
  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.028, 6, 10), mats.skin);
  thumb.rotation.x = 0.55; thumb.position.set(-side * 0.01, -0.275, 0.032);
  elbow.add(elbowJoint, forearm, palm, thumb);
  shoulder.add(elbow);
  tagRegion(shoulder, 'UPPER_BODY');
  return { shoulder, elbow };
}

function buildLeg(side: -1 | 1, p: BodyProportions, outfit: AvatarOutfitId, mats: HumanoidMaterials): { hip: THREE.Group; knee: THREE.Group } {
  const hip = new THREE.Group();
  hip.position.set(side * 0.1 * p.hip, 0.87, 0);
  const shortMat = outfit === 'TRAIL' ? mats.kitDark : mats.kitPrimary;

  const thigh = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0.056 * p.limb, -0.43),
      new THREE.Vector2(0.081 * p.limb, -0.24),
      new THREE.Vector2(0.092 * p.limb, -0.06),
      new THREE.Vector2(0.084 * p.limb, 0.02),
    ], 26),
    outfit === 'COMPRESSION' || outfit === 'CYBER' ? mats.kitPrimary : mats.skin,
  );
  const shortHem = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0.086 * p.limb, -0.2),
      new THREE.Vector2(0.095 * p.limb, -0.08),
      new THREE.Vector2(0.092 * p.limb, 0.02),
    ], 26),
    shortMat,
  );
  hip.add(thigh, shortHem);
  tagRegion(hip, 'QUADS_GLUTES');

  const knee = new THREE.Group();
  knee.position.y = -0.43;
  const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.052 * p.limb, 20, 16), outfit === 'CYBER' ? mats.kitPrimary : mats.skin);
  const calf = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0.035 * p.limb, -0.41),
      new THREE.Vector2(0.047 * p.limb, -0.27),
      new THREE.Vector2(0.061 * p.limb, -0.13),
      new THREE.Vector2(0.051 * p.limb, 0),
    ], 26),
    outfit === 'CYBER' ? mats.kitPrimary : mats.skin,
  );
  // Sleek rounded running shoe
  const shoeUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.125, 8, 18), mats.kitDark);
  shoeUpper.rotation.x = Math.PI / 2; shoeUpper.scale.set(1.0, 1.0, 0.88); shoeUpper.position.set(0, -0.428, 0.048);
  const shoeSole = new THREE.Mesh(new THREE.CapsuleGeometry(0.043, 0.135, 8, 18), mats.shoeSole);
  shoeSole.rotation.x = Math.PI / 2; shoeSole.scale.set(1.06, 1.0, 0.36); shoeSole.position.set(0, -0.456, 0.048);
  const stripe = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.1, 6, 10), mats.accent);
  stripe.rotation.x = Math.PI / 2; stripe.position.set(side * 0.042, -0.432, 0.048);

  knee.add(kneeCap, calf, shoeUpper, shoeSole, stripe);
  tagRegion(knee, 'CALVES_HAMSTRINGS');
  hip.add(knee);
  return { hip, knee };
}

export function buildLimbs(p: BodyProportions, outfit: AvatarOutfitId, mats: HumanoidMaterials): LimbRig {
  const leftArm = buildArm(-1, p, outfit, mats);
  const rightArm = buildArm(1, p, outfit, mats);
  const leftLeg = buildLeg(-1, p, outfit, mats);
  const rightLeg = buildLeg(1, p, outfit, mats);
  return {
    shoulderL: leftArm.shoulder, shoulderR: rightArm.shoulder,
    elbowL: leftArm.elbow, elbowR: rightArm.elbow,
    hipL: leftLeg.hip, hipR: rightLeg.hip,
    kneeL: leftLeg.knee, kneeR: rightLeg.knee,
  };
}

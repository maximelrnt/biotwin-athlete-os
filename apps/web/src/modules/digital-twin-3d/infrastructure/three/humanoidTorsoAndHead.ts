import * as THREE from 'three';
import type { AvatarBodyTypeId, AvatarHairStyleId, AvatarOutfitId } from '@biotwin/shared-types';
import type { BodyProportions } from '../../../personalization/domain/rpgAvatarPresets';
import { tagRegion, type HumanoidMaterials } from './humanoidMaterials';

export function buildHair(style: AvatarHairStyleId, mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  if (style === 'BALD') return g;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.6), mat);
  cap.position.set(0, 0.025, -0.012);
  cap.scale.set(0.96, 1.1, 1.05);
  g.add(cap);
  if (style === 'SHORT') {
    const crest = new THREE.Mesh(new THREE.SphereGeometry(0.082, 20, 14), mat);
    crest.position.set(0, 0.115, 0.022);
    crest.scale.set(1.02, 0.56, 1.18);
    g.add(crest);
  } else if (style === 'LONG') {
    const back = new THREE.Mesh(new THREE.CapsuleGeometry(0.098, 0.22, 10, 18), mat);
    back.position.set(0, -0.1, -0.068);
    back.rotation.x = 0.12;
    back.scale.set(1.04, 1.0, 0.62);
    g.add(back);
  } else if (style === 'PONYTAIL') {
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 14), mat);
    knot.position.set(0, 0.04, -0.122);
    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.15, 8, 16), mat);
    tail.rotation.x = 0.38;
    tail.position.set(0, -0.055, -0.168);
    g.add(knot, tail);
  }
  return g;
}

export function buildTorsoAndHead(
  p: BodyProportions,
  bodyType: AvatarBodyTypeId,
  hairStyle: AvatarHairStyleId,
  outfit: AvatarOutfitId,
  mats: HumanoidMaterials,
): { torsoGroup: THREE.Group; headPivot: THREE.Group } {
  const torsoGroup = new THREE.Group();
  const torsoMat = outfit === 'SINGLET' || outfit === 'TRISUIT' || outfit === 'TRAIL' || outfit === 'COMPRESSION' || outfit === 'CYBER' ? mats.kitPrimary : mats.skin;

  const torsoPts = [
    new THREE.Vector2(0.035, -0.01), new THREE.Vector2(0.148 * p.hip, 0.035),
    new THREE.Vector2(0.162 * p.hip, 0.12), new THREE.Vector2(0.13 * p.waist, 0.25),
    new THREE.Vector2(0.144 * p.waist, 0.36), new THREE.Vector2(0.175 * p.chest, 0.48),
    new THREE.Vector2(0.188 * p.shoulder, 0.58), new THREE.Vector2(0.148 * p.shoulder, 0.64),
    new THREE.Vector2(0.068, 0.665),
  ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 36), torsoMat);
  torso.scale.set(1.06, 1, 0.72);
  torso.position.y = 0.88;
  tagRegion(torso, 'CORE');
  torsoGroup.add(torso);

  // Subtle blended chest contour (avoid bolted-on look)
  for (const side of [-1, 1]) {
    const pec = new THREE.Mesh(new THREE.SphereGeometry(bodyType === 'FEMALE' ? 0.064 : 0.068, 22, 16), torsoMat);
    pec.position.set(side * 0.066 * p.chest, 1.36, 0.072 * p.chest);
    pec.scale.set(1.12, bodyType === 'FEMALE' ? 0.88 : 0.7, bodyType === 'FEMALE' ? 0.72 : 0.48);
    tagRegion(pec, 'CARDIO_THORAX');
    torsoGroup.add(pec);
  }

  // Smooth rounded pelvis/shorts blending into hips
  const shortPts = [
    new THREE.Vector2(0.135 * p.hip, 0.0), new THREE.Vector2(0.164 * p.hip, 0.06),
    new THREE.Vector2(0.165 * p.hip, 0.14), new THREE.Vector2(0.142 * p.hip, 0.2),
  ];
  const shorts = new THREE.Mesh(new THREE.LatheGeometry(shortPts, 32), outfit === 'TRISUIT' || outfit === 'COMPRESSION' ? mats.kitPrimary : mats.kitDark);
  shorts.scale.set(1.05, 1, 0.74);
  shorts.position.y = 0.84;
  tagRegion(shorts, 'QUADS_GLUTES');
  torsoGroup.add(shorts);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.144 * p.waist, 0.007, 10, 36), mats.accent);
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.06, 0.73, 1);
  belt.position.y = 1.05;
  torsoGroup.add(belt);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.066, 0.145, 22), mats.skin);
  neck.position.y = 1.565;
  tagRegion(neck, 'HEAD_CNS');
  torsoGroup.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.y = 1.665;
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.11, 32, 24), mats.skin);
  cranium.scale.set(0.93, 1.15, 1.01);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.075, 22, 16), mats.skin);
  jaw.position.set(0, -0.054, 0.022);
  jaw.scale.set(bodyType === 'FEMALE' ? 0.82 : 0.94, 0.94, 0.92);
  const nose = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.024, 6, 10), mats.skin);
  nose.rotation.x = 0.25;
  nose.position.set(0, -0.002, 0.108);
  headPivot.add(cranium, jaw, nose);

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), mats.skin);
    ear.position.set(side * 0.102, 0.004, -0.005);
    ear.scale.set(0.45, 1.0, 0.8);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.012, 14, 12), mats.eyeWhite);
    eye.position.set(side * 0.036, 0.022, 0.095);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 12, 10), mats.iris);
    pupil.position.set(side * 0.036, 0.022, 0.105);
    headPivot.add(ear, eye, pupil);
  }
  headPivot.add(buildHair(hairStyle, mats.hair));
  tagRegion(headPivot, 'HEAD_CNS');
  torsoGroup.add(headPivot);
  return { torsoGroup, headPivot };
}

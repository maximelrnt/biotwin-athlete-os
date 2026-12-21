import * as THREE from 'three';
import type { AnatomicalRegionId } from '@biotwin/shared-types';
import type { TwinRenderLayer } from '../../domain/twinTypes';
import { fatigueHex, type HumanoidMaterials } from './humanoidMaterials';

export interface AnatomyOverlayRefs {
  group: THREE.Group;
  heartMesh: THREE.Mesh;
}

export function buildAnatomyOverlay(
  layer: TwinRenderLayer,
  loadMap: Map<AnatomicalRegionId, number>,
  selectedRegionId: AnatomicalRegionId | null,
  mats: HumanoidMaterials,
): AnatomyOverlayRefs {
  const group = new THREE.Group();

  const heartMesh = new THREE.Mesh(new THREE.SphereGeometry(0.056, 18, 16), mats.heart);
  heartMesh.position.set(0.036, 1.33, 0.045);
  heartMesh.scale.set(0.95, 1.15, 0.9);
  heartMesh.visible = layer === 'VASCULAR' || layer === 'WIREFRAME';
  group.add(heartMesh);

  if (layer === 'VASCULAR') {
    for (const side of [-1, 1]) {
      const lung = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), mats.lung);
      lung.position.set(side * 0.072, 1.34, 0.015);
      lung.scale.set(0.85, 1.35, 0.85);
      group.add(lung);
    }
  }

  if (layer === 'NEURAL') {
    for (const side of [-1, 1]) {
      const hemi = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 12), mats.brain);
      hemi.position.set(side * 0.03, 1.69, 0.0);
      hemi.scale.set(0.9, 1.0, 1.25);
      group.add(hemi);
    }
  }

  if (layer === 'NEURAL') {
    for (let i = 0; i < 8; i++) {
      const vert = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.032, 10), mats.bone);
      vert.position.set(0, 1.06 + i * 0.065, -0.055);
      group.add(vert);
    }
  }

  if (layer === 'MUSCULAR' || selectedRegionId) {
    const rings: { id: AnatomicalRegionId; y: number; r: number }[] = [
      { id: 'HEAD_CNS', y: 1.66, r: 0.2 },
      { id: 'CARDIO_THORAX', y: 1.34, r: 0.34 },
      { id: 'CORE', y: 1.12, r: 0.28 },
      { id: 'UPPER_BODY', y: 1.44, r: 0.38 },
      { id: 'QUADS_GLUTES', y: 0.68, r: 0.3 },
      { id: 'CALVES_HAMSTRINGS', y: 0.26, r: 0.25 },
    ];
    for (const ring of rings) {
      const ratio = loadMap.get(ring.id) ?? 0.3;
      const isSel = ring.id === selectedRegionId;
      if (layer !== 'MUSCULAR' && !isSel) continue;
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(ring.r, isSel ? 0.006 : 0.004, 10, 48),
        new THREE.MeshBasicMaterial({
          color: fatigueHex(ratio),
          transparent: true,
          opacity: isSel ? 0.52 : 0.28,
        }),
      );
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = ring.y;
      group.add(mesh);
    }
  }

  return { group, heartMesh };
}

import type { AnatomicalRegionId } from '@biotwin/shared-types';

export type TwinRenderLayer = 'HOLOGRAM' | 'WIREFRAME' | 'MUSCULAR' | 'VASCULAR' | 'NEURAL';

export interface TwinLayerMeta {
  id: TwinRenderLayer;
  label: string;
}

export const TWIN_RENDER_LAYERS: readonly TwinLayerMeta[] = [
  { id: 'HOLOGRAM', label: 'Holo' },
  { id: 'WIREFRAME', label: 'Mesh' },
  { id: 'MUSCULAR', label: 'Muscle' },
  { id: 'VASCULAR', label: 'Cardio' },
  { id: 'NEURAL', label: 'Neuro' },
] as const;

export interface TwinVertex {
  x: number;
  y: number;
  z: number;
  region: AnatomicalRegionId;
  seed: number;
}

export interface TwinEdge {
  a: number;
  b: number;
  region: AnatomicalRegionId;
}

export interface AnatomyPolyline {
  points: { x: number; y: number; z: number }[];
  region: AnatomicalRegionId;
  kind: 'MUSCLE' | 'VESSEL' | 'NERVE' | 'BONE' | 'RIB';
}

export interface AnatomyOrgan {
  id: 'BRAIN_L' | 'BRAIN_R' | 'HEART' | 'LUNG_L' | 'LUNG_R' | 'PELVIS' | 'KNEE_L' | 'KNEE_R';
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  region: AnatomicalRegionId;
}

export interface TwinMesh {
  vertices: TwinVertex[];
  edges: TwinEdge[];
  silhouetteLeft: { x: number; y: number; z: number; region: AnatomicalRegionId }[];
  silhouetteRight: { x: number; y: number; z: number; region: AnatomicalRegionId }[];
  polylines: AnatomyPolyline[];
  organs: AnatomyOrgan[];
}

export function heatRgb(ratio: number): [number, number, number] {
  if (ratio < 0.38) return [52, 211, 153];
  if (ratio < 0.72) return [251, 191, 36];
  return [251, 113, 133];
}

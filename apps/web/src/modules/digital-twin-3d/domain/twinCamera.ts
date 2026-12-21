import type { AnatomicalRegionId } from '@biotwin/shared-types';

export const REGION_ZOOM_SHORTCUTS: readonly { id: AnatomicalRegionId | null; label: string }[] = [
  { id: null, label: 'Entier' },
  { id: 'HEAD_CNS', label: 'Tête' },
  { id: 'CARDIO_THORAX', label: 'Cardio' },
  { id: 'UPPER_BODY', label: 'Épaules' },
  { id: 'CORE', label: 'Tronc' },
  { id: 'QUADS_GLUTES', label: 'Quads' },
  { id: 'CALVES_HAMSTRINGS', label: 'Mollets' },
] as const;

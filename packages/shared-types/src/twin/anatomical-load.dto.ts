export type AnatomicalRegionId =
  | 'HEAD_CNS'
  | 'CARDIO_THORAX'
  | 'CORE'
  | 'UPPER_BODY'
  | 'QUADS_GLUTES'
  | 'CALVES_HAMSTRINGS';

export interface AnatomicalRegionLoadDto {
  regionId: AnatomicalRegionId;
  label: string;
  fatigueRatio: number;
  status: 'FRAIS' | 'ACTIF' | 'SURCHARGE';
  recommendation: string;
}

export interface AnatomicalLoadDto {
  pulseHz: number;
  restingHrBpm: number;
  regions: AnatomicalRegionLoadDto[];
}

export type BrainNodeKind = 'WORKOUT' | 'HRV_ALERT' | 'HABIT' | 'RACE_MILESTONE' | 'NOTE';

export interface BrainNodeDto {
  id: string;
  label: string;
  kind: BrainNodeKind;
  weight: number;
  detail: string;
}

export interface BrainEdgeDto {
  source: string;
  target: string;
  relation: string;
  strength: number;
}

export interface BrainNoteDto {
  id: string;
  content: string;
  createdAt: string;
}

export interface AthleteBrainDto {
  nodes: BrainNodeDto[];
  edges: BrainEdgeDto[];
  notes: BrainNoteDto[];
}

export interface BrainQueryResponseDto {
  query: string;
  answer: string;
  referencedNodeIds: string[];
}

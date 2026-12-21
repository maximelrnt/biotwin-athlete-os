export interface AgentSpec {
  id: string;
  name: string;
  color: string;
  phaseOffset: number;
}

export const XRAY_AGENTS: readonly AgentSpec[] = [
  { id: 'shell', name: 'ShellAgent', color: '#38bdf8', phaseOffset: 0.0 },
  { id: 'bio', name: 'BioAgent', color: '#34d399', phaseOffset: 0.8 },
  { id: 'science', name: 'ScienceAgent', color: '#f97316', phaseOffset: 1.7 },
  { id: 'twin', name: 'TwinAgent', color: '#fb7185', phaseOffset: 2.4 },
  { id: 'coach', name: 'CoachAgent', color: '#a78bfa', phaseOffset: 3.1 },
  { id: 'led', name: 'LedAgent', color: '#fb923c', phaseOffset: 4.0 },
  { id: 'habit', name: 'HabitAgent', color: '#f472b6', phaseOffset: 4.9 },
  { id: 'brain', name: 'BrainAgent', color: '#22d3ee', phaseOffset: 5.7 },
] as const;

export function sampleAgentPoint(
  agent: AgentSpec,
  timeSec: number,
  speed: 1 | 2,
  viewportW: number,
  viewportH: number,
  targetX?: number,
  targetY?: number,
): { x: number; y: number } {
  const t = timeSec * 0.55 * speed + agent.phaseOffset;
  if (targetX !== undefined && targetY !== undefined) {
    return {
      x: targetX + Math.sin(t * 2.1) * 18,
      y: targetY + Math.cos(t * 1.7) * 12,
    };
  }
  const rx = Math.max(120, viewportW * 0.34);
  const ry = Math.max(90, viewportH * 0.3);
  return {
    x: viewportW * 0.5 + Math.cos(t) * rx,
    y: viewportH * 0.48 + Math.sin(t * 1.35) * ry,
  };
}

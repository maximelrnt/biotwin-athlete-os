import type { BrainEdgeDto, BrainNodeDto } from '@biotwin/shared-types';

export interface SimNode extends BrainNodeDto {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function initSimNodes(nodes: BrainNodeDto[], width: number, height: number): SimNode[] {
  const cx = width * 0.5;
  const cy = height * 0.5;
  const r = Math.min(width, height) * 0.3;
  return nodes.map((node, idx) => {
    const angle = (idx / Math.max(1, nodes.length)) * Math.PI * 2;
    return {
      ...node,
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
      vx: 0,
      vy: 0,
    };
  });
}

export function stepForceSimulation(
  nodes: SimNode[],
  edges: BrainEdgeDto[],
  width: number,
  height: number,
  pinnedId: string | null,
): void {
  const cx = width * 0.5;
  const cy = height * 0.5;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distSq = dx * dx + dy * dy + 80;
      const dist = Math.sqrt(distSq);
      const rep = 3400 / distSq;
      const fx = (dx / dist) * rep;
      const fy = (dy / dist) * rep;
      a.vx -= fx;
      a.vy -= fy;
      b.vx += fx;
      b.vy += fy;
    }
  }

  for (const edge of edges) {
    const a = byId.get(edge.source);
    const b = byId.get(edge.target);
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const stretch = (dist - 132) * 0.015 * edge.strength;
    const fx = (dx / dist) * stretch;
    const fy = (dy / dist) * stretch;
    a.vx += fx;
    a.vy += fy;
    b.vx -= fx;
    b.vy -= fy;
  }

  for (const n of nodes) {
    if (n.id === pinnedId) continue;
    n.vx = (n.vx + (cx - n.x) * 0.0025) * 0.85;
    n.vy = (n.vy + (cy - n.y) * 0.0025) * 0.85;
    n.x = Math.max(38, Math.min(width - 38, n.x + n.vx));
    n.y = Math.max(28, Math.min(height - 28, n.y + n.vy));
  }
}

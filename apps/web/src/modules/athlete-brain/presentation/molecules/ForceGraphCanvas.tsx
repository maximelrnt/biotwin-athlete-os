'use client';

import React, { useEffect, useRef } from 'react';
import type { BrainEdgeDto, BrainNodeDto, BrainNodeKind } from '@biotwin/shared-types';
import { initSimNodes, stepForceSimulation, type SimNode } from '../../domain/forceSimulation';

interface ForceGraphCanvasProps {
  nodes: BrainNodeDto[];
  edges: BrainEdgeDto[];
  highlightedIds: string[];
}

const KIND_COLOR: Record<BrainNodeKind, string> = {
  RACE_MILESTONE: '#f97316',
  HRV_ALERT: '#34d399',
  WORKOUT: '#38bdf8',
  HABIT: '#a78bfa',
  NOTE: '#fbbf24',
};

export function ForceGraphCanvas({ nodes, edges, highlightedIds }: ForceGraphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<SimNode[]>([]);
  const dragRef = useRef<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width);
    const h = Math.max(280, rect.height);
    simRef.current = initSimNodes(nodes, w, h);

    let rafId = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const tick = () => {
      const r = canvas.getBoundingClientRect();
      const sim = simRef.current;
      stepForceSimulation(sim, edges, r.width, r.height, dragRef.current);
      const map = new Map(sim.map((n) => [n.id, n]));

      ctx.clearRect(0, 0, r.width, r.height);
      ctx.lineWidth = 1.1;
      for (const e of edges) {
        const a = map.get(e.source);
        const b = map.get(e.target);
        if (!a || !b) continue;
        ctx.strokeStyle = 'rgba(148,163,184,0.28)';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const n of sim) {
        const isHi = highlightedIds.includes(n.id);
        const rad = 8 + n.weight * 9 + (isHi ? 4 : 0);
        const col = KIND_COLOR[n.kind];
        ctx.fillStyle = col;
        ctx.globalAlpha = isHi || highlightedIds.length === 0 ? 0.92 : 0.4;
        ctx.beginPath();
        ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y + rad + 12);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    rafId = window.requestAnimationFrame(tick);
    return () => { window.removeEventListener('resize', resize); window.cancelAnimationFrame(rafId); };
  }, [edges, highlightedIds, nodes]);

  return (
    <canvas
      ref={canvasRef}
      data-bt-layer="AthleteBrainGraph"
      data-bt-agent="BrainAgent"
      onPointerDown={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const hit = simRef.current.find((n) => Math.hypot(n.x - px, n.y - py) < 22);
        dragRef.current = hit?.id ?? null;
      }}
      onPointerMove={(e) => {
        if (!dragRef.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        const hit = simRef.current.find((n) => n.id === dragRef.current);
        if (hit) { hit.x = e.clientX - r.left; hit.y = e.clientY - r.top; }
      }}
      onPointerUp={() => { dragRef.current = null; }}
      onPointerLeave={() => { dragRef.current = null; }}
      className="h-[360px] w-full cursor-grab rounded-2xl active:cursor-grabbing"
      aria-label="Graphe de connaissances physiologiques Athlete Brain"
    />
  );
}

'use client';

import React from 'react';

interface AgentControlDockProps {
  xrayEnabled: boolean;
  tourRunning: boolean;
  speed: 1 | 2;
  layerCount: number;
  agentCount: number;
  onToggleXray: () => void;
  onToggleTour: () => void;
  onToggleSpeed: () => void;
}

export function AgentControlDock({
  xrayEnabled,
  tourRunning,
  speed,
  layerCount,
  agentCount,
  onToggleXray,
  onToggleTour,
  onToggleSpeed,
}: AgentControlDockProps) {
  return (
    <div
      role="region"
      aria-label="Contrôles BioTwin X-Ray Multi-Agents"
      className="bt-card-strong fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[#0D99FF]/40 px-3.5 py-1.5 shadow-2xl md:flex"
    >
      <span className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--bt-text)' }}>
        <i className="h-2 w-2 rounded-full bg-[#0D99FF]" />
        {agentCount} agents
      </span>
      <span className="font-mono-tech hidden text-[10px] sm:inline" style={{ color: 'var(--bt-muted)' }}>
        | {layerCount} layers
      </span>
      <button
        type="button"
        onClick={onToggleXray}
        className="font-mono-tech rounded-full px-2.5 py-1 text-[10px] font-bold transition"
        style={{
          background: xrayEnabled ? '#0D99FF' : 'rgba(148,163,184,0.16)',
          color: xrayEnabled ? '#ffffff' : 'var(--bt-text)',
        }}
      >
        {xrayEnabled ? 'X-Ray ON' : 'X-Ray'}
      </button>
      {xrayEnabled && (
        <>
          <button
            type="button"
            onClick={onToggleTour}
            className="font-mono-tech rounded-full border border-[#0D99FF]/50 px-2.5 py-1 text-[10px] font-bold text-[#0D99FF]"
          >
            {tourRunning ? '⏸ Pause' : '▶ Tour'}
          </button>
          <button
            type="button"
            onClick={onToggleSpeed}
            className="font-mono-tech rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold"
            style={{ color: 'var(--bt-text)' }}
          >
            {speed}x
          </button>
        </>
      )}
    </div>
  );
}

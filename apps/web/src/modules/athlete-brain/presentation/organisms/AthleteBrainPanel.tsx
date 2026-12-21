'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useAthleteBrain } from '../../application/hooks/useAthleteBrain';
import { BrainMemoryList } from '../molecules/BrainMemoryList';
import { BrainCoachPromptBar } from '../molecules/BrainCoachPromptBar';

const ForceGraphCanvas = dynamic(
  () => import('../molecules/ForceGraphCanvas').then((m) => m.ForceGraphCanvas),
  { ssr: false, loading: () => <div className="flex h-[360px] items-center justify-center text-xs" style={{ color: 'var(--bt-muted)' }}>Chargement du graphe…</div> },
);

export function AthleteBrainPanel() {
  const { brain, lastAnswer, isLoading, isWorking, error, reload, addNote, askCoach } = useAthleteBrain();

  if (isLoading && !brain) {
    return (
      <div className="bt-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--bt-muted)' }}>
        Synthèse du graphe causal Athlete Brain…
      </div>
    );
  }

  if (error || !brain) {
    return (
      <div className="bt-card flex flex-col items-center gap-3 rounded-3xl p-8">
        <p className="text-sm text-rose-300">{error ?? 'Graphe indisponible.'}</p>
        <button type="button" onClick={() => void reload()} className="rounded-full px-4 py-1.5 text-xs font-semibold" style={{ background: 'var(--bt-accent)', color: '#03101d' }}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="bt-card rounded-3xl p-4 lg:col-span-8">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-muted)' }}>
              Force-Directed Graph · Glisser un nœud
            </span>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--bt-accent-2)' }}>
              {brain.nodes.length} nœuds · {brain.edges.length} liens
            </span>
          </div>
          <ForceGraphCanvas
            nodes={brain.nodes}
            edges={brain.edges}
            highlightedIds={lastAnswer?.referencedNodeIds ?? []}
          />
        </section>
        <div className="lg:col-span-4">
          <BrainMemoryList notes={brain.notes} isWorking={isWorking} onAddNote={addNote} />
        </div>
      </div>

      <BrainCoachPromptBar lastAnswer={lastAnswer} isWorking={isWorking} onAsk={askCoach} />
    </div>
  );
}

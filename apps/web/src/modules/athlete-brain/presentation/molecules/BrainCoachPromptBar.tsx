'use client';

import React, { useState } from 'react';
import type { BrainQueryResponseDto } from '@biotwin/shared-types';

interface BrainCoachPromptBarProps {
  lastAnswer: BrainQueryResponseDto | null;
  isWorking: boolean;
  onAsk: (query: string) => Promise<void>;
}

const QUICK_PROMPTS = [
  'Quelle est ma VFC et récupération ?',
  'Mon ACWR autorise-t-il le seuil ?',
  'Quel fueling pour la sortie 70.3 ?',
];

export function BrainCoachPromptBar({ lastAnswer, isWorking, onAsk }: BrainCoachPromptBarProps) {
  const [query, setQuery] = useState('');

  const submit = (text: string) => {
    if (!text.trim()) return;
    void onAsk(text.trim());
    setQuery('');
  };

  return (
    <section
      data-bt-layer="BrainCoachPromptBar"
      data-bt-agent="BrainAgent"
      className="bt-card space-y-3 rounded-3xl p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--bt-accent)' }}>
          Coach local · Hors-ligne
        </span>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => submit(q)}
              className="rounded-full border px-2.5 py-1 text-[10px] transition hover:opacity-85"
              style={{ borderColor: 'var(--bt-border)', color: 'var(--bt-muted)' }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); submit(query); }}
        className="flex gap-2"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Interroge ton jumeau (VFC, ACWR, sommeil, 70.3…)"
          className="flex-1 rounded-2xl border px-4 py-2.5 text-sm outline-none"
          style={{ background: 'rgba(148,163,184,0.08)', borderColor: 'var(--bt-border)', color: 'var(--bt-text)' }}
        />
        <button
          type="submit"
          disabled={isWorking || !query.trim()}
          className="rounded-2xl px-5 py-2.5 text-xs font-bold transition disabled:opacity-50"
          style={{ background: 'var(--bt-accent-2)', color: '#03101d' }}
        >
          {isWorking ? '…' : 'Analyser'}
        </button>
      </form>

      {lastAnswer && (
        <div className="bt-card-strong rounded-2xl p-4 text-sm leading-relaxed" style={{ color: 'var(--bt-text)' }}>
          <div className="font-mono-tech mb-1 text-[10px] uppercase" style={{ color: 'var(--bt-muted)' }}>
            Réponse liée à {lastAnswer.referencedNodeIds.length} nœud(s)
          </div>
          {lastAnswer.answer}
        </div>
      )}
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import type { BrainNoteDto } from '@biotwin/shared-types';

interface BrainMemoryListProps {
  notes: BrainNoteDto[];
  isWorking: boolean;
  onAddNote: (content: string) => Promise<void>;
}

export function BrainMemoryList({ notes, isWorking, onAddNote }: BrainMemoryListProps) {
  const [draft, setDraft] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    void onAddNote(draft.trim()).then(() => setDraft(''));
  };

  return (
    <section
      data-bt-layer="BrainMemoryList"
      data-bt-agent="BrainAgent"
      className="bt-card flex flex-col justify-between gap-4 rounded-3xl p-5"
    >
      <div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
          Mémoire persistante · SQLite
        </span>
        <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
          Souvenirs du jumeau
        </h3>
      </div>

      <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
        {notes.map((n) => (
          <div key={n.id} className="bt-card-strong rounded-2xl p-3 text-xs leading-relaxed" style={{ color: 'var(--bt-text)' }}>
            {n.content}
          </div>
        ))}
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ajouter une observation…"
          className="flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
          style={{ background: 'rgba(148,163,184,0.08)', borderColor: 'var(--bt-border)', color: 'var(--bt-text)' }}
        />
        <button
          type="submit"
          disabled={isWorking || !draft.trim()}
          className="rounded-xl px-3.5 py-2 text-xs font-semibold transition disabled:opacity-50"
          style={{ background: 'var(--bt-accent)', color: '#03101d' }}
        >
          Mémoriser
        </button>
      </form>
    </section>
  );
}

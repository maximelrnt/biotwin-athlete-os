'use client';

import React, { useState } from 'react';
import { BIOTWIN_PLAYLIST, type PlaylistEpisode } from '../../domain/biotwinPlaylist';

export function PlaylistEpisodeNav() {
  const [activeId, setActiveId] = useState<PlaylistEpisode['id']>('os');

  return (
    <nav
      aria-label="Playlist BioTwin — 4 épisodes"
      data-bt-layer="PlaylistEpisodeNav"
      data-bt-agent="ShellAgent"
      className="bt-card sticky top-20 z-20 flex flex-wrap items-center justify-between gap-2 rounded-3xl p-2 sm:p-2.5"
    >
      <span className="font-mono-tech hidden px-3 text-[10px] font-bold uppercase tracking-[0.2em] lg:inline" style={{ color: 'var(--bt-accent-2)' }}>
        Playlist BioTwin
      </span>
      <div className="flex flex-1 flex-wrap items-center gap-1.5 lg:justify-end">
        {BIOTWIN_PLAYLIST.map((ep) => {
          const active = ep.id === activeId;
          return (
            <a
              key={ep.id}
              href={ep.anchor}
              onClick={() => setActiveId(ep.id)}
              aria-current={active ? 'true' : undefined}
              className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 text-[11px] font-semibold transition"
              style={{
                borderColor: active ? 'var(--bt-accent)' : 'var(--bt-border)',
                background: active ? 'var(--bt-accent)' : 'var(--bt-surface-strong)',
                color: active ? 'var(--bt-bg)' : 'var(--bt-muted)',
              }}
            >
              <span>{ep.episodeNumber}</span>
              <span className="hidden sm:inline">· {ep.shortTitle}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

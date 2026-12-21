'use client';

import React from 'react';
import type { OsModuleId } from '@biotwin/shared-types';

interface ModulePlaceholderCardProps {
  moduleId: OsModuleId;
  title: string;
  subtitle: string;
  sprintTag: string;
}

export function ModulePlaceholderCard({
  moduleId,
  title,
  subtitle,
  sprintTag,
}: ModulePlaceholderCardProps) {
  return (
    <section
      data-bt-layer={`Placeholder:${moduleId}`}
      data-bt-agent="ShellAgent"
      className="bt-card flex flex-col items-start justify-between gap-4 rounded-3xl p-8 sm:flex-row sm:items-center"
    >
      <div className="space-y-2">
        <span
          className="font-mono-tech inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest"
          style={{
            background: 'rgba(148,163,184,0.14)',
            color: 'var(--bt-accent)',
          }}
        >
          {sprintTag}
        </span>
        <h2 className="font-serif-editorial text-3xl" style={{ color: 'var(--bt-text)' }}>
          {title}
        </h2>
        <p className="max-w-xl text-sm" style={{ color: 'var(--bt-muted)' }}>
          {subtitle}
        </p>
      </div>
      <div
        className="font-mono-tech rounded-2xl border px-4 py-2 text-xs"
        style={{
          borderColor: 'var(--bt-border)',
          color: 'var(--bt-accent-2)',
        }}
      >
        En cours d&apos;activation
      </div>
    </section>
  );
}

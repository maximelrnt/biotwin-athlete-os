'use client';

import React from 'react';
import type { WeeklyLetterDto } from '@biotwin/shared-types';

interface WeeklyLetterCardProps {
  letter: WeeklyLetterDto;
}

export function WeeklyLetterCard({ letter }: WeeklyLetterCardProps) {
  return (
    <article
      data-bt-layer="WeeklyLetterEditorial"
      data-bt-agent="HabitAgent"
      className="bt-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em]" style={{ color: 'var(--bt-accent)' }}>
        Synthèse éditoriale hebdomadaire
      </span>
      <h3 className="font-serif-editorial mt-2 text-3xl italic sm:text-4xl" style={{ color: 'var(--bt-text)' }}>
        {letter.title}
      </h3>
      <p className="font-serif-editorial mt-4 text-lg" style={{ color: 'var(--bt-text)' }}>
        {letter.salutation}
      </p>
      <div className="mt-3 space-y-3 text-sm leading-relaxed" style={{ color: 'var(--bt-muted)' }}>
        {letter.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
      <div className="font-serif-editorial mt-5 text-base italic" style={{ color: 'var(--bt-accent-2)' }}>
        {letter.signature}
      </div>
    </article>
  );
}

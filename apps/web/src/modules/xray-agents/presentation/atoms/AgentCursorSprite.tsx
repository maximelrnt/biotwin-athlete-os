'use client';

import React from 'react';

interface AgentCursorSpriteProps {
  name: string;
  color: string;
  x: number;
  y: number;
}

export function AgentCursorSprite({ name, color, x, y }: AgentCursorSpriteProps) {
  return (
    <div
      className="pointer-events-none fixed z-50 transition-transform duration-75"
      style={{ transform: `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)` }}
      aria-hidden="true"
    >
      <svg width="16" height="16" viewBox="0 0 18 18" className="drop-shadow">
        <path d="M2 2 L15 7 L9 9 L7 15 Z" fill={color} stroke="#020617" strokeWidth="1.2" />
      </svg>
      <span
        className="font-mono-tech ml-2 -mt-1 inline-block rounded px-1.5 py-0.5 text-[9px] font-bold text-slate-950 shadow"
        style={{ backgroundColor: color }}
      >
        {name}
      </span>
    </div>
  );
}

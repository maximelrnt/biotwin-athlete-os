'use client';

import React from 'react';

interface SvgChartGridProps {
  width: number;
  height: number;
  padding?: { top: number; right: number; bottom: number; left: number };
  rows?: number;
  ariaLabel: string;
  children: React.ReactNode;
}

export function SvgChartGrid({
  width,
  height,
  padding = { top: 14, right: 14, bottom: 26, left: 32 },
  rows = 4,
  ariaLabel,
  children,
}: SvgChartGridProps) {
  const innerH = height - padding.top - padding.bottom;
  const lineYs = Array.from({ length: rows + 1 }, (_, i) => padding.top + (innerH * i) / rows);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label={ariaLabel}
    >
      {lineYs.map((y) => (
        <line
          key={y}
          x1={padding.left}
          x2={width - padding.right}
          y1={y}
          y2={y}
          stroke="var(--bt-border)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      ))}
      {children}
    </svg>
  );
}

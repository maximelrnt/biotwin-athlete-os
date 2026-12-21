'use client';

import React from 'react';
import type { OsModuleId } from '@biotwin/shared-types';

interface NavRailIconProps {
  id: OsModuleId;
  active: boolean;
}

export function NavRailIcon({ id, active }: NavRailIconProps) {
  const stroke = active ? 'var(--bt-accent)' : 'currentColor';
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (id) {
    case 'HOME':
      return (
        <svg {...common}>
          <path d="M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
          <path d="M6 21v-5l-2-3 4-4h8l4 4-2 3v5" />
          <path d="M12 9v6" />
        </svg>
      );
    case 'HEALTH':
      return (
        <svg {...common}>
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      );
    case 'ANALYTICS':
      return (
        <svg {...common}>
          <path d="M4 19V5M4 19h16" />
          <path d="M8 15v-4M12 15V8M16 15v-6M20 15v-2" />
        </svg>
      );
    case 'WORKOUTS':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <circle cx="8" cy="12" r="1.2" fill={stroke} />
          <circle cx="12" cy="12" r="1.2" fill={stroke} />
          <circle cx="16" cy="12" r="1.2" fill={stroke} />
        </svg>
      );
    case 'RACE_PLAN':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M8 2v4M16 2v4M7 14h6M7 17h10" />
        </svg>
      );
    case 'FUELING_HABITS':
      return (
        <svg {...common}>
          <path d="M12 21a7 7 0 0 0 7-7c0-5-7-11-7-11S5 9 5 14a7 7 0 0 0 7 7Z" />
          <path d="M12 11v6" />
        </svg>
      );
    case 'BRAIN':
      return (
        <svg {...common}>
          <circle cx="6" cy="7" r="2.2" />
          <circle cx="18" cy="7" r="2.2" />
          <circle cx="12" cy="17" r="2.2" />
          <path d="M8 8l3 7M16 8l-3 7M8.2 7h7.6" />
        </svg>
      );
    case 'CONNECTIONS_FUSION':
      return (
        <svg {...common}>
          <circle cx="7" cy="12" r="3" />
          <circle cx="17" cy="12" r="3" />
          <path d="M10 12h4M12 5v2M12 17v2" />
        </svg>
      );
  }
}

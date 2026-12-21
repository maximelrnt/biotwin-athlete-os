'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GLOBAL_SITE_TABS } from '../../domain/siteRoutes';

interface GlobalSiteTabsProps {
  compact?: boolean;
}

export function GlobalSiteTabs({ compact = false }: GlobalSiteTabsProps) {
  const pathname = usePathname() ?? '/';

  return (
    <nav
      aria-label="Navigation principale du site"
      data-bt-layer="GlobalSiteTabs"
      data-bt-agent="ShellAgent"
      className="flex w-full min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-full border p-1 [scrollbar-width:none] md:w-auto [&::-webkit-scrollbar]:hidden"
      style={{
        borderColor: 'var(--bt-border)',
        background: 'var(--bt-surface)',
      }}
    >
      {GLOBAL_SITE_TABS.map((tab) => {
        const isActive =
          tab.matchPath === '/'
            ? pathname === '/'
            : pathname.startsWith(tab.matchPath);
        return (
          <Link
            key={tab.matchPath}
            href={tab.href}
            title={tab.hint}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-semibold transition ${
              compact ? 'min-h-[30px] px-2.5 text-[10px]' : 'min-h-[32px] px-3 text-[11px]'
            }`}
            style={{
              background: isActive ? 'var(--bt-accent)' : 'transparent',
              color: isActive ? 'var(--bt-bg)' : 'var(--bt-muted)',
            }}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

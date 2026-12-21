'use client';

import React from 'react';
import Link from 'next/link';
import { useOsTheme } from '../../../os-shell/application/hooks/useOsTheme';
import { ThemeSwitcherPill } from '../../../os-shell/presentation/atoms/ThemeSwitcherPill';
import { GlobalSiteTabs } from '../../../os-shell/presentation/molecules/GlobalSiteTabs';
import { OpenStudioButton } from '../../../personalization/presentation/atoms/OpenStudioButton';
import { getSafePortfolioUrl } from '../../../showcase/domain/siteUrls';

export function LandingTopBar() {
  const { theme, setTheme } = useOsTheme();
  const portfolioUrl = getSafePortfolioUrl();

  return (
    <header
      data-bt-layer="LandingTopBar"
      data-bt-agent="ShellAgent"
      className="bt-card sticky top-3 z-30 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3 rounded-3xl px-4 py-2.5 sm:px-6"
    >
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold tracking-wider"
          style={{
            background: 'linear-gradient(135deg, var(--bt-accent), var(--bt-accent-2))',
            color: 'var(--bt-bg)',
          }}
        >
          BT
        </Link>
        <div>
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--bt-accent)' }}>
            BioTwin OS
          </span>
          <span className="hidden text-xs lg:inline" style={{ color: 'var(--bt-muted)' }}>
            {' '}· Athlete Operating System
          </span>
        </div>
      </div>

      <div className="order-3 flex w-full min-w-0 items-center gap-2 md:order-2 md:w-auto">
        <GlobalSiteTabs />
        {portfolioUrl && (
          <a href={portfolioUrl} rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium transition hover:opacity-80" style={{ color: 'var(--bt-accent)' }}>
            ← Portfolio
          </a>
        )}
      </div>

      <div className="order-2 flex items-center gap-2 md:order-3">
        <OpenStudioButton />
        <ThemeSwitcherPill activeTheme={theme} onSelectTheme={setTheme} />
      </div>
    </header>
  );
}

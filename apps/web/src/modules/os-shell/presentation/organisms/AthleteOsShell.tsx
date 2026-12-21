'use client';

import React from 'react';
import { OS_NAV_ITEMS, type OsModuleId } from '@biotwin/shared-types';
import { useOsTheme } from '../../application/hooks/useOsTheme';
import { ThemeSwitcherPill } from '../atoms/ThemeSwitcherPill';
import { FrostedNavRail } from '../molecules/FrostedNavRail';
import { MobileBottomDock } from '../molecules/MobileBottomDock';
import { GlobalSiteTabs } from '../molecules/GlobalSiteTabs';
import { OsWorkspaceTabs } from '../molecules/OsWorkspaceTabs';
import { FloatingModuleWindow } from './FloatingModuleWindow';
import { QuickNavModal } from './QuickNavModal';
import { OpenStudioButton } from '../../../personalization/presentation/atoms/OpenStudioButton';
import { AgentXRayOverlay } from '../../../xray-agents/presentation/organisms/AgentXRayOverlay';

interface AthleteOsShellProps {
  activeModule: OsModuleId;
  openTabs: OsModuleId[];
  openWindows: OsModuleId[];
  isQuickNavOpen: boolean;
  onSelectModule: (m: OsModuleId) => void;
  onCloseTab: (m: OsModuleId) => void;
  onOpenWindow: (m: OsModuleId) => void;
  onCloseWindow: (m: OsModuleId) => void;
  onPromoteWindow: (m: OsModuleId) => void;
  onSetQuickNavOpen: (open: boolean) => void;
  renderWindowContent: (m: OsModuleId) => React.ReactNode;
  unresolvedConflicts: number;
  readinessScore: number;
  topRightExtra?: React.ReactNode;
  children: React.ReactNode;
}

export function AthleteOsShell(props: AthleteOsShellProps) {
  const { theme, setTheme } = useOsTheme();
  const activeMeta = OS_NAV_ITEMS.find((item) => item.id === props.activeModule);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1480px] gap-4 overflow-x-clip px-3 pb-24 pt-3 sm:px-5 sm:pt-4 md:pb-12">
      <FrostedNavRail
        activeModule={props.activeModule}
        onSelectModule={props.onSelectModule}
        onOpenWindow={props.onOpenWindow}
        unresolvedConflicts={props.unresolvedConflicts}
        readinessScore={props.readinessScore}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <header
          data-bt-layer="OsTopHeader"
          data-bt-agent="ShellAgent"
          className="bt-card flex min-w-0 max-w-full flex-wrap items-center justify-between gap-2.5 rounded-3xl px-3.5 py-2.5 sm:px-5 sm:py-3"
        >
          <div className="flex min-w-0 w-full flex-wrap items-center gap-2.5 lg:w-auto lg:flex-nowrap">
            <div>
              <h1 className="text-sm font-semibold sm:text-base" style={{ color: 'var(--bt-text)' }}>
                {activeMeta?.label ?? 'Accueil'}
              </h1>
              <p className="text-[11px]" style={{ color: 'var(--bt-muted)' }}>
                {activeMeta?.hint ?? 'Jumeau numérique physiologique'}
              </p>
            </div>
            <GlobalSiteTabs compact />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OpenStudioButton />
            {props.topRightExtra}
            <ThemeSwitcherPill activeTheme={theme} onSelectTheme={setTheme} />
          </div>
        </header>

        <OsWorkspaceTabs
          openTabs={props.openTabs}
          activeModule={props.activeModule}
          openWindows={props.openWindows}
          unresolvedConflicts={props.unresolvedConflicts}
          onSelectTab={props.onSelectModule}
          onCloseTab={props.onCloseTab}
          onOpenWindow={props.onOpenWindow}
          onOpenQuickNav={() => props.onSetQuickNavOpen(true)}
        />

        <main className="flex-1 space-y-5">{props.children}</main>
      </div>

      {props.openWindows.map((winId, idx) => (
        <FloatingModuleWindow
          key={winId}
          moduleId={winId}
          offsetIndex={idx}
          onClose={() => props.onCloseWindow(winId)}
          onPromoteToTab={() => props.onPromoteWindow(winId)}
        >
          {props.renderWindowContent(winId)}
        </FloatingModuleWindow>
      ))}

      <QuickNavModal
        isOpen={props.isQuickNavOpen}
        onClose={() => props.onSetQuickNavOpen(false)}
        onOpenTab={props.onSelectModule}
        onOpenWindow={props.onOpenWindow}
      />

      <MobileBottomDock
        activeModule={props.activeModule}
        onSelectModule={props.onSelectModule}
        onOpenQuickNav={() => props.onSetQuickNavOpen(true)}
        unresolvedConflicts={props.unresolvedConflicts}
      />
      <AgentXRayOverlay />
    </div>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import type { OsModuleId } from '@biotwin/shared-types';
import { useUnifiedTwin } from '../../application/hooks/useUnifiedTwin';
import { useWorkspaceWindows } from '../../../os-shell/application/hooks/useWorkspaceWindows';
import { createRacePlanApiAdapter } from '../../../race-plan/infrastructure/adapters/racePlanApiAdapter';
import { AthleteOsShell } from '../../../os-shell/presentation/organisms/AthleteOsShell';
import { CinematicPreloader } from '../../../os-shell/presentation/molecules/CinematicPreloader';
import { OsModuleRouter } from '../../../os-shell/presentation/organisms/OsModuleRouter';
import { ConnectionsCatalogPanel } from '../../../connections/presentation/organisms/ConnectionsCatalogPanel';
import { FusionWorkshopPanel } from '../../../fusion/presentation/organisms/FusionWorkshopPanel';
import { HomeCockpitPanel } from '../../../digital-twin-3d/presentation/organisms/HomeCockpitPanel';

export const BioTwinWorkspace: React.FC = () => {
  const nav = useWorkspaceWindows();
  const [syncSubTab, setSyncSubTab] = useState<'CONNECTIONS' | 'FUSION'>('CONNECTIONS');
  const [seeding, setSeeding] = useState(false);
  const [seedNotice, setSeedNotice] = useState<string | null>(null);
  const racePlanAdapter = useMemo(() => createRacePlanApiAdapter(), []);
  const {
    snapshot, isLoading, isMutating, error, notice,
    connectProvider, disconnectProvider, updatePriorityOrder, resolveConflict, refresh,
  } = useUnifiedTwin();

  const handleSeedDemo = async () => {
    setSeeding(true);
    try {
      const res = await racePlanAdapter.seedDemo();
      setSeedNotice(res.message);
      await refresh();
    } catch (err) {
      setSeedNotice(err instanceof Error ? `Mode démo local : ${err.message}` : 'Backend indisponible — mode démo local.');
    } finally {
      setSeeding(false);
    }
  };

  const openFusion = () => { nav.selectModule('CONNECTIONS_FUSION'); setSyncSubTab('FUSION'); };

  const renderModule = (moduleId: OsModuleId) => {
    if (isLoading && !snapshot) {
      return <div className="bt-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--bt-muted)' }}>Chargement du jumeau physiologique…</div>;
    }
    if (moduleId === 'CONNECTIONS_FUSION' && snapshot) {
      return (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {(['CONNECTIONS', 'FUSION'] as const).map((tab) => (
              <button key={tab} type="button" onClick={() => setSyncSubTab(tab)}
                className="rounded-full px-4 py-1.5 text-xs font-semibold transition"
                style={{
                  background: syncSubTab === tab ? 'var(--bt-accent)' : 'var(--bt-surface)',
                  color: syncSubTab === tab ? 'var(--bt-bg)' : 'var(--bt-muted)',
                  border: '1px solid var(--bt-border)',
                }}>
                {tab === 'CONNECTIONS' ? `Connexions (${snapshot.summary.activeSourcesCount}/${snapshot.catalog.length})` : `Atelier de Fusion (${snapshot.conflicts.length})`}
              </button>
            ))}
          </div>
          {syncSubTab === 'CONNECTIONS' ? (
            <ConnectionsCatalogPanel catalog={snapshot.catalog} connections={snapshot.connections} isMutating={isMutating} onConnect={connectProvider} onDisconnect={disconnectProvider} />
          ) : (
            <FusionWorkshopPanel catalog={snapshot.catalog} preferences={snapshot.preferences} conflicts={snapshot.conflicts} isMutating={isMutating} onUpdateOrder={updatePriorityOrder} onResolveConflict={resolveConflict} />
          )}
        </div>
      );
    }
    if (moduleId === 'HOME' && snapshot) {
      return (
        <HomeCockpitPanel
          summary={snapshot.summary} totalCatalogCount={snapshot.catalog.length}
          workouts={snapshot.unifiedWorkouts} hrvReadings={snapshot.unifiedHrv}
          catalog={snapshot.catalog} onOpenConflicts={openFusion}
          onGoToConnections={() => nav.selectModule('CONNECTIONS_FUSION')}
          onOpenAnalytics={() => nav.selectModule('ANALYTICS')}
        />
      );
    }
    return <OsModuleRouter activeModule={moduleId} />;
  };

  const headerActions = (
    <div className="flex items-center gap-1.5">
      <button type="button" onClick={() => void handleSeedDemo()} disabled={seeding || isMutating}
        className="bt-card font-mono-tech rounded-full px-3 py-1.5 text-[11px] font-semibold transition hover:opacity-85 disabled:opacity-50"
        style={{ color: 'var(--bt-accent-2)' }}>
        {seeding ? '…' : '✦ Démo 70.3'}
      </button>
      <button type="button" onClick={() => void refresh()} disabled={isLoading || isMutating}
        className="bt-card font-mono-tech rounded-full px-3 py-1.5 text-[11px] font-medium transition hover:opacity-85 disabled:opacity-50"
        style={{ color: 'var(--bt-text)' }}>
        ↻ Sync
      </button>
    </div>
  );

  return (
    <>
      <CinematicPreloader />
      <AthleteOsShell
        activeModule={nav.activeModule} openTabs={nav.openTabs} openWindows={nav.openWindows}
        isQuickNavOpen={nav.isQuickNavOpen} onSelectModule={nav.selectModule} onCloseTab={nav.closeTab}
        onOpenWindow={nav.openWindow} onCloseWindow={nav.closeWindow} onPromoteWindow={nav.promoteWindowToTab}
        onSetQuickNavOpen={nav.setQuickNavOpen} renderWindowContent={renderModule}
        unresolvedConflicts={snapshot?.conflicts.length ?? 0} readinessScore={snapshot?.summary.readinessScore ?? 0}
        topRightExtra={headerActions}
      >
        {error && <div className="bt-card rounded-2xl border-rose-500/40 p-3.5 text-xs text-rose-300">{error}</div>}
        {(seedNotice || notice) && <div className="bt-card rounded-2xl border-emerald-500/40 p-3.5 text-xs text-emerald-300">{seedNotice ?? notice}</div>}
        {renderModule(nav.activeModule)}
      </AthleteOsShell>
    </>
  );
};

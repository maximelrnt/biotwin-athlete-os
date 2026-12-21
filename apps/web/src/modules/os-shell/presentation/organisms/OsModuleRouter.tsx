'use client';

import React from 'react';
import type { OsModuleId } from '@biotwin/shared-types';
import { ModulePlaceholderCard } from '../molecules/ModulePlaceholderCard';
import { MODULE_PREVIEWS } from '../../domain/modulePreviews';
import { HealthBentoPanel } from '../../../health-bento/presentation/organisms/HealthBentoPanel';
import { AnalyticsProPanel } from '../../../analytics-pro/presentation/organisms/AnalyticsProPanel';
import { WorkoutsOsPanel } from '../../../workouts-led/presentation/organisms/WorkoutsOsPanel';
import { RacePlanPanel } from '../../../race-plan/presentation/organisms/RacePlanPanel';
import { LifestylePanel } from '../../../lifestyle-fueling/presentation/organisms/LifestylePanel';
import { AthleteBrainPanel } from '../../../athlete-brain/presentation/organisms/AthleteBrainPanel';

interface OsModuleRouterProps {
  activeModule: OsModuleId;
  fallbackNode?: React.ReactNode;
}

export function OsModuleRouter({ activeModule, fallbackNode }: OsModuleRouterProps) {
  switch (activeModule) {
    case 'HEALTH':
      return <HealthBentoPanel />;
    case 'ANALYTICS':
      return <AnalyticsProPanel />;
    case 'WORKOUTS':
      return <WorkoutsOsPanel />;
    case 'RACE_PLAN':
      return <RacePlanPanel />;
    case 'FUELING_HABITS':
      return <LifestylePanel />;
    case 'BRAIN':
      return <AthleteBrainPanel />;
    default:
      if (fallbackNode) return <>{fallbackNode}</>;
      return (
        <ModulePlaceholderCard
          moduleId={activeModule}
          title={MODULE_PREVIEWS[activeModule]?.title ?? activeModule}
          subtitle={MODULE_PREVIEWS[activeModule]?.subtitle ?? ''}
          sprintTag={MODULE_PREVIEWS[activeModule]?.sprintTag ?? 'v2'}
        />
      );
  }
}

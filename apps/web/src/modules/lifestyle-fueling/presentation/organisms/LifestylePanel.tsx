'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLifestyle } from '../../application/hooks/useLifestyle';
import {
  calculateFuelPlan,
  DEFAULT_FUEL_PROFILE,
  type FuelPersonalProfile,
} from '../../domain/fuelNeedsPlanner';
import { DailyFuelingRingCard } from '../molecules/DailyFuelingRingCard';
import { CarbFuelRuleCard } from '../molecules/CarbFuelRuleCard';
import { FuelPersonalPlannerCard } from '../molecules/FuelPersonalPlannerCard';
import { HabitsChecklistCard } from '../molecules/HabitsChecklistCard';
import { LifeBalancePolarCard } from '../molecules/LifeBalancePolarCard';
import { WeeklyLetterCard } from '../molecules/WeeklyLetterCard';

const FUEL_STORAGE_KEY = 'biotwin.fuel.profile.v1';

export function LifestylePanel() {
  const { data, isLoading, error, reload, toggleHabit, setHydration } = useLifestyle();
  const [profile, setProfile] = useState<FuelPersonalProfile>(DEFAULT_FUEL_PROFILE);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FUEL_STORAGE_KEY);
      if (raw) setProfile({ ...DEFAULT_FUEL_PROFILE, ...(JSON.parse(raw) as Partial<FuelPersonalProfile>) });
    } catch { /* ignore */ }
  }, []);

  const updateProfile = (patch: Partial<FuelPersonalProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      try { window.localStorage.setItem(FUEL_STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const fuelPlan = useMemo(() => calculateFuelPlan(profile), [profile]);

  if (isLoading && !data) {
    return (
      <div className="bt-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--bt-muted)' }}>
        Chargement de la nutrition, des habitudes et de la lettre…
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bt-card flex flex-col items-center gap-3 rounded-3xl p-8">
        <p className="text-sm text-rose-300">{error ?? 'Données indisponibles.'}</p>
        <button type="button" onClick={() => void reload()} className="rounded-full px-4 py-1.5 text-xs font-semibold" style={{ background: 'var(--bt-accent)', color: 'var(--bt-bg)' }}>
          Réessayer
        </button>
      </div>
    );
  }

  const adaptiveNutrition = {
    ...data.nutrition,
    proteinTargetGrams: fuelPlan.proteinTargetGrams,
    carbsTargetGrams: fuelPlan.carbsTargetGrams,
    hydrationTargetGlasses: fuelPlan.hydrationTargetGlasses,
    fuelRule: fuelPlan.fuelRule,
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <DailyFuelingRingCard nutrition={adaptiveNutrition} />
        <CarbFuelRuleCard rule={adaptiveNutrition.fuelRule} />
      </div>
      <FuelPersonalPlannerCard profile={profile} plan={fuelPlan} onChange={updateProfile} />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <HabitsChecklistCard
            habits={data.habits}
            hydrationGlasses={data.nutrition.hydrationGlasses}
            hydrationTarget={adaptiveNutrition.hydrationTargetGlasses}
            onToggleHabit={(id, next) => { void toggleHabit(id, next); }}
            onSetHydration={(g) => { void setHydration(g); }}
          />
        </div>
        <div className="lg:col-span-5">
          <LifeBalancePolarCard axes={data.lifeBalance} />
        </div>
      </div>
      <WeeklyLetterCard letter={data.weeklyLetter} />
    </div>
  );
}

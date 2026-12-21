'use client';

import React from 'react';
import type { IntervalStepDto } from '@biotwin/shared-types';

interface IntervalStepCirclesProps {
  steps: IntervalStepDto[];
  onToggleStep: (stepNumber: number, nextCompleted: boolean) => void;
}

export function IntervalStepCircles({ steps, onToggleStep }: IntervalStepCirclesProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Validation des intervalles">
      {steps.map((step) => (
        <button
          key={step.stepNumber}
          type="button"
          onClick={() => onToggleStep(step.stepNumber, !step.completed)}
          title={`${step.label} · ${step.targetPace}`}
          className="font-mono-tech flex h-11 w-11 items-center justify-center rounded-full border text-sm font-bold transition-all active:scale-95"
          style={{
            background: step.completed ? '#fff7ed' : 'rgba(15,10,8,0.28)',
            borderColor: step.completed ? '#fff7ed' : 'rgba(255,247,237,0.45)',
            color: step.completed ? '#b93815' : '#fff7ed',
          }}
        >
          {step.completed ? `✓${step.stepNumber}` : step.stepNumber}
        </button>
      ))}
    </div>
  );
}

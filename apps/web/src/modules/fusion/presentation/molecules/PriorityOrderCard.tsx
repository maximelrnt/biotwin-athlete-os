import React from 'react';
import type { ProviderDescriptorDto, ProviderId } from '@biotwin/shared-types';
import { SourceBadge } from '../../../twin/presentation/atoms/SourceBadge';

interface PriorityOrderCardProps {
  title: string;
  subtitle: string;
  order: ProviderId[];
  catalog: ProviderDescriptorDto[];
  disabled: boolean;
  onReorder: (nextOrder: ProviderId[]) => void;
}

export const PriorityOrderCard: React.FC<PriorityOrderCardProps> = ({
  title,
  subtitle,
  order,
  catalog,
  disabled,
  onReorder,
}) => {
  const catalogById = new Map<ProviderId, ProviderDescriptorDto>(catalog.map((c) => [c.id, c]));

  const moveItem = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= order.length) return;
    const next = [...order];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    onReorder(next);
  };

  return (
    <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
      <div>
        <h3 className="text-base font-bold text-white">{title}</h3>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>
      <ol className="space-y-2">
        {order.map((providerId, idx) => {
          const desc = catalogById.get(providerId);
          return (
            <li
              key={providerId}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-950 border border-slate-800"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono text-slate-500 w-5">#{idx + 1}</span>
                <SourceBadge
                  provider={providerId}
                  accentHex={desc?.accentHex}
                  label={desc?.label}
                />
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={disabled || idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  aria-label={`Monter ${desc?.label ?? providerId}`}
                  className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-xs text-slate-200 border border-slate-800"
                >
                  ↑
                </button>
                <button
                  type="button"
                  disabled={disabled || idx === order.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  aria-label={`Descendre ${desc?.label ?? providerId}`}
                  className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-xs text-slate-200 border border-slate-800"
                >
                  ↓
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

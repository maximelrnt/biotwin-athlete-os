'use client';

import React, { useEffect, useState } from 'react';
import type { TestedZonesDto, UpdateTestedZonesRequestDto } from '@biotwin/shared-types';
import { getGarminHrZone } from '../../../health-bento/domain/garminColorScales';

interface TestedZonesCardProps {
  zones: TestedZonesDto;
  isSaving: boolean;
  onSave: (payload: UpdateTestedZonesRequestDto) => Promise<void>;
}

export function TestedZonesCard({ zones, isSaving, onSave }: TestedZonesCardProps) {
  const [ftp, setFtp] = useState(String(zones.ftpWatts));
  const [pace, setPace] = useState(zones.thresholdPaceLabel);
  const [hr, setHr] = useState(String(zones.thresholdHrBpm));
  const [css, setCss] = useState(zones.cssSwimLabel);

  useEffect(() => {
    setFtp(String(zones.ftpWatts));
    setPace(zones.thresholdPaceLabel);
    setHr(String(zones.thresholdHrBpm));
    setCss(zones.cssSwimLabel);
  }, [zones]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void onSave({
      ftpWatts: Number(ftp) || zones.ftpWatts,
      thresholdPaceLabel: pace,
      thresholdHrBpm: Number(hr) || zones.thresholdHrBpm,
      cssSwimLabel: css,
    });
  };

  const inputStyle = {
    background: 'rgba(148,163,184,0.08)',
    borderColor: 'var(--bt-border)',
    color: 'var(--bt-text)',
  };

  return (
    <form
      onSubmit={handleSubmit}
      data-bt-layer="TestedZonesCard"
      data-bt-agent="CoachAgent"
      className="bt-card rounded-3xl p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--bt-muted)' }}>
            Calibration physiologique
          </span>
          <h3 className="mt-0.5 text-lg font-bold" style={{ color: 'var(--bt-text)' }}>
            Zones testées éditables
          </h3>
        </div>
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-full px-4 py-1.5 text-xs font-semibold transition disabled:opacity-50"
          style={{ background: 'var(--bt-accent)', color: '#03101d' }}
        >
          {isSaving ? 'Sauvegarde…' : 'Enregistrer'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <label className="space-y-1 text-[11px]" style={{ color: 'var(--bt-muted)' }}>
          FTP Vélo (W)
          <input value={ftp} onChange={(e) => setFtp(e.target.value)} type="number" className="font-mono-tech w-full rounded-xl border px-3 py-2 text-sm font-bold" style={inputStyle} />
        </label>
        <label className="space-y-1 text-[11px]" style={{ color: 'var(--bt-muted)' }}>
          Allure Seuil CAP
          <input value={pace} onChange={(e) => setPace(e.target.value)} className="font-mono-tech w-full rounded-xl border px-3 py-2 text-sm font-bold" style={inputStyle} />
        </label>
        <label className="space-y-1 text-[11px]" style={{ color: 'var(--bt-muted)' }}>
          <span className="flex items-center justify-between gap-1">
            <span>FC Seuil (bpm)</span>
            <span className="font-mono-tech text-[9px] font-bold" style={{ color: getGarminHrZone(Number(hr) || zones.thresholdHrBpm).color }}>
              {getGarminHrZone(Number(hr) || zones.thresholdHrBpm).label}
            </span>
          </span>
          <input value={hr} onChange={(e) => setHr(e.target.value)} type="number" className="font-mono-tech w-full rounded-xl border px-3 py-2 text-sm font-bold" style={{ ...inputStyle, color: getGarminHrZone(Number(hr) || zones.thresholdHrBpm).color }} />
        </label>
        <label className="space-y-1 text-[11px]" style={{ color: 'var(--bt-muted)' }}>
          CSS Natation
          <input value={css} onChange={(e) => setCss(e.target.value)} className="font-mono-tech w-full rounded-xl border px-3 py-2 text-sm font-bold" style={inputStyle} />
        </label>
      </div>
    </form>
  );
}

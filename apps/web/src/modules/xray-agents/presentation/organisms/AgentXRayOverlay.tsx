'use client';

import React, { useEffect, useState } from 'react';
import { sampleAgentPoint, XRAY_AGENTS } from '../../domain/agentTrajectories';
import { scanBtLayers, type ScannedLayerBox } from '../../domain/domLayerScanner';
import { PixelRulersOverlay } from '../atoms/PixelRulersOverlay';
import { AgentCursorSprite } from '../atoms/AgentCursorSprite';
import { BoundingBoxOverlay } from '../molecules/BoundingBoxOverlay';
import { AgentControlDock } from '../molecules/AgentControlDock';

export function AgentXRayOverlay() {
  const [xrayEnabled, setXrayEnabled] = useState(false);
  const [tourRunning, setTourRunning] = useState(true);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [layers, setLayers] = useState<ScannedLayerBox[]>([]);
  const [timeSec, setTimeSec] = useState(0);
  const [viewport, setViewport] = useState({ w: 1280, h: 720 });

  useEffect(() => {
    const handleExternalToggle = () => setXrayEnabled((v) => !v);
    window.addEventListener('biotwin:toggle-xray', handleExternalToggle);
    return () => window.removeEventListener('biotwin:toggle-xray', handleExternalToggle);
  }, []);

  useEffect(() => {
    if (!xrayEnabled) return;
    const updateScan = () => {
      setLayers(scanBtLayers());
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateScan();
    window.addEventListener('resize', updateScan);
    window.addEventListener('scroll', updateScan, true);
    const scanTimer = window.setInterval(updateScan, 900);
    return () => {
      window.removeEventListener('resize', updateScan);
      window.removeEventListener('scroll', updateScan, true);
      window.clearInterval(scanTimer);
    };
  }, [xrayEnabled]);

  useEffect(() => {
    if (!xrayEnabled || !tourRunning) return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setTimeSec((now - start) / 1000);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [tourRunning, xrayEnabled]);

  return (
    <>
      {xrayEnabled && (
        <>
          <PixelRulersOverlay />
          <BoundingBoxOverlay layers={layers} />
          {XRAY_AGENTS.map((agent) => {
            const target = layers.find((l) => l.agentName === agent.name);
            const pt = sampleAgentPoint(
              agent,
              timeSec,
              speed,
              viewport.w,
              viewport.h,
              target ? target.left + target.width * 0.5 : undefined,
              target ? target.top + Math.min(28, target.height * 0.4) : undefined,
            );
            return <AgentCursorSprite key={agent.id} name={agent.name} color={agent.color} x={pt.x} y={pt.y} />;
          })}
        </>
      )}

      <AgentControlDock
        xrayEnabled={xrayEnabled}
        tourRunning={tourRunning}
        speed={speed}
        layerCount={layers.length}
        agentCount={XRAY_AGENTS.length}
        onToggleXray={() => setXrayEnabled((v) => !v)}
        onToggleTour={() => setTourRunning((v) => !v)}
        onToggleSpeed={() => setSpeed((s) => (s === 1 ? 2 : 1))}
      />
    </>
  );
}

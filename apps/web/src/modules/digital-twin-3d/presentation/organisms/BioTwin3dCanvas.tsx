'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { AnatomicalLoadDto, AnatomicalRegionId } from '@biotwin/shared-types';
import { usePersonalization } from '../../../personalization/application/PersonalizationContext';
import { getPaletteSpec } from '../../../personalization/domain/personalizationPresets';
import type { TwinRenderLayer } from '../../domain/twinTypes';
import { applyHumanoidAnimation, buildHumanoidAvatar, createStudioLightingAndFloor, THREE_REGION_TARGETS, type BuiltHumanoid } from '../../infrastructure/three/humanoidScene';
import { TwinZoomControls } from '../atoms/TwinZoomControls';

interface BioTwin3dCanvasProps {
  anatomicalLoad: AnatomicalLoadDto;
  layer: TwinRenderLayer;
  selectedRegionId: AnatomicalRegionId | null;
  focusRequestNonce?: number;
  onSelectRegion: (id: AnatomicalRegionId) => void;
  className?: string;
}

const pinchDist = (t: React.TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

export function BioTwin3dCanvas({ anatomicalLoad, layer, selectedRegionId, focusRequestNonce = 0, onSelectRegion, className }: BioTwin3dCanvasProps) {
  const { prefs } = usePersonalization();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const avatarRef = useRef<BuiltHumanoid | null>(null);
  const [focusedRegion, setFocusedRegion] = useState<AnatomicalRegionId | null>(null);
  const [zoomReadout, setZoomReadout] = useState(1.0);
  const prevExtRef = useRef<AnatomicalRegionId | null>(selectedRegionId);
  const camRef = useRef({ yaw: 0.25, pitch: 0.08, dist: 3.15, targetY: 0.96, desiredDist: 3.15, desiredY: 0.96 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, moved: 0, pinch: null as number | null });
  const loadMap = useMemo(() => new Map(anatomicalLoad.regions.map((r) => [r.regionId, r.fatigueRatio])), [anatomicalLoad.regions]);
  const paletteSpec = useMemo(() => getPaletteSpec(prefs.avatarPalette), [prefs.avatarPalette]);

  const moveCameraTo = useCallback((regionId: AnatomicalRegionId | null) => {
    const t = THREE_REGION_TARGETS[regionId ?? 'FULL'];
    camRef.current.desiredDist = t.dist; camRef.current.desiredY = t.y;
    setFocusedRegion(regionId); setZoomReadout(Number((3.15 / t.dist).toFixed(1)));
  }, []);
  const applyFocus = useCallback((regionId: AnatomicalRegionId | null) => {
    prevExtRef.current = regionId ?? selectedRegionId; moveCameraTo(regionId);
    if (regionId) onSelectRegion(regionId);
  }, [moveCameraTo, onSelectRegion, selectedRegionId]);

  useEffect(() => {
    if (focusRequestNonce > 0 || selectedRegionId !== prevExtRef.current) { prevExtRef.current = selectedRegionId; moveCameraTo(selectedRegionId); }
  }, [selectedRegionId, focusRequestNonce, moveCameraTo]);

  const adjustZoom = (delta: number) => {
    const nextDist = Math.max(0.8, Math.min(3.9, camRef.current.desiredDist - delta));
    camRef.current.desiredDist = nextDist; setZoomReadout(Number((3.15 / nextDist).toFixed(1)));
  };

  useEffect(() => {
    const host = hostRef.current; if (!host) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
    host.innerHTML = ''; host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;';
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight), 0.1, 30);
    createStudioLightingAndFloor(scene, prefs);
    const avatar = buildHumanoidAvatar(prefs, layer, loadMap, selectedRegionId);
    avatarRef.current = avatar; scene.add(avatar.root);
    const resize = () => { const w = Math.max(1, host.clientWidth); const h = Math.max(1, host.clientHeight); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize(); window.addEventListener('resize', resize);
    let rafId = 0; const start = performance.now();
    const tick = (now: number) => {
      const c = camRef.current;
      if (!dragRef.current.active && prefs.autoRotate) c.yaw += focusedRegion ? 0.0028 : 0.0055;
      c.dist += (c.desiredDist - c.dist) * 0.12; c.targetY += (c.desiredY - c.targetY) * 0.12;
      camera.position.set(Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist, c.targetY + Math.sin(c.pitch) * c.dist, Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist);
      camera.lookAt(0, c.targetY, 0);
      applyHumanoidAnimation(avatar, prefs.avatarPose, (now - start) / 1000, anatomicalLoad.pulseHz, prefs.pulseScale);
      renderer.render(scene, camera); rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    const onClick = (ev: MouseEvent) => {
      if (dragRef.current.moved > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
      const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, camera);
      const reg = ray.intersectObject(avatar.root, true).find((h) => Boolean(h.object.userData.regionId))?.object.userData.regionId as AnatomicalRegionId | undefined;
      if (reg) applyFocus(reg === focusedRegion ? null : reg);
    };
    const onWheel = (ev: WheelEvent) => { ev.preventDefault(); adjustZoom(ev.deltaY < 0 ? 0.35 : -0.35); };
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
    renderer.domElement.addEventListener('click', onClick);
    return () => { window.cancelAnimationFrame(rafId); window.removeEventListener('resize', resize); renderer.domElement.removeEventListener('wheel', onWheel); renderer.domElement.removeEventListener('click', onClick); avatar.dispose(); renderer.dispose(); };
  }, [anatomicalLoad.pulseHz, applyFocus, focusedRegion, layer, loadMap, prefs, selectedRegionId]);

  return (
    <div className="space-y-1.5">
      {prefs.athleteTag && <div className="font-mono-tech inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold" style={{ borderColor: 'var(--bt-border)', color: paletteSpec.dotCss, background: 'var(--bt-surface-strong)' }}>✦ {prefs.athleteTag}</div>}
      <div
        ref={hostRef} data-bt-layer="BioTwin3dCanvas" data-bt-agent="TwinAgent"
        onTouchStart={(e) => { if (e.touches.length === 2) dragRef.current.pinch = pinchDist(e.touches); }}
        onTouchMove={(e) => { if (e.touches.length === 2 && dragRef.current.pinch !== null) { const d = pinchDist(e.touches); adjustZoom((d - dragRef.current.pinch) * 0.015); dragRef.current.pinch = d; } }}
        onTouchEnd={() => { dragRef.current.pinch = null; }}
        onPointerDown={(e) => { dragRef.current = { ...dragRef.current, active: true, lastX: e.clientX, lastY: e.clientY, moved: 0 }; }}
        onPointerUp={() => { dragRef.current.active = false; }} onPointerLeave={() => { dragRef.current.active = false; }}
        onPointerMove={(e) => {
          const d = dragRef.current; if (!d.active || d.pinch !== null) return;
          const dx = e.clientX - d.lastX; const dy = e.clientY - d.lastY; d.moved += Math.hypot(dx, dy);
          camRef.current.yaw -= dx * 0.012; camRef.current.pitch = Math.max(-0.4, Math.min(0.65, camRef.current.pitch + dy * 0.008));
          d.lastX = e.clientX; d.lastY = e.clientY;
        }}
        className={className ?? 'h-[320px] w-full cursor-grab overflow-hidden rounded-2xl active:cursor-grabbing sm:h-[400px] md:h-[440px]'}
        aria-label="Personnage 3D personnalisable façon jeu vidéo"
      />
      <TwinZoomControls focusedRegionId={focusedRegion} zoomLevel={zoomReadout} onFocusRegion={applyFocus} onZoomIn={() => adjustZoom(0.42)} onZoomOut={() => adjustZoom(-0.42)} onResetZoom={() => applyFocus(null)} />
    </div>
  );
}

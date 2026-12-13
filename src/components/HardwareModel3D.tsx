import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Crosshair,
  Droplets,
  Gamepad2,
  Lock,
  Move,
  Radar,
  Radio,
  Rocket,
  RotateCcw,
  Sliders,
  Swords,
  Unlock,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Model3dId } from '../types';
import type { ComponentHotspotSpec } from '../data/projectComponents';

interface HardwareModel3DProps {
  model: Model3dId;
  compact?: boolean;
  interactiveOrbit?: boolean;
  allowWheelZoom?: boolean;
  showroomMode?: boolean;
  className?: string;
  hotspots?: ComponentHotspotSpec[];
  selectedHotspotId?: string | null;
  onSelectHotspot?: (id: string | null) => void;
  showHotspots?: boolean;
  onToggleHotspots?: () => void;
  centerTelemetry?: boolean;
  bottomLeftSlot?: React.ReactNode;
}

function makeAnchor(parent: THREE.Object3D, x: number, y: number, z: number): THREE.Object3D {
  const a = new THREE.Object3D();
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}

// ============================================================================
// PROCEDURAL CANVAS TEXTURES (FAITHFUL TO REAL PROTOTYPE PHOTOS)
// ============================================================================

function createTapeMeasureTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EAB308';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle brushed yellow metallic gradient
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, 'rgba(255,255,255,0.22)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#111315';
  ctx.font = 'bold 26px monospace';
  for (let i = 0; i < 64; i++) {
    const x = i * 16;
    const isMajor = i % 4 === 0;
    const h = isMajor ? 36 : i % 2 === 0 ? 24 : 14;
    ctx.fillRect(x, 0, 2, h);
    ctx.fillRect(x, canvas.height - h, 2, h);
    if (isMajor && i > 0) {
      const num = 240 + i;
      ctx.fillStyle = i % 16 === 0 ? '#B91C1C' : '#111315';
      ctx.fillText(String(num), x - 14, 74);
      ctx.fillStyle = '#111315';
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function createWaterfallCanvas(): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  tex: THREE.CanvasTexture;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, tex };
}

function drawWaterfallFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  signalStrength = 1.0
) {
  // Light grey Windows SDR UI top bar & spectrum area (like hb9cv-field-test.webp)
  ctx.fillStyle = '#8A918E';
  ctx.fillRect(0, 0, w, h);

  // Upper spectrum plot area
  ctx.fillStyle = '#737B77';
  ctx.fillRect(16, 18, w - 32, 108);

  // Live spectrum line around 144.8 MHz modulated by live HB9CV bearing & L-matching!
  ctx.beginPath();
  ctx.strokeStyle = signalStrength > 0.65 ? '#064E3B' : '#1E293B';
  ctx.lineWidth = signalStrength > 0.65 ? 2.0 : 1.5;
  for (let x = 20; x < w - 20; x += 4) {
    const norm = (x - w * 0.52) / 14;
    const peak =
      Math.exp(-norm * norm) * (4 + signalStrength * (62 + Math.sin(time * 5.2) * 10));
    const noise = Math.sin(x * 0.35 + time * 9) * 3 + Math.cos(x * 0.17 - time * 4) * 2.5;
    const y = 112 - peak - Math.abs(noise);
    if (x === 20) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Olive-green waterfall area (exact palette of Louison's GNU Radio / SDR screen)
  ctx.fillStyle = '#7D9668';
  ctx.fillRect(16, 134, w - 32, 146);

  // Subtle horizontal scanlines
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let y = 138; y < 276; y += 6) {
    ctx.fillRect(16, y, w - 32, 1);
  }

  // Animated vertical red 144 MHz beacon pulse trails scrolling down
  const pulseBands = [
    { x: w * 0.515, speed: 34, len: 38 },
    { x: w * 0.488, speed: 34, len: 22 },
    { x: w * 0.535, speed: 34, len: 28 },
  ];
  const trailAlpha = Math.max(0.12, Math.min(0.95, signalStrength * 0.95));
  for (const b of pulseBands) {
    for (let k = 0; k < 3; k++) {
      const py = 134 + (((time * b.speed + k * 52) % 146));
      const hSeg = Math.min(b.len, 280 - py);
      if (hSeg > 2) {
        ctx.fillStyle = `rgba(185, 28, 28, ${trailAlpha.toFixed(2)})`;
        ctx.fillRect(b.x, py, 3.5, hSeg);
      }
    }
  }

  // Frequency labels + Windows taskbar
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(0, h - 26, w, 26);
  ctx.fillStyle = '#1E293B';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('144.500', 74, 290);
  ctx.fillText('145.000 MHz', 222, 290);
  ctx.fillText('145.500', 376, 290);

  // Taskbar icons
  ctx.fillStyle = '#2563EB';
  ctx.fillRect(184, h - 19, 12, 12);
  ctx.fillStyle = '#475569';
  ctx.fillRect(204, h - 19, 44, 12);
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(258, h - 19, 12, 12);
  ctx.fillRect(278, h - 19, 12, 12);
}

function createSafeKeypadTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 360;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#14181F';
  ctx.fillRect(0, 0, 256, 360);
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 352);

  // Top LED legend strip
  ctx.fillStyle = '#272E3B';
  ctx.fillRect(18, 18, 220, 44);
  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('433.92 MHz RF LOCK', 54, 45);

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  for (let i = 0; i < 12; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 22 + col * 74;
    const y = 82 + row * 64;
    ctx.fillStyle = '#2B3340';
    ctx.fillRect(x, y, 60, 48);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 60, 48);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(keys[i], x + 30, y + 32);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHackRfTopTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#111419';
  ctx.fillRect(0, 0, 512, 256);

  // Crisp white HackRF sine-wave emblem (exact style of coffre-4.png)
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 5;
  ctx.beginPath();
  for (let x = 140; x <= 372; x += 3) {
    const t = (x - 140) / 232;
    const y = 132 + Math.sin(t * Math.PI * 5) * 18 * Math.sin(t * Math.PI);
    if (x === 140) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.fillStyle = '#CBD5E1';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('HackRF One', 195, 92);
  ctx.font = '14px monospace';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('ANT 433.92 MHz', 18, 224);
  ctx.fillText('TX / RX SDR', 388, 224);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSumoPcbTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Silver-grey etched copper PCB matching sumo-1.png
  ctx.fillStyle = '#7A817E';
  ctx.fillRect(0, 0, 512, 512);

  // Dark etched isolation channels
  ctx.strokeStyle = '#2A2F2D';
  ctx.lineWidth = 4;
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.moveTo(28 + i * 28, 30);
    ctx.lineTo(28 + i * 28, 220 + (i % 4) * 55);
    ctx.lineTo(90 + (i % 5) * 80, 460);
    ctx.stroke();
  }

  // Solder pads
  ctx.fillStyle = '#CBD5E1';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      ctx.beginPath();
      ctx.arc(48 + c * 58, 54 + r * 56, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// 3D MODEL BUILDERS
// ============================================================================

function buildHb9cvScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const aluMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    metalness: 0.82,
    roughness: 0.26,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e242c,
    metalness: 0.55,
    roughness: 0.4,
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97745,
    metalness: 0.88,
    roughness: 0.22,
  });
  const orangeMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    metalness: 0.08,
    roughness: 0.35,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.05,
    roughness: 0.4,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    metalness: 0.9,
    roughness: 0.2,
  });
  const pcbGreenMat = new THREE.MeshStandardMaterial({
    color: 0x166534,
    metalness: 0.2,
    roughness: 0.45,
  });

  const tapeTex = createTapeMeasureTexture();
  const tapeMat = new THREE.MeshStandardMaterial({
    map: tapeTex,
    metalness: 0.42,
    roughness: 0.34,
  });

  // Main horizontal aluminum square boom (runs cleanly underneath the horizontal tablet)
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 3.24), aluMat);
  boom.position.set(0, 0.25, 0.06);
  boom.castShadow = true;
  root.add(boom);

  // Vertical ergonomic handle pole underneath the tablet/boom junction
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 1.15, 18), aluMat);
  handle.position.set(0, -0.36, 1.06);
  root.add(handle);

  // Front Director Element (yellow steel tape measure, slightly shorter)
  const frontElem = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.018, 0.125), tapeMat);
  frontElem.position.set(0, 0.315, -1.25);
  frontElem.castShadow = true;
  root.add(frontElem);

  // Rear Driven Element (yellow steel tape measure, slightly longer)
  const rearElem = new THREE.Mesh(new THREE.BoxGeometry(3.95, 0.018, 0.125), tapeMat);
  rearElem.position.set(0, 0.315, 0.28);
  rearElem.castShadow = true;
  root.add(rearElem);

  // M4 mounting bolts & washers on both elements
  [-1.25, 0.28].forEach((zPos) => {
    [-0.14, 0, 0.14].forEach((xOff) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.05, 10), aluMat);
      bolt.position.set(xOff, 0.33, zPos);
      root.add(bolt);
    });
  });

  // Green front feed matching PCB tab (seen in antenneyagi.jpeg)
  const matchPcb = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.15), pcbGreenMat);
  matchPcb.position.set(-0.08, 0.25, -1.42);
  root.add(matchPcb);

  // Copper gamma-match phasing harness (curved copper rods)
  const gammaCurve1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.68, 0.34, -1.25),
    new THREE.Vector3(0.55, 0.45, -1.38),
    new THREE.Vector3(0.04, 0.44, -1.36),
    new THREE.Vector3(0.05, 0.33, -0.48),
    new THREE.Vector3(-0.06, 0.33, 0.12),
    new THREE.Vector3(-0.78, 0.41, 0.28),
    new THREE.Vector3(-0.88, 0.34, 0.28),
  ]);
  const copperWire1 = new THREE.Mesh(new THREE.TubeGeometry(gammaCurve1, 48, 0.018, 10, false), copperMat);
  root.add(copperWire1);

  // Black RTL-SDR USB dongle mounted along the boom + 2 iconic WHITE zip-ties!
  const rtlBody = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.56), darkMetalMat);
  rtlBody.position.set(-0.13, 0.25, -0.48);
  root.add(rtlBody);

  const smaPlug = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.09, 12), goldMat);
  smaPlug.rotation.x = Math.PI / 2;
  smaPlug.position.set(-0.13, 0.25, -0.8);
  root.add(smaPlug);

  // Two iconic white cable ties wrapping boom + RTL-SDR
  [-0.36, -0.58].forEach((zTie) => {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.13, 0.026), whiteMat);
    tie.position.set(-0.06, 0.25, zTie);
    root.add(tie);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.014, 0.022), whiteMat);
    tail.position.set(-0.36, 0.25, zTie);
    root.add(tail);
  });

  // Tablet Group resting HORIZONTALLY ON TOP OF the boom (screen facing UP, zero intersection!)
  const tabletGroup = new THREE.Group();
  tabletGroup.position.set(0, 0.365, 1.06);
  tabletGroup.rotation.x = -Math.PI / 2;
  root.add(tabletGroup);

  // Thin dark mounting cradle plate directly between boom top (y=0.305) and tablet back
  const cradlePlate = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.1, 0.03), darkMetalMat);
  cradlePlate.position.z = -0.045;
  tabletGroup.add(cradlePlate);

  // Aluminum back plate & black glass chassis
  const tabBody = new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.08, 0.06), aluMat);
  tabBody.castShadow = true;
  tabletGroup.add(tabBody);

  const tabBezel = new THREE.Mesh(
    new THREE.BoxGeometry(1.64, 1.04, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x0f1218, roughness: 0.15, metalness: 0.2 })
  );
  tabBezel.position.z = 0.03;
  tabletGroup.add(tabBezel);

  // Live animated 144 MHz waterfall screen
  const wf = createWaterfallCanvas();
  drawWaterfallFrame(wf.ctx, wf.canvas.width, wf.canvas.height, 0);
  wf.tex.needsUpdate = true;
  const screenMat = new THREE.MeshStandardMaterial({
    map: wf.tex,
    emissiveMap: wf.tex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.55,
    roughness: 0.2,
  });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.54, 0.94), screenMat);
  screenMesh.position.z = 0.042;
  tabletGroup.add(screenMesh);

  // 4 Iconic Bright ORANGE 3D-Printed Corner Brackets (exact match to hb9cv-field-test.webp)
  const corners: [number, number][] = [
    [-0.82, 0.51],
    [0.82, 0.51],
    [-0.82, -0.51],
    [0.82, -0.51],
  ];
  corners.forEach(([cx, cy]) => {
    const bracket = new THREE.Group();
    bracket.position.set(cx, cy, 0.005);
    const armH = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.095, 0.12), orangeMat);
    armH.position.x = cx > 0 ? -0.055 : 0.055;
    const armV = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.2, 0.12), orangeMat);
    armV.position.y = cy > 0 ? -0.055 : 0.055;
    bracket.add(armH, armV);
    tabletGroup.add(bracket);
  });

  // Subtle 144 MHz forward RF wavefront rings pulsing ahead of director
  const waveRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const ringGeo = new THREE.RingGeometry(0.25, 0.29, 40, 1, -Math.PI * 0.35, Math.PI * 0.7);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.rotation.z = Math.PI;
    ring.position.set(0, 0.315, -1.35);
    root.add(ring);
    waveRings.push(ring);
  }

  // Anchors locked directly onto all 6 physical HB9CV hardware parts
  const hb9cvAnchors: Record<string, THREE.Object3D> = {
    'tape-elements': makeAnchor(root, 1.08, 0.34, -0.58),
    'matching-network': makeAnchor(root, -0.08, 0.34, -1.42),
    'boom-handle': makeAnchor(root, 0, -0.22, 0.72),
    'rtlsdr-dongle': makeAnchor(root, -0.18, 0.28, 0.18),
    'tablet-brackets': makeAnchor(tabletGroup, 0.68, 0.06, 0.48),
    'sdr-tablet': makeAnchor(tabletGroup, 0, 0.12, -0.08),
  };

  let lastWfUpdate = 0;
  let manualAimDeg: number | null = null;
  let lMatchOn = true;

  const setAimDeg = (deg: number | null) => {
    manualAimDeg = deg;
  };
  const setMatchingOn = (on: boolean) => {
    lMatchOn = on;
  };

  return {
    root,
    anchors: hb9cvAnchors,
    setAimDeg,
    setMatchingOn,
    update: (elapsed: number, autoRotate: boolean, onRssi?: (dbm: number, s11: number) => void) => {
      if (manualAimDeg !== null) {
        const targetRad = (manualAimDeg * Math.PI) / 180;
        root.rotation.y += (targetRad - root.rotation.y) * 0.18;
      } else if (autoRotate) {
        root.rotation.y = elapsed * 0.45;
      }

      // Compute realistic cardioid directional signal strength relative to beacon at 0 deg (-Z)
      const angleRad = root.rotation.y;
      const psi = (Math.PI / 4) * Math.cos(angleRad) - (3 * Math.PI) / 4;
      const cardioid = Math.hypot(1 + Math.cos(psi), Math.sin(psi)) / Math.SQRT2;
      const matchGain = lMatchOn ? 1.0 : 0.28;
      const sigStrength = Math.max(0.08, Math.min(1.0, cardioid * matchGain));

      // Update live 144 MHz waterfall screen at ~15 FPS
      if (elapsed - lastWfUpdate > 0.065) {
        lastWfUpdate = elapsed;
        drawWaterfallFrame(wf.ctx, wf.canvas.width, wf.canvas.height, elapsed, sigStrength);
        wf.tex.needsUpdate = true;
        const rssi = Math.round(-98 + sigStrength * 52);
        const s11 = lMatchOn ? -33.5 : -2.8;
        onRssi?.(rssi, s11);
      }
      // Pulse directional 144 MHz wavefronts forward (-Z)
      waveRings.forEach((ring, idx) => {
        const phase = (elapsed * 0.65 + idx / 3) % 1;
        ring.position.z = -1.32 - phase * (lMatchOn ? 1.15 : 0.48);
        const s = 0.7 + phase * (lMatchOn ? 2.1 : 1.05);
        ring.scale.set(s, s, 1);
        const rMat = ring.material as THREE.MeshBasicMaterial;
        rMat.color.setHex(lMatchOn ? 0x38bdf8 : 0xf59e0b);
        rMat.opacity = (1 - phase) * (lMatchOn ? 0.58 : 0.25);
      });
    },
    dispose: () => {
      tapeTex.dispose();
      wf.tex.dispose();
    },
  };
}

function buildSumoScene(scene: THREE.Object3D, startStationary = false) {
  const stage = new THREE.Group();
  scene.add(stage);

  // Circular Black & White Sumo Dojo (Dohyo) Ring
  const dojoMat = new THREE.MeshStandardMaterial({
    color: 0x14171c,
    roughness: 0.75,
    metalness: 0.1,
  });
  const dojoDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.82, 0.14, 64), dojoMat);
  dojoDisc.position.y = -0.78;
  dojoDisc.receiveShadow = true;
  stage.add(dojoDisc);

  const whiteLineMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.4,
  });
  const dojoBorder = new THREE.Mesh(new THREE.RingGeometry(2.34, 2.62, 64), whiteLineMat);
  dojoBorder.rotation.x = -Math.PI / 2;
  dojoBorder.position.y = -0.705;
  stage.add(dojoBorder);

  // Autonomous Sumo Robot Assembly (scaled cleanly so it cruises & reorients along the Dohyo!)
  const robot = new THREE.Group();
  robot.scale.setScalar(0.76);
  robot.position.set(1.52, -0.21, 0);
  stage.add(robot);

  const redPlaMat = new THREE.MeshStandardMaterial({
    color: 0xd12626,
    roughness: 0.42,
    metalness: 0.05,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x9c6b43,
    roughness: 0.75,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x16191f,
    roughness: 0.85,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.55,
    roughness: 0.35,
  });
  const blackSensorMat = new THREE.MeshStandardMaterial({
    color: 0x111315,
    roughness: 0.35,
    metalness: 0.2,
  });

  // Lower wooden/laser-cut chassis plate + bottom green sensor PCB (seen in sumo-2.png)
  const lowerDeck = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.08, 1.34), woodMat);
  lowerDeck.position.y = -0.34;
  robot.add(lowerDeck);

  const bottomPcb = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.05, 1.2),
    new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45 })
  );
  bottomPcb.position.y = -0.46;
  robot.add(bottomPcb);

  // Iconic RED 3D-Printed Open-Top Box Chassis (walls + top rails + sensor window)
  const wallBack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.02, 0.1), redPlaMat);
  wallBack.position.set(0, 0.16, -0.66);
  wallBack.castShadow = true;
  robot.add(wallBack);

  // Front wall split around SHARP IR sensor cutout window
  const wallFrontBot = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.42, 0.1), redPlaMat);
  wallFrontBot.position.set(0, -0.14, 0.66);
  robot.add(wallFrontBot);
  const wallFrontTop = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.22, 0.1), redPlaMat);
  wallFrontTop.position.set(0, 0.56, 0.66);
  robot.add(wallFrontTop);
  [-0.56, 0.56].forEach((xSide) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.1), redPlaMat);
    pillar.position.set(xSide, 0.25, 0.66);
    robot.add(pillar);
  });

  // Left & Right red walls
  [-0.66, 0.66].forEach((xWall) => {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.02, 1.24), redPlaMat);
    sideWall.position.set(xWall, 0.16, 0);
    sideWall.castShadow = true;
    robot.add(sideWall);
  });

  // Front Wedge Ramp (matte dark steel scoop)
  const wedge = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.06, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
  );
  wedge.position.set(0, -0.5, 0.78);
  wedge.rotation.x = 0.48;
  robot.add(wedge);

  // SHARP IR Distance Sensor mounted inside front window (matching sumo-1.png)
  const sharpBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 0.22), blackSensorMat);
  sharpBody.position.set(0, 0.24, 0.69);
  robot.add(sharpBody);

  [-0.14, 0.14].forEach((lx) => {
    const lens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.06, 16),
      new THREE.MeshStandardMaterial({
        color: 0x450a0a,
        emissive: 0xef4444,
        emissiveIntensity: 0.35,
        roughness: 0.15,
      })
    );
    lens.rotation.x = Math.PI / 2;
    lens.position.set(lx, 0.24, 0.8);
    robot.add(lens);
  });

  // Main Custom Etched PCB inside open bay (matching sumo-1.png)
  const pcbTex = createSumoPcbTexture();
  const pcbBoard = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.05, 1.02),
    new THREE.MeshStandardMaterial({ map: pcbTex, metalness: 0.55, roughness: 0.38 })
  );
  pcbBoard.position.set(0, 0.2, -0.02);
  robot.add(pcbBoard);

  // Black IC & MOSFET components on PCB
  const ic = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.28), blackSensorMat);
  ic.position.set(0.24, 0.26, -0.14);
  robot.add(ic);

  // Glowing Warm-Amber Status LED inside the bay (seen clearly in sumo-2.png!)
  const ledMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 12, 12),
    new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.2,
    })
  );
  ledMesh.position.set(-0.24, 0.28, 0.12);
  robot.add(ledMesh);

  const ledLight = new THREE.PointLight(0xf59e0b, 1.6, 2.2);
  ledLight.position.set(-0.24, 0.42, 0.12);
  robot.add(ledLight);

  // Small Red Breakout Module perched on rear-left corner (seen in sumo-2.png)
  const miniBreakout = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.05, 0.26),
    new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.4 })
  );
  miniBreakout.position.set(-0.46, 0.7, -0.52);
  robot.add(miniBreakout);

  // Colorful Red/Yellow/Black Jumper Wire Harnesses curving inside bay
  const wireSpecs = [
    { color: 0xeab308, pts: [[-0.1, 0.25, 0.05], [-0.4, 0.58, 0.28], [-0.55, 0.3, 0.42]] },
    { color: 0xef4444, pts: [[0.02, 0.25, 0.08], [-0.32, 0.62, 0.32], [-0.5, 0.28, 0.46]] },
    { color: 0x1e293b, pts: [[0.14, 0.25, -0.05], [0.42, 0.64, -0.35], [0.52, 0.38, -0.55]] },
    { color: 0xf97316, pts: [[-0.2, 0.25, -0.15], [-0.45, 0.72, -0.34], [-0.46, 0.72, -0.52]] },
  ];
  wireSpecs.forEach((ws) => {
    const curve = new THREE.CatmullRomCurve3(
      ws.pts.map(([x, y, z]) => new THREE.Vector3(x, y, z))
    );
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 20, 0.02, 8, false),
      new THREE.MeshStandardMaterial({ color: ws.color, roughness: 0.5 })
    );
    robot.add(tube);
  });

  // Two Large Spoked Wheels (Left & Right) that Counter-Rotate!
  const makeWheel = (xPos: number) => {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(xPos, -0.18, 0);

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.16, 28), tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wheelGroup.add(tire);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 16), rimMat);
    hub.rotation.z = Math.PI / 2;
    wheelGroup.add(hub);

    // 5 spokes so counter-rotation is unmistakably visible!
    for (let s = 0; s < 5; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.78, 0.07), rimMat);
      spoke.rotation.x = (s * Math.PI) / 5;
      wheelGroup.add(spoke);
    }

    robot.add(wheelGroup);
    return wheelGroup;
  };

  const leftWheel = makeWheel(-0.82);
  const rightWheel = makeWheel(0.82);

  // Subtle translucent cyan IR detection beam sweeping forward from SHARP sensor
  const irConeMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const irCone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.35, 24, 1, true), irConeMat);
  irCone.rotation.x = -Math.PI / 2;
  irCone.position.set(0, 0.24, 1.48);
  robot.add(irCone);

  // Under-scoop white-line IR sensor reflection spot (lights up bright when following/detecting white ring!)
  const lineSensorDotMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.65,
  });
  const lineSensorDot = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), lineSensorDotMat);
  lineSensorDot.rotation.x = -Math.PI / 2;
  lineSensorDot.position.set(0, -0.62, 0.88);
  robot.add(lineSensorDot);

  // Autonomous Sumo Robot Finite-State Machine:
  // 1) follow-line: cruises forward smoothly hugging the white Dojo perimeter line
  // 2) reorient-inward: pivots cleanly on itself to face across the arena
  // 3) cross-dojo: charges forward across the black Dojo until front IR hits opposite white line
  // 4) edge-evade: quick reverse pulse + spin search before locking back onto the white line!
  const RING_R = 1.62;
  const fsm = {
    state: 'follow-line' as 'follow-line' | 'reorient-inward' | 'cross-dojo' | 'edge-evade',
    stateTime: 0,
    x: RING_R,
    z: 0,
    orbitAngle: 0, // angle around Dojo while following the white line
    heading: Math.PI, // facing tangent along the white ring
    targetHeading: Math.PI,
    wheelL: 0,
    wheelR: 0,
    followDuration: 4.2,
    dirSign: 1, // +1 CCW or -1 CW around white line
  };

  const shortestAngleDiff = (target: number, current: number) => {
    let diff = target - current;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
  };

  // Interactive 3D Opponent Cylinder on the Dohyo (toggled by visitor!)
  const opponentGroup = new THREE.Group();
  const oppBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.36, 0.52, 24),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.3 })
  );
  oppBody.position.y = 0.26;
  oppBody.castShadow = true;
  const oppStripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.335, 0.335, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.45 })
  );
  oppStripe.position.y = 0.44;
  opponentGroup.add(oppBody, oppStripe);
  opponentGroup.visible = false;
  stage.add(opponentGroup);

  const oppState = { active: false, x: 0, z: 0 };
  let sumoMode: 'idle' | 'patrol' | 'opponent' = startStationary ? 'idle' : 'patrol';
  if (startStationary) {
    fsm.x = 0;
    fsm.z = 0;
    fsm.heading = 0;
  }

  const setSumoMode = (nextMode: 'idle' | 'patrol' | 'opponent') => {
    sumoMode = nextMode;
    oppState.active = nextMode === 'opponent';
    opponentGroup.visible = oppState.active;
    if (oppState.active) {
      oppState.x = 0.72;
      oppState.z = 0.72;
      opponentGroup.position.set(oppState.x, -0.45, oppState.z);
    }
    return sumoMode;
  };

  // All 6 component anchors parented straight onto the robot!
  const sumoAnchors: Record<string, THREE.Object3D> = {
    'sharp-ir': makeAnchor(robot, 0, 0.26, 0.72),
    'sumo-pcb': makeAnchor(robot, 0, 0.34, -0.02),
    'cny70-line': makeAnchor(robot, 0, -0.18, 0.66),
    'sumo-chassis': makeAnchor(robot, -0.52, 0.36, -0.45),
    'sumo-drive': makeAnchor(robot, -0.86, -0.12, 0.02),
    'sumo-harness': makeAnchor(robot, 0.44, 0.46, -0.34),
  };

  return {
    root: stage,
    anchors: sumoAnchors,
    setSumoMode,
    update: (elapsed: number, dt: number) => {
      fsm.stateTime += dt;
      let vLin = 0;
      let vAng = 0;

      if (sumoMode === 'idle') {
        // Stationary centered inspection pose — user orbits, zooms & clicks components freely!
        fsm.x += (0 - fsm.x) * Math.min(1, dt * 6);
        fsm.z += (0 - fsm.z) * Math.min(1, dt * 6);
        const hDiff = shortestAngleDiff(0, fsm.heading);
        fsm.heading += hDiff * Math.min(1, dt * 6);
        lineSensorDotMat.color.setHex(0x34d399);
        lineSensorDotMat.opacity = 0.35;
        irConeMat.color.setHex(0x38bdf8);
        irConeMat.opacity = 0.12 + Math.sin(elapsed * 3) * 0.03;
      } else if (oppState.active) {
        // Real Sharp IR target-lock + push behavior until CNY70 detects white ring!
        const dx = oppState.x - fsm.x;
        const dz = oppState.z - fsm.z;
        const distToOpp = Math.hypot(dx, dz);
        const desiredHeading = Math.atan2(dx, dz);
        const diff = shortestAngleDiff(desiredHeading, fsm.heading);
        const turnRate = Math.sign(diff) * Math.min(Math.abs(diff) * 6.0, 4.0);
        fsm.heading += turnRate * dt;
        vAng = turnRate;

        const robotDist = Math.hypot(fsm.x, fsm.z);
        if (Math.abs(diff) < 0.28 && robotDist < RING_R - 0.04) {
          const chargeSpeed = 1.9;
          fsm.x += Math.sin(fsm.heading) * chargeSpeed * dt;
          fsm.z += Math.cos(fsm.heading) * chargeSpeed * dt;
          vLin = chargeSpeed;
          // Push opponent back on contact!
          if (distToOpp < 0.92) {
            oppState.x += Math.sin(fsm.heading) * chargeSpeed * 1.15 * dt;
            oppState.z += Math.cos(fsm.heading) * chargeSpeed * 1.15 * dt;
            const oppR = Math.hypot(oppState.x, oppState.z);
            if (oppR > RING_R + 0.55) {
              // Pushed out of ring -> respawn opponent near center!
              oppState.x = -fsm.x * 0.3;
              oppState.z = -fsm.z * 0.3;
            }
            opponentGroup.position.set(oppState.x, -0.45, oppState.z);
          }
        } else if (robotDist >= RING_R - 0.04) {
          // CNY70 white-line emergency brake & reverse!
          lineSensorDotMat.color.setHex(0xf59e0b);
          lineSensorDotMat.opacity = 0.95;
          fsm.x *= 0.94;
          fsm.z *= 0.94;
          vLin = -0.9;
        }
        irConeMat.color.setHex(0xef4444);
        irConeMat.opacity = 0.34 + Math.sin(elapsed * 14) * 0.08;
      } else if (fsm.state === 'follow-line') {
        irConeMat.color.setHex(0x38bdf8);
        // Drive smoothly forward hugging the white boundary ring!
        const angularSpeed = 0.72 * fsm.dirSign;
        fsm.orbitAngle += angularSpeed * dt;
        fsm.x = Math.cos(fsm.orbitAngle) * RING_R;
        fsm.z = Math.sin(fsm.orbitAngle) * RING_R;
        // Tangent heading along the circle (+Z is robot front: dir = (sin h, cos h))
        const tx = -Math.sin(fsm.orbitAngle) * fsm.dirSign;
        const tz = Math.cos(fsm.orbitAngle) * fsm.dirSign;
        const desiredHeading = Math.atan2(tx, tz);
        const diff = shortestAngleDiff(desiredHeading, fsm.heading);
        fsm.heading += diff * Math.min(1, dt * 8);

        vLin = Math.abs(angularSpeed) * RING_R;
        vAng = angularSpeed;
        lineSensorDotMat.color.setHex(0x34d399);
        lineSensorDotMat.opacity = 0.75;

        if (fsm.stateTime >= fsm.followDuration) {
          // Periodically brake and reorient inward across the Dojo!
          fsm.state = 'reorient-inward';
          fsm.stateTime = 0;
          // Aim toward the opposite side of the Dojo with a slight offset
          const inwardAngle = Math.atan2(-fsm.x, -fsm.z) + (Math.sin(elapsed) * 0.45);
          fsm.targetHeading = inwardAngle;
        }
      } else if (fsm.state === 'reorient-inward') {
        // Pivot cleanly in place (counter-rotating wheels!) to face across the black Dojo
        const diff = shortestAngleDiff(fsm.targetHeading, fsm.heading);
        const turnRate = Math.sign(diff) * Math.min(Math.abs(diff) * 5.2, 3.2);
        fsm.heading += turnRate * dt;
        vLin = 0;
        vAng = turnRate;
        lineSensorDotMat.color.setHex(0x38bdf8);
        lineSensorDotMat.opacity = 0.55;

        if (Math.abs(diff) < 0.06 || fsm.stateTime > 1.35) {
          fsm.state = 'cross-dojo';
          fsm.stateTime = 0;
        }
      } else if (fsm.state === 'cross-dojo') {
        // Charge forward across the black Dojo until front IR detects the opposite white line!
        const speed = 1.65;
        fsm.x += Math.sin(fsm.heading) * speed * dt;
        fsm.z += Math.cos(fsm.heading) * speed * dt;
        vLin = speed;
        vAng = 0;
        lineSensorDotMat.opacity = 0.15;

        const dist = Math.hypot(fsm.x, fsm.z);
        if (dist >= RING_R) {
          // White line detected! Clamp cleanly at boundary and execute evade-spin!
          fsm.x = (fsm.x / dist) * RING_R;
          fsm.z = (fsm.z / dist) * RING_R;
          fsm.orbitAngle = Math.atan2(fsm.z, fsm.x);
          fsm.dirSign = -fsm.dirSign; // Alternate CW / CCW line-following!
          fsm.state = 'edge-evade';
          fsm.stateTime = 0;
          const tx = -Math.sin(fsm.orbitAngle) * fsm.dirSign;
          const tz = Math.cos(fsm.orbitAngle) * fsm.dirSign;
          fsm.targetHeading = Math.atan2(tx, tz);
        }
      } else {
        // edge-evade: brief reverse pulse (0..0.28s) then crisp spin to align with white line!
        lineSensorDotMat.color.setHex(0xf59e0b);
        lineSensorDotMat.opacity = 0.9;
        if (fsm.stateTime < 0.28) {
          const rev = -0.85;
          fsm.x += Math.sin(fsm.heading) * rev * dt;
          fsm.z += Math.cos(fsm.heading) * rev * dt;
          vLin = rev;
          vAng = 0;
        } else {
          // Smoothly pull back to RING_R while spinning onto tangent heading
          const dist = Math.hypot(fsm.x, fsm.z) || 1;
          const pull = (RING_R - dist) * Math.min(1, dt * 4);
          fsm.x += (fsm.x / dist) * pull;
          fsm.z += (fsm.z / dist) * pull;
          const diff = shortestAngleDiff(fsm.targetHeading, fsm.heading);
          const turnRate = Math.sign(diff) * Math.min(Math.abs(diff) * 5.5, 3.6);
          fsm.heading += turnRate * dt;
          vLin = 0;
          vAng = turnRate;

          if (Math.abs(diff) < 0.06 || fsm.stateTime > 1.5) {
            fsm.state = 'follow-line';
            fsm.stateTime = 0;
            fsm.followDuration = 3.4 + ((Math.floor(elapsed) * 7) % 20) * 0.12;
          }
        }
      }

      // Apply pose & exact differential-drive wheel kinematics (zero wheel slip!)
      robot.position.set(fsm.x, -0.21, fsm.z);
      robot.rotation.y = fsm.heading;
      const wheelR = 0.36;
      const halfTrack = 0.62;
      fsm.wheelL += ((vLin + vAng * halfTrack) / wheelR) * dt;
      fsm.wheelR += ((vLin - vAng * halfTrack) / wheelR) * dt;
      leftWheel.rotation.x = fsm.wheelL;
      rightWheel.rotation.x = fsm.wheelR;

      // SHARP IR beam pulses brighter during charge & reorientation!
      if (sumoMode === 'patrol') {
        irConeMat.opacity =
          fsm.state === 'cross-dojo'
            ? 0.26 + Math.sin(elapsed * 9) * 0.06
            : 0.14 + Math.sin(elapsed * 5) * 0.05;
      }
    },
    dispose: () => {
      pcbTex.dispose();
    },
  };
}

function buildSafeScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const steelBlackMat = new THREE.MeshStandardMaterial({
    color: 0x161a21,
    metalness: 0.55,
    roughness: 0.45,
  });
  const brushedSilverMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.78,
    roughness: 0.28,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.92,
    roughness: 0.15,
  });
  const redVelvetMat = new THREE.MeshStandardMaterial({
    color: 0x7f1d1d,
    roughness: 0.92,
    metalness: 0.02,
  });
  const redCapMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.35,
    metalness: 0.15,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    metalness: 0.9,
    roughness: 0.2,
  });

  // Subtle lab bench surface disc
  const bench = new THREE.Mesh(
    new THREE.CylinderGeometry(3.1, 3.2, 0.08, 48),
    new THREE.MeshStandardMaterial({ color: 0x0f1522, roughness: 0.85, metalness: 0.1 })
  );
  bench.position.y = -0.88;
  bench.receiveShadow = true;
  root.add(bench);

  // ---------------- ELECTRONIC SAFE (COFFRE-FORT) ----------------
  const safeGroup = new THREE.Group();
  safeGroup.position.set(0.45, 0.02, -0.35);
  safeGroup.rotation.y = -0.22;
  root.add(safeGroup);

  // Hollow Safe Body (5 solid steel panels so the interior is genuinely hollow!)
  const bodyBack = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.65, 0.14), steelBlackMat);
  bodyBack.position.z = -0.76;
  safeGroup.add(bodyBack);

  const bodyTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 1.66), steelBlackMat);
  bodyTop.position.y = 0.76;
  bodyTop.castShadow = true;
  safeGroup.add(bodyTop);

  const bodyBottom = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 1.66), steelBlackMat);
  bodyBottom.position.y = -0.76;
  safeGroup.add(bodyBottom);

  const bodyLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 1.66), steelBlackMat);
  bodyLeft.position.x = -1.03;
  bodyLeft.castShadow = true;
  safeGroup.add(bodyLeft);

  const bodyRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 1.66), steelBlackMat);
  bodyRight.position.x = 1.03;
  bodyRight.castShadow = true;
  safeGroup.add(bodyRight);

  // Iconic Crimson Red Velvet Interior Floor (straight from coffre-4.png!)
  const velvetFloor = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.03, 1.4), redVelvetMat);
  velvetFloor.position.set(0, -0.68, -0.02);
  safeGroup.add(velvetFloor);

  // Subtle glowing interior light & precision payload block inside safe
  const innerLight = new THREE.PointLight(0x38bdf8, 0.0, 2.8);
  innerLight.position.set(0, 0.25, -0.1);
  safeGroup.add(innerLight);

  const payload = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28, 0),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.7,
      roughness: 0.18,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
    })
  );
  payload.position.set(-0.08, -0.32, -0.12);
  safeGroup.add(payload);

  // Hinged Steel Door (pivots on right-hand edge x = +0.96, z = +0.78)
  const doorPivot = new THREE.Group();
  doorPivot.position.set(0.96, 0, 0.78);
  safeGroup.add(doorPivot);

  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(1.94, 1.44, 0.14), steelBlackMat);
  doorPanel.position.set(-0.96, 0, 0);
  doorPanel.castShadow = true;
  doorPivot.add(doorPanel);

  // Brushed Silver Recessed Front Plate (exact match to coffre-4.png!)
  const silverPlate = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.24, 0.03), brushedSilverMat);
  silverPlate.position.set(-0.96, 0, 0.075);
  doorPivot.add(silverPlate);

  // 12-Key Numeric Keypad on right side of door
  const keypadTex = createSafeKeypadTexture();
  const keypad = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.96, 0.04),
    new THREE.MeshStandardMaterial({ map: keypadTex, roughness: 0.4 })
  );
  keypad.position.set(-0.52, 0, 0.09);
  doorPivot.add(keypad);

  // Status LED on Keypad (Red Locked -> Emerald Green Unlocked)
  const statusLedMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 2.0,
  });
  const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), statusLedMat);
  statusLed.position.set(-0.52, 0.41, 0.115);
  doorPivot.add(statusLed);

  // Rotary Black/Silver Safe Handle on left side of door
  const handleGroup = new THREE.Group();
  handleGroup.position.set(-1.32, 0.02, 0.11);
  doorPivot.add(handleGroup);

  const handleRing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.06, 24), steelBlackMat);
  handleRing.rotation.x = Math.PI / 2;
  handleGroup.add(handleRing);

  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.09), brushedSilverMat);
  handleBar.position.z = 0.03;
  handleGroup.add(handleBar);

  // Two Solid Chrome Locking Bolts on the left inner edge of the door (retract on unlock!)
  const boltTop = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.24, 16), chromeMat);
  boltTop.rotation.z = Math.PI / 2;
  boltTop.position.set(-1.98, 0.36, 0);
  doorPivot.add(boltTop);

  const boltBot = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.24, 16), chromeMat);
  boltBot.rotation.z = Math.PI / 2;
  boltBot.position.set(-1.98, -0.36, 0);
  doorPivot.add(boltBot);

  // ---------------- HACKRF ONE SDR (FOREGROUND LEFT) ----------------
  const hackrfTex = createHackRfTopTexture();
  const hackrfGroup = new THREE.Group();
  hackrfGroup.position.set(-1.55, -0.72, 0.85);
  hackrfGroup.rotation.y = 0.38;
  root.add(hackrfGroup);

  const hackrfMats = [
    steelBlackMat,
    steelBlackMat,
    new THREE.MeshStandardMaterial({ map: hackrfTex, roughness: 0.35, metalness: 0.4 }),
    steelBlackMat,
    steelBlackMat,
    steelBlackMat,
  ];
  const hackrfBody = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.22, 0.68), hackrfMats);
  hackrfBody.castShadow = true;
  hackrfGroup.add(hackrfBody);

  // Gold SMA antenna connector on left
  const smaLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 12), goldMat);
  smaLeft.rotation.z = Math.PI / 2;
  smaLeft.position.set(-0.68, 0, 0);
  hackrfGroup.add(smaLeft);

  // Two iconic bright RED caps on the right end (exact match to coffre-4.png!)
  [-0.14, 0.14].forEach((zCap) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.14, 12), redCapMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(0.68, 0, zCap);
    hackrfGroup.add(cap);
  });

  // ---------------- 433.92 MHz REMOTE CONTROL (TS2DE, FOREGROUND RIGHT) ----------------
  const remoteGroup = new THREE.Group();
  remoteGroup.position.set(-0.22, -0.75, 1.55);
  remoteGroup.rotation.y = -0.32;
  root.add(remoteGroup);

  const remoteBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.13, 0.78),
    new THREE.MeshStandardMaterial({ color: 0x20252e, roughness: 0.5, metalness: 0.15 })
  );
  remoteBody.castShadow = true;
  remoteGroup.add(remoteBody);

  const remoteBtnMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.4,
    roughness: 0.3,
  });
  const remoteBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.06, 20), remoteBtnMat);
  remoteBtn.position.set(0, 0.08, -0.14);
  remoteGroup.add(remoteBtn);

  const remoteLedMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 0.1,
  });
  const remoteLed = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), remoteLedMat);
  remoteLed.position.set(0, 0.075, -0.32);
  remoteGroup.add(remoteLed);

  // Expanding Cyan 433.92 MHz RF Signal Rings
  const rfRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const rMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.15, 0.015, 10, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0 })
    );
    rMesh.rotation.x = Math.PI / 2;
    rMesh.position.set(-0.22, -0.62, 1.48);
    root.add(rMesh);
    rfRings.push(rMesh);
  }

  // Animation State Machine (Supports Auto-Cycle + Manual Remote + HackRF RX Capture + HackRF TX Replay!)
  const animState = {
    isOpen: false,
    openProgress: 0, // 0 = closed, 1 = fully open
    pulseTimer: 0, // > 0 while RF pulse rings animate
    pulseSource: 'remote' as 'remote' | 'hackrf-rx' | 'hackrf-tx',
    captured: false,
    manualOverride: false,
    lastAutoToggle: 0,
  };

  const triggerRemote = () => {
    animState.manualOverride = true;
    animState.isOpen = !animState.isOpen;
    animState.pulseSource = 'remote';
    animState.pulseTimer = 1.15;
    return animState.isOpen;
  };

  const triggerHackrfCapture = () => {
    animState.manualOverride = true;
    animState.captured = true;
    animState.pulseSource = 'hackrf-rx';
    animState.pulseTimer = 1.15;
    return true;
  };

  const triggerHackrfReplay = () => {
    animState.manualOverride = true;
    animState.captured = true;
    animState.isOpen = true;
    animState.pulseSource = 'hackrf-tx';
    animState.pulseTimer = 1.25;
    return true;
  };

  const safeAnchors: Record<string, THREE.Object3D> = {
    'pt2262-remote': makeAnchor(remoteGroup, 0, 0.14, 0),
    'hackrf-one': makeAnchor(hackrfGroup, 0, 0.18, 0),
    'udp-pipeline': makeAnchor(hackrfGroup, -0.68, 0.12, -0.15),
    'safe-keypad': makeAnchor(safeGroup, 0.42, 0.36, 0.72),
    'safe-bolts': makeAnchor(safeGroup, -0.58, 0.05, 0.72),
  };

  return {
    root,
    anchors: safeAnchors,
    remoteGroup,
    triggerRemote,
    triggerHackrfCapture,
    triggerHackrfReplay,
    update: (elapsed: number, dt: number, onStateChange?: (open: boolean) => void) => {
      // Gentle automatic demo cycle every 4.6 seconds unless manually clicked
      if (!animState.manualOverride && elapsed - animState.lastAutoToggle > 4.6) {
        animState.lastAutoToggle = elapsed;
        animState.isOpen = !animState.isOpen;
        animState.pulseSource = 'remote';
        animState.pulseTimer = 1.15;
        onStateChange?.(animState.isOpen);
      }

      // Remote / HackRF RF pulse rings (emanates from remote OR from HackRF One SMA antenna!)
      if (animState.pulseTimer > 0) {
        animState.pulseTimer = Math.max(0, animState.pulseTimer - dt);
        const p = 1 - animState.pulseTimer / 1.15;
        const fromHackrf = animState.pulseSource === 'hackrf-tx';
        const isCapture = animState.pulseSource === 'hackrf-rx';
        remoteBtn.position.y = !fromHackrf && p < 0.25 ? 0.055 : 0.08;
        remoteLedMat.emissiveIntensity = !fromHackrf && p < 0.45 ? 3.5 : 0.1;
        rfRings.forEach((ring, idx) => {
          const rp = p * 1.4 - idx * 0.22;
          const rMat = ring.material as THREE.MeshBasicMaterial;
          if (rp > 0 && rp < 1) {
            const sc = 1 + rp * (fromHackrf ? 8.5 : 7.5);
            ring.scale.set(sc, sc, 1);
            if (fromHackrf) {
              // Emit directly from HackRF One (-1.55, -0.62, 0.85) toward Safe (+0.45, 0.0, -0.35)!
              ring.position.set(-1.55 + rp * 1.65, -0.58 + rp * 0.55, 0.85 - rp * 1.05);
              rMat.color.setHex(0x10b981);
            } else if (isCapture) {
              // Travel from Remote (-0.22, -0.62, 1.48) into HackRF One (-1.55, -0.62, 0.85)!
              ring.position.set(-0.22 - rp * 1.33, -0.62 + Math.sin(rp * Math.PI) * 0.25, 1.48 - rp * 0.63);
              rMat.color.setHex(0xf59e0b);
            } else {
              ring.position.set(-0.22, -0.62 + rp * 0.55, 1.48 - rp * 0.85);
              rMat.color.setHex(0x38bdf8);
            }
            rMat.opacity = (1 - rp) * 0.85;
          } else {
            rMat.opacity = 0;
          }
        });
      } else {
        remoteBtn.position.y = 0.08;
        remoteLedMat.emissiveIntensity = 0.1;
        rfRings.forEach((r) => ((r.material as THREE.MeshBasicMaterial).opacity = 0));
      }

      // Smoothly animate bolts -> handle -> door swing
      const target = animState.isOpen ? 1 : 0;
      animState.openProgress += (target - animState.openProgress) * Math.min(1, dt * 4.2);

      // Bolts retract cleanly in [0..0.25]
      const boltRetract = Math.min(1, animState.openProgress / 0.25);
      boltTop.position.x = -1.98 + boltRetract * 0.16;
      boltBot.position.x = -1.98 + boltRetract * 0.16;

      // Handle rotates cleanly
      handleGroup.rotation.z = -boltRetract * 0.85;

      // Door swings open in [0.18..1.0] to ~102 deg
      const doorSwing = Math.max(0, (animState.openProgress - 0.18) / 0.82);
      const easedDoor = 1 - Math.pow(1 - doorSwing, 3);
      doorPivot.rotation.y = easedDoor * 1.78;

      // Safe LED switches RED -> GREEN & interior lights up
      if (animState.isOpen) {
        statusLedMat.color.setHex(0x10b981);
        statusLedMat.emissive.setHex(0x10b981);
      } else {
        statusLedMat.color.setHex(0xef4444);
        statusLedMat.emissive.setHex(0xef4444);
      }
      innerLight.intensity = easedDoor * 2.2;
      payload.rotation.y = elapsed * 1.1;
      payload.position.y = -0.32 + Math.sin(elapsed * 2.2) * 0.04;
    },
    dispose: () => {
      keypadTex.dispose();
      hackrfTex.dispose();
    },
  };
}

interface JrcTelemetry {
  score: number;
  lastReactionMs: number;
  activeBtn: string;
  hitFlash: boolean;
}

function buildJrcScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const BOARD_W = 3.2;
  const BOARD_H = 0.08;
  const Y_TOP = BOARD_H / 2;
  const toBoard = (u: number, v: number): [number, number] => [
    (u - 0.5) * BOARD_W,
    (v - 0.5) * BOARD_W,
  ];

  // Subtle dark ESD lab mat disc underneath the PCB
  const esdMat = new THREE.Mesh(
    new THREE.CylinderGeometry(2.75, 2.85, 0.06, 56),
    new THREE.MeshStandardMaterial({ color: 0x0d1526, roughness: 0.85, metalness: 0.08 })
  );
  esdMat.position.y = -0.34;
  esdMat.receiveShadow = true;
  root.add(esdMat);

  // Load Louison's EXACT KiCad PCB top image onto the top face of the 3D FR4 board!
  const loader = new THREE.TextureLoader();
  const pcbTopTex = loader.load('/images/jrc-pcb-top.webp');
  pcbTopTex.colorSpace = THREE.SRGBColorSpace;
  pcbTopTex.anisotropy = 8;

  const fr4EdgeMat = new THREE.MeshStandardMaterial({
    color: 0x2f5228,
    roughness: 0.55,
    metalness: 0.1,
  });
  const pcbTopMat = new THREE.MeshStandardMaterial({
    map: pcbTopTex,
    roughness: 0.36,
    metalness: 0.18,
  });
  const pcbBotMat = new THREE.MeshStandardMaterial({
    color: 0x24401f,
    roughness: 0.5,
    metalness: 0.15,
  });

  const pcbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(BOARD_W, BOARD_H, BOARD_W),
    [fr4EdgeMat, fr4EdgeMat, pcbTopMat, pcbBotMat, fr4EdgeMat, fr4EdgeMat]
  );
  pcbMesh.castShadow = true;
  pcbMesh.receiveShadow = true;
  root.add(pcbMesh);

  // 4 Gold Brass Corner Standoffs + Pads (REF**)
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd9a834,
    metalness: 0.88,
    roughness: 0.22,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xdbe2ea,
    metalness: 0.86,
    roughness: 0.22,
  });
  const icMat = new THREE.MeshStandardMaterial({
    color: 0x16191f,
    roughness: 0.38,
    metalness: 0.25,
  });
  const switchBodyMat = new THREE.MeshStandardMaterial({
    color: 0x1e242d,
    roughness: 0.45,
    metalness: 0.2,
  });
  const stemMat = new THREE.MeshStandardMaterial({
    color: 0x111317,
    roughness: 0.3,
    metalness: 0.15,
  });

  [
    [0.095, 0.095],
    [0.905, 0.095],
    [0.095, 0.905],
    [0.905, 0.905],
  ].forEach(([u, v]) => {
    const [x, z] = toBoard(u, v);
    const standoff = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.28, 6), goldMat);
    standoff.position.set(x, -0.17, z);
    root.add(standoff);
  });

  // IC1: ATmega328P-AU TQFP-32 MCU Dead Center (0.50, 0.435)
  const [ic1x, ic1z] = toBoard(0.5, 0.435);
  const mcuChip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.055, 0.28), icMat);
  mcuChip.position.set(ic1x, Y_TOP + 0.028, ic1z);
  mcuChip.castShadow = true;
  root.add(mcuChip);

  // Silver TQFP gull-wing pin strips around IC1
  const pinStripH = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.018, 0.22), silverMat);
  pinStripH.position.set(ic1x, Y_TOP + 0.01, ic1z);
  const pinStripV = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.35), silverMat);
  pinStripV.position.set(ic1x, Y_TOP + 0.01, ic1z);
  root.add(pinStripH, pinStripV);

  // Y1: 16 MHz Metallic Quartz Crystal ABM7 (0.635, 0.415)
  const [y1x, y1z] = toBoard(0.635, 0.415);
  const crystal = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 0.24), silverMat);
  crystal.position.set(y1x, Y_TOP + 0.028, y1z);
  root.add(crystal);

  // IC2: CY7C65213 USB-UART Bridge SSOP-28 (0.515, 0.705)
  const [ic2x, ic2z] = toBoard(0.515, 0.705);
  const uartChip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.2), icMat);
  uartChip.position.set(ic2x, Y_TOP + 0.028, ic2z);
  root.add(uartChip);

  // J2: Brushed Silver USB-B Connector at Bottom Center (0.485, 0.89) + Black Cable
  const [j2x, j2z] = toBoard(0.485, 0.9);
  const usbShell = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.5), silverMat);
  usbShell.position.set(j2x, Y_TOP + 0.18, j2z);
  usbShell.castShadow = true;
  root.add(usbShell);

  const usbCableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(j2x, Y_TOP + 0.16, j2z + 0.25),
    new THREE.Vector3(j2x, Y_TOP + 0.12, j2z + 0.78),
    new THREE.Vector3(j2x - 0.35, -0.22, j2z + 1.15),
  ]);
  const usbCable = new THREE.Mesh(
    new THREE.TubeGeometry(usbCableCurve, 20, 0.055, 10, false),
    icMat
  );
  root.add(usbCable);

  // BZ1: PKMCS0909 Piezo Buzzer Top-Center (0.525, 0.20) + Expanding 880 Hz Golden Sound Rings
  const [bzx, bzz] = toBoard(0.525, 0.2);
  const buzzer = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.11, 0.22), icMat);
  buzzer.position.set(bzx, Y_TOP + 0.055, bzz);
  buzzer.castShadow = true;
  root.add(buzzer);

  const buzzerRings: THREE.Mesh[] = [];
  for (let i = 0; i < 2; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.015, 10, 32),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(bzx, Y_TOP + 0.16, bzz);
    root.add(ring);
    buzzerRings.push(ring);
  }

  // SW5: Flush Reset Tactile Switch (Bottom-Left: 0.145, 0.745)
  const [sw5x, sw5z] = toBoard(0.145, 0.745);
  const sw5Base = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.24), switchBodyMat);
  sw5Base.position.set(sw5x, Y_TOP + 0.035, sw5z);
  const sw5Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.04, 16), silverMat);
  sw5Cap.position.set(sw5x, Y_TOP + 0.08, sw5z);
  root.add(sw5Base, sw5Cap);

  // LED1: Status LED next to SW5 (0.255, 0.745)
  const [led1x, led1z] = toBoard(0.255, 0.745);
  const statusLedMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.8,
  });
  const statusLed = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.045, 0.12), statusLedMat);
  statusLed.position.set(led1x, Y_TOP + 0.025, led1z);
  root.add(statusLed);

  // ---------------- 4 PLAYER CHANNELS: SW1..SW4 + RGB LEDs ----------------
  interface PlayerChannel {
    id: string;
    colorHex: number;
    swPos: THREE.Vector3;
    stem: THREE.Mesh;
    haloMat: THREE.MeshBasicMaterial;
    ledMat: THREE.MeshStandardMaterial;
    ledLight: THREE.PointLight;
    hitTarget: THREE.Object3D;
    pressDepth: number;
  }

  const channelSpecs = [
    { id: 'SW1', sw: [0.72, 0.13] as [number, number], led: [0.875, 0.6] as [number, number], color: 0x10b981 }, // Emerald
    { id: 'SW2', sw: [0.28, 0.13] as [number, number], led: [0.125, 0.6] as [number, number], color: 0x38bdf8 }, // Cyan
    { id: 'SW3', sw: [0.79, 0.39] as [number, number], led: [0.785, 0.6] as [number, number], color: 0xa855f7 }, // Violet
    { id: 'SW4', sw: [0.21, 0.39] as [number, number], led: [0.215, 0.6] as [number, number], color: 0xf59e0b }, // Amber
  ];

  const channels: PlayerChannel[] = channelSpecs.map((spec, idx) => {
    const [sx, sz] = toBoard(spec.sw[0], spec.sw[1]);
    const [lx, lz] = toBoard(spec.led[0], spec.led[1]);

    const swGroup = new THREE.Group();
    swGroup.position.set(sx, Y_TOP, sz);
    swGroup.userData = { channelIdx: idx };
    root.add(swGroup);

    // MCDTS6-1R Tactile Switch Body + Metal Plate + Tall Cylindrical Stem
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.42), switchBodyMat);
    base.position.y = 0.06;
    base.castShadow = true;
    swGroup.add(base);

    const metalFrame = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.025, 0.44), silverMat);
    metalFrame.position.y = 0.125;
    swGroup.add(metalFrame);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.24, 24), stemMat);
    stem.position.y = 0.24;
    stem.castShadow = true;
    swGroup.add(stem);

    // Subtle colored target ring around the switch rim (lights up when active!)
    const haloMat = new THREE.MeshBasicMaterial({
      color: spec.color,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.17, 0.23, 28), haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.145;
    swGroup.add(halo);

    // ASMB RGB SMD LED on its exact footprint
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: spec.color,
      emissiveIntensity: 0.15,
      roughness: 0.2,
    });
    const ledHousing = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.14), ledMat);
    ledHousing.position.set(lx, Y_TOP + 0.03, lz);
    root.add(ledHousing);

    const ledLight = new THREE.PointLight(spec.color, 0, 1.5);
    ledLight.position.set(lx, Y_TOP + 0.22, lz);
    root.add(ledLight);

    return {
      id: spec.id,
      colorHex: spec.color,
      swPos: new THREE.Vector3(sx, Y_TOP + 0.36, sz),
      stem,
      haloMat,
      ledMat,
      ledLight,
      hitTarget: swGroup,
      pressDepth: 0,
    };
  });

  // ---------------- STYLIZED 3D ARTICULATED PLAYER FINGER / HAND ----------------
  // Sleek matte-cobalt / brushed-white robotic-ergonomic finger that plays the game live!
  const playerGroup = new THREE.Group();
  root.add(playerGroup);

  const handShellMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.25,
    roughness: 0.32,
  });
  const jointMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    metalness: 0.5,
    roughness: 0.28,
  });
  const tipPadMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });

  // Fingertip contact pad at local origin (0, 0, 0) so positioning aligns cleanly on switch tops!
  const fingertip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 18, 18), tipPadMat);
  fingertip.position.set(0, 0.06, 0);
  playerGroup.add(fingertip);

  // Distal phalanx angled gracefully back toward the player (+Z, +Y)
  const phalanx1 = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.088, 0.42, 16), handShellMat);
  phalanx1.position.set(0, 0.24, 0.14);
  phalanx1.rotation.x = 0.62;
  phalanx1.castShadow = true;
  playerGroup.add(phalanx1);

  const knuckle1 = new THREE.Mesh(new THREE.SphereGeometry(0.092, 16, 16), jointMat);
  knuckle1.position.set(0, 0.41, 0.28);
  playerGroup.add(knuckle1);

  // Proximal phalanx extending into stylized palm bridge
  const phalanx2 = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.105, 0.52, 16), handShellMat);
  phalanx2.position.set(0, 0.56, 0.52);
  phalanx2.rotation.x = 1.02;
  phalanx2.castShadow = true;
  playerGroup.add(phalanx2);

  const palmBridge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.42), handShellMat);
  palmBridge.position.set(0.08, 0.67, 0.88);
  palmBridge.rotation.x = 0.28;
  palmBridge.castShadow = true;
  playerGroup.add(palmBridge);

  const wristBand = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.17, 0.08), jointMat);
  wristBand.position.set(0.08, 0.72, 1.07);
  wristBand.rotation.x = 0.28;
  playerGroup.add(wristBand);

  // ---------------- LIVE REFLEX GAME STATE MACHINE ----------------
  const game = {
    manualPlay: false,
    activeIdx: 0,
    phase: 'lit' as 'lit' | 'moving' | 'pressing' | 'cooldown',
    phaseTime: 0,
    litStartAt: 0,
    score: 0,
    lastReactionMs: 242,
    buzzerPulse: 0,
    statusFlash: 0,
    handPos: new THREE.Vector3(0.4, 0.95, 0.4),
    handStartPos: new THREE.Vector3(0.4, 0.95, 0.4),
    targetDelay: 0.34,
    sequence: [0, 3, 1, 2, 0, 2, 3, 1],
    seqPtr: 0,
  };

  const nextTargetIdx = () => {
    game.seqPtr = (game.seqPtr + 1) % game.sequence.length;
    return game.sequence[game.seqPtr];
  };

  const triggerHit = (idx: number, reactionMs: number, onTelemetry?: (t: JrcTelemetry) => void) => {
    channels[idx].pressDepth = 1;
    game.buzzerPulse = 0.75;
    game.statusFlash = 0.45;
    game.score += 1;
    game.lastReactionMs = Math.max(120, Math.min(999, Math.round(reactionMs)));
    onTelemetry?.({
      score: game.score,
      lastReactionMs: game.lastReactionMs,
      activeBtn: channels[idx].id,
      hitFlash: true,
    });
  };

  const setManualPlay = (manual: boolean) => {
    game.manualPlay = manual;
    playerGroup.visible = !manual;
    if (manual) {
      game.phase = 'lit';
      game.litStartAt = performance.now();
    } else {
      game.phase = 'lit';
      game.phaseTime = 0;
    }
  };

  const handleManualSwitchClick = (idx: number, onTelemetry?: (t: JrcTelemetry) => void) => {
    channels[idx].pressDepth = 1;
    if (idx === game.activeIdx) {
      const elapsedMs = performance.now() - game.litStartAt;
      triggerHit(idx, elapsedMs, onTelemetry);
      game.activeIdx = nextTargetIdx();
      game.litStartAt = performance.now();
      onTelemetry?.({
        score: game.score,
        lastReactionMs: game.lastReactionMs,
        activeBtn: channels[game.activeIdx].id,
        hitFlash: true,
      });
    } else {
      // Wrong button feedback (brief red status flash)
      statusLedMat.color.setHex(0xef4444);
      statusLedMat.emissive.setHex(0xef4444);
      statusLedMat.emissiveIntensity = 3.0;
      game.statusFlash = 0.35;
    }
  };

  const jrcAnchors: Record<string, THREE.Object3D> = {
    'mcu-atmega': makeAnchor(root, ic1x, Y_TOP + 0.1, ic1z),
    'quartz-16mhz': makeAnchor(root, ic1x + 0.34, Y_TOP + 0.08, ic1z - 0.06),
    'usb-uart': makeAnchor(root, ic2x, Y_TOP + 0.1, ic2z),
    'usb-power': makeAnchor(root, j2x, Y_TOP + 0.18, j2z),
    'switches-rgb': makeAnchor(root, channels[0].swPos.x, Y_TOP + 0.22, channels[0].swPos.z),
    'buzzer-piezo': makeAnchor(root, bzx, Y_TOP + 0.15, bzz),
  };

  return {
    root,
    anchors: jrcAnchors,
    switchTargets: channels.map((c) => c.hitTarget),
    setManualPlay,
    handleManualSwitchClick,
    update: (elapsed: number, dt: number, onTelemetry?: (t: JrcTelemetry) => void) => {
      // Auto-player choreography when not in manual mode
      if (!game.manualPlay) {
        game.phaseTime += dt;
        const activeCh = channels[game.activeIdx];

        if (game.phase === 'lit') {
          // Hover waiting briefly to mimic human visual reaction time
          const hoverY = 0.88 + Math.sin(elapsed * 4) * 0.03;
          game.handPos.lerp(new THREE.Vector3(activeCh.swPos.x * 0.35, hoverY, activeCh.swPos.z * 0.35 + 0.35), Math.min(1, dt * 4));
          if (game.phaseTime >= game.targetDelay) {
            game.phase = 'moving';
            game.phaseTime = 0;
            game.handStartPos.copy(game.handPos);
          }
        } else if (game.phase === 'moving') {
          // Swift parabolic arc straight onto the lit tactile button!
          const dur = 0.28;
          const u = Math.min(1, game.phaseTime / dur);
          const ease = 1 - Math.pow(1 - u, 3);
          game.handPos.lerpVectors(game.handStartPos, activeCh.swPos, ease);
          game.handPos.y += Math.sin(u * Math.PI) * 0.24;
          if (u >= 1) {
            game.phase = 'pressing';
            game.phaseTime = 0;
            const simMs = 215 + ((game.score * 37 + 19) % 78);
            triggerHit(game.activeIdx, simMs, onTelemetry);
          }
        } else if (game.phase === 'pressing') {
          // Depress tactile switch stem physically down
          game.handPos.set(activeCh.swPos.x, activeCh.swPos.y - 0.085, activeCh.swPos.z);
          if (game.phaseTime >= 0.16) {
            game.phase = 'cooldown';
            game.phaseTime = 0;
            game.activeIdx = nextTargetIdx();
            game.targetDelay = 0.28 + ((game.score * 17) % 15) * 0.012;
            onTelemetry?.({
              score: game.score,
              lastReactionMs: game.lastReactionMs,
              activeBtn: channels[game.activeIdx].id,
              hitFlash: false,
            });
          }
        } else {
          // Lift finger cleanly before next reaction
          game.handPos.lerp(new THREE.Vector3(activeCh.swPos.x * 0.45, 0.88, activeCh.swPos.z * 0.45 + 0.25), Math.min(1, dt * 6));
          if (game.phaseTime >= 0.22) {
            game.phase = 'lit';
            game.phaseTime = 0;
          }
        }
        playerGroup.position.copy(game.handPos);
      }

      // Update 4 RGB LEDs, target switch halos, and spring-back tactile stems
      channels.forEach((ch, idx) => {
        const isLit = idx === game.activeIdx && game.phase !== 'cooldown';
        ch.pressDepth = Math.max(0, ch.pressDepth - dt * 5.2);
        ch.stem.position.y = 0.24 - ch.pressDepth * 0.075;

        const targetEmissive = isLit ? 3.2 : 0.12;
        ch.ledMat.emissiveIntensity += (targetEmissive - ch.ledMat.emissiveIntensity) * Math.min(1, dt * 16);
        ch.ledLight.intensity = isLit ? 2.4 : 0;
        ch.haloMat.opacity = isLit ? 0.65 + Math.sin(elapsed * 12) * 0.22 : 0.08;
      });

      // Status LED green pulse on hit
      if (game.statusFlash > 0) {
        game.statusFlash = Math.max(0, game.statusFlash - dt);
        if (statusLedMat.color.getHex() !== 0xef4444) {
          statusLedMat.emissiveIntensity = 2.8;
        }
      } else {
        statusLedMat.color.setHex(0x10b981);
        statusLedMat.emissive.setHex(0x10b981);
        statusLedMat.emissiveIntensity = 0.7;
      }

      // Piezo Buzzer 880 Hz Golden Sound-Wave Rings
      if (game.buzzerPulse > 0) {
        game.buzzerPulse = Math.max(0, game.buzzerPulse - dt);
        const p = 1 - game.buzzerPulse / 0.75;
        buzzerRings.forEach((ring, i) => {
          const rp = p * 1.35 - i * 0.28;
          if (rp > 0 && rp < 1) {
            const sc = 1 + rp * 4.2;
            ring.scale.set(sc, sc, 1);
            ring.position.y = Y_TOP + 0.14 + rp * 0.42;
            (ring.material as THREE.MeshBasicMaterial).opacity = (1 - rp) * 0.85;
          } else {
            (ring.material as THREE.MeshBasicMaterial).opacity = 0;
          }
        });
      } else {
        buzzerRings.forEach((r) => ((r.material as THREE.MeshBasicMaterial).opacity = 0));
      }
    },
    dispose: () => {
      pcbTopTex.dispose();
    },
  };
}

function createListingCardTexture(label: string, price: string, tag: string, tagColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 256, 176);
  ctx.strokeStyle = tagColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 168);

  // Header badge
  ctx.fillStyle = tagColor;
  ctx.fillRect(16, 16, 128, 28);
  ctx.fillStyle = '#0B101B';
  ctx.font = 'bold 14px monospace';
  ctx.fillText(tag, 24, 35);

  // Property silhouette + info
  ctx.fillStyle = '#E2E8F0';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(label, 16, 82);
  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 22px monospace';
  ctx.fillText(price, 16, 114);

  // Progress / AI match bar
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(16, 134, 224, 16);
  ctx.fillStyle = tagColor;
  ctx.fillRect(16, 134, tag === 'HOT LEAD' ? 204 : tag === 'WARM LEAD' ? 148 : 80, 16);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildProspectiaScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const blueBodyMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    metalness: 0.58,
    roughness: 0.25,
  });
  const cobaltDarkMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,
    metalness: 0.65,
    roughness: 0.3,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.8,
    roughness: 0.22,
  });
  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 2.0,
    roughness: 0.15,
  });
  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xfbbf24,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });

  // Base glowing PropTech platform ring
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(2.45, 2.55, 0.08, 56),
    new THREE.MeshStandardMaterial({ color: 0x0c1424, roughness: 0.8, metalness: 0.15 })
  );
  plinth.position.y = -1.02;
  plinth.receiveShadow = true;
  root.add(plinth);

  const plinthGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.2, 0.018, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
  );
  plinthGlowRing.rotation.x = Math.PI / 2;
  plinthGlowRing.position.y = -0.96;
  root.add(plinthGlowRing);

  // ---------------- CENTERPIECE: ICONIC PROSPECT'IA 3D ROCKET-HOUSE ----------------
  const rocketHouse = new THREE.Group();
  rocketHouse.position.set(0, 0.08, 0);
  root.add(rocketHouse);

  // House body (extruded-look architectural cube)
  const houseWalls = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.96, 0.92), blueBodyMat);
  houseWalls.position.y = 0.02;
  houseWalls.castShadow = true;
  rocketHouse.add(houseWalls);

  // Iconic pitched rocket-house roof (4-sided pyramid rotated 45 deg)
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.84, 0.68, 4), cobaltDarkMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 0.84;
  roof.castShadow = true;
  rocketHouse.add(roof);

  // Glowing circular porthole window on front + 4 architectural grid windows on sides
  const portholeRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.032, 12, 24), silverMat);
  portholeRing.position.set(0, 0.16, 0.47);
  rocketHouse.add(portholeRing);

  const portholeGlass = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), cyanGlowMat);
  portholeGlass.position.set(0, 0.16, 0.468);
  rocketHouse.add(portholeGlass);

  // Warm illuminated residential windows on left/right/back walls
  [
    { pos: [0.465, 0.12, -0.14] as [number, number, number], rotY: Math.PI / 2 },
    { pos: [0.465, 0.12, 0.14] as [number, number, number], rotY: Math.PI / 2 },
    { pos: [-0.465, 0.12, -0.14] as [number, number, number], rotY: -Math.PI / 2 },
    { pos: [-0.465, 0.12, 0.14] as [number, number, number], rotY: -Math.PI / 2 },
    { pos: [0, 0.12, -0.465] as [number, number, number], rotY: Math.PI },
  ].forEach(({ pos, rotY }) => {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.24), windowGlowMat);
    win.position.set(pos[0], pos[1], pos[2]);
    win.rotation.y = rotY;
    rocketHouse.add(win);
  });

  // 4 Aerodynamic Rocket Fins around lower corners
  for (let f = 0; f < 4; f++) {
    const finGroup = new THREE.Group();
    finGroup.rotation.y = (f * Math.PI) / 2 + Math.PI / 4;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.34), cobaltDarkMat);
    fin.position.set(0, -0.34, 0.62);
    fin.rotation.x = -0.35;
    finGroup.add(fin);
    rocketHouse.add(finGroup);
  }

  // Thruster Nozzle + Pulsing Cyan Ion Exhaust Cone
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.24, 24), silverMat);
  nozzle.position.y = -0.54;
  rocketHouse.add(nozzle);

  const flameMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.78,
  });
  const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.82, 20), flameMat);
  flameOuter.rotation.x = Math.PI;
  flameOuter.position.y = -0.92;
  rocketHouse.add(flameOuter);

  const flameCore = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.56, 16),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
  );
  flameCore.rotation.x = Math.PI;
  flameCore.position.y = -0.82;
  rocketHouse.add(flameCore);

  const thrusterLight = new THREE.PointLight(0x38bdf8, 2.2, 3.8);
  thrusterLight.position.set(0, -0.82, 0);
  rocketHouse.add(thrusterLight);

  // ---------------- ORBITAL AI QUALIFICATION PIPELINE RING ----------------
  const orbitRingGroup = new THREE.Group();
  orbitRingGroup.rotation.z = -0.14;
  orbitRingGroup.rotation.x = 0.12;
  root.add(orbitRingGroup);

  const trackRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.92, 0.016, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.55 })
  );
  trackRing.rotation.x = Math.PI / 2;
  orbitRingGroup.add(trackRing);

  const innerAiRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.36, 0.012, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.4 })
  );
  innerAiRing.rotation.x = Math.PI / 2;
  innerAiRing.rotation.y = 0.25;
  orbitRingGroup.add(innerAiRing);

  // 4 Floating 3D Real-Estate Listing Cards orbiting through AI Scoring!
  const cardSpecs = [
    { label: 'Bordeaux T4', price: '385 000 €', tag: 'HOT LEAD', color: '#34D399' },
    { label: 'Mérignac Villa', price: '510 000 €', tag: 'HOT LEAD', color: '#34D399' },
    { label: 'Talence T3', price: '268 000 €', tag: 'WARM LEAD', color: '#FBBF24' },
    { label: 'Pessac Maison', price: '445 000 €', tag: 'AI SCORED', color: '#38BDF8' },
  ];

  const cardTextures: THREE.CanvasTexture[] = [];
  const orbitCards = cardSpecs.map((spec, idx) => {
    const tex = createListingCardTexture(spec.label, spec.price, spec.tag, spec.color);
    cardTextures.push(tex);
    const cardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.52, 0.03),
      [
        cobaltDarkMat,
        cobaltDarkMat,
        cobaltDarkMat,
        cobaltDarkMat,
        new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.45, roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.45, roughness: 0.25 }),
      ]
    );
    orbitRingGroup.add(cardMesh);
    return { mesh: cardMesh, baseAngle: (idx * Math.PI) / 2 };
  });

  // Glowing 3D CRM Analytics Bar Cluster hovering on right side
  const kpiGroup = new THREE.Group();
  kpiGroup.position.set(1.95, -0.58, 0.85);
  kpiGroup.rotation.y = -0.45;
  root.add(kpiGroup);

  const kpiBars: THREE.Mesh[] = [];
  const barColors = [0x3b82f6, 0x38bdf8, 0x10b981, 0x34d399];
  const barBaseH = [0.32, 0.52, 0.72, 0.94];
  barColors.forEach((col, i) => {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1, 0.14),
      new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.55,
        roughness: 0.25,
      })
    );
    bar.position.set((i - 1.5) * 0.2, 0, 0);
    bar.scale.y = barBaseH[i];
    bar.position.y = barBaseH[i] / 2 - 0.35;
    kpiGroup.add(bar);
    kpiBars.push(bar);
  });

  // Data Packet Spheres streaming along the orbital ring
  const packets: { mesh: THREE.Mesh; offset: number }[] = [];
  for (let p = 0; p < 10; p++) {
    const pkt = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      new THREE.MeshBasicMaterial({ color: p % 2 === 0 ? 0x38bdf8 : 0x34d399 })
    );
    orbitRingGroup.add(pkt);
    packets.push({ mesh: pkt, offset: (p / 10) * Math.PI * 2 });
  }

  let boostTimer = 0;
  let leadsCount = 15;

  const triggerCampaignBurst = () => {
    boostTimer = 2.0;
    leadsCount += 3;
    return leadsCount;
  };

  const prospectiaAnchors: Record<string, THREE.Object3D> = {
    'chrome-ext': makeAnchor(root, -1.75, 0.28, 0.65),
    'ai-orchestrator': makeAnchor(root, 0, 0.68, 0),
    'llm-qualifier': makeAnchor(root, -1.25, -0.25, 1.35),
    'crm-analytics': makeAnchor(kpiGroup, 0, 0.5, 0),
    'stripe-venture': makeAnchor(root, 0.95, -0.58, 1.15),
  };

  return {
    root,
    anchors: prospectiaAnchors,
    triggerCampaignBurst,
    update: (elapsed: number, dt: number) => {
      if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);
      const speedMult = boostTimer > 0 ? 2.6 : 1.0;

      // Rocket-House hovers & turns gently (thruster flares during campaign burst!)
      rocketHouse.position.y = 0.08 + Math.sin(elapsed * 2.2) * 0.09 + (boostTimer > 0 ? 0.16 : 0);
      rocketHouse.rotation.y = elapsed * 0.38;

      const flare = 1 + Math.sin(elapsed * 18) * 0.12 + (boostTimer > 0 ? 0.45 : 0);
      flameOuter.scale.set(1, flare, 1);
      flameCore.scale.set(1, flare * 0.95, 1);
      thrusterLight.intensity = 2.0 + (boostTimer > 0 ? 1.8 : 0) + Math.sin(elapsed * 14) * 0.3;

      // Orbit the 4 Real-Estate Listing Cards around the Rocket-House
      orbitCards.forEach((c) => {
        const a = c.baseAngle + elapsed * 0.42 * speedMult;
        c.mesh.position.set(Math.cos(a) * 1.92, Math.sin(elapsed * 2 + c.baseAngle) * 0.08, Math.sin(a) * 1.92);
        c.mesh.rotation.y = -a + Math.PI / 2;
      });

      // Stream data packets rapidly around inner & outer rings
      packets.forEach((pk, idx) => {
        const a = pk.offset + elapsed * (idx % 2 === 0 ? 1.45 : -1.1) * speedMult;
        const r = idx % 2 === 0 ? 1.92 : 1.36;
        pk.mesh.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      });

      // Live CRM conversion bars pulse smoothly
      kpiBars.forEach((bar, i) => {
        const h =
          barBaseH[i] +
          Math.sin(elapsed * 2.4 + i * 0.9) * 0.08 +
          (boostTimer > 0 ? 0.22 * ((i + 1) / 4) : 0);
        bar.scale.y = h;
        bar.position.y = h / 2 - 0.35;
      });
    },
    dispose: () => {
      cardTextures.forEach((t) => t.dispose());
    },
  };
}

function createGroundPlaneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Brushed aluminum plate base
  const grad = ctx.createRadialGradient(256, 256, 15, 256, 256, 256);
  grad.addColorStop(0, '#CBD5E1');
  grad.addColorStop(0.7, '#94A3B8');
  grad.addColorStop(1, '#64748B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric calibration circles
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
  ctx.lineWidth = 2;
  [80, 145, 210, 240].forEach((r) => {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Radial azimuth degree ticks (every 15 deg)
  for (let d = 0; d < 360; d += 15) {
    const rad = (d * Math.PI) / 180;
    const inner = d % 45 === 0 ? 215 : 228;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(rad) * inner, 256 + Math.sin(rad) * inner);
    ctx.lineTo(256 + Math.cos(rad) * 246, 256 + Math.sin(rad) * 246);
    ctx.strokeStyle = d % 90 === 0 ? 'rgba(29, 78, 216, 0.7)' : 'rgba(15, 23, 42, 0.35)';
    ctx.lineWidth = d % 90 === 0 ? 3 : 1.5;
    ctx.stroke();
  }

  // Cardinal labels
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('0° N', 256, 36);
  ctx.fillText('180°', 256, 492);
  ctx.fillText('90°', 474, 262);
  ctx.fillText('270°', 42, 262);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createKrakenTopTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Iconic KrakenSDR matte dark-teal/black anodized enclosure
  ctx.fillStyle = '#0F1F29';
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('KrakenSDR', 36, 98);

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 17px monospace';
  ctx.fillText('5-CH PHASE COHERENT · 143.05 MHz', 36, 134);

  // 5 channel port labels along the top/rear edge
  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 15px monospace';
  ['CH0', 'CH1', 'CH2', 'CH3', 'CH4'].forEach((ch, idx) => {
    ctx.fillText(ch, 58 + idx * 88, 42);
  });

  // Subtle 5-wave coherent sine emblem at bottom right
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 36; x <= 474; x += 4) {
    const y = 198 + Math.sin((x - 36) * 0.065) * 16;
    if (x === 36) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildGravesScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const plateY = -0.62;
  const arrayR = 1.24;

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.88,
    roughness: 0.2,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x16202c,
    metalness: 0.6,
    roughness: 0.35,
  });
  const coaxMat = new THREE.MeshStandardMaterial({
    color: 0x111317,
    roughness: 0.65,
    metalness: 0.1,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    metalness: 0.92,
    roughness: 0.18,
  });

  // ---------------- ALUMINUM GROUND-PLANE PLATE ----------------
  const gpTex = createGroundPlaneTexture();
  const plateSideMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.8,
    roughness: 0.3,
  });
  const plateTopMat = new THREE.MeshStandardMaterial({
    map: gpTex,
    metalness: 0.65,
    roughness: 0.34,
  });
  const groundPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.2, 0.1, 64),
    [plateSideMat, plateTopMat, plateSideMat]
  );
  groundPlate.position.y = plateY;
  groundPlate.receiveShadow = true;
  groundPlate.castShadow = true;
  root.add(groundPlate);

  // Tripod / pedestal hub under ground plate
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 0.35, 24), darkMetalMat);
  pedestal.position.y = plateY - 0.22;
  root.add(pedestal);

  // ---------------- KRAKENSDR 5-CHANNEL RECEIVER ON PLATE ----------------
  const krakenTex = createKrakenTopTexture();
  const krakenGroup = new THREE.Group();
  krakenGroup.position.set(0, plateY + 0.18, 0.18);
  root.add(krakenGroup);

  const krakenMats = [
    darkMetalMat,
    darkMetalMat,
    new THREE.MeshStandardMaterial({ map: krakenTex, metalness: 0.45, roughness: 0.32 }),
    darkMetalMat,
    darkMetalMat,
    darkMetalMat,
  ];
  const krakenBody = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.24, 0.68), krakenMats);
  krakenBody.castShadow = true;
  krakenGroup.add(krakenBody);

  // Glowing Emerald Power / Coherent Lock LED on KrakenSDR front
  const lockLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 10, 10),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 2.4,
    })
  );
  lockLed.position.set(0.45, 0.02, 0.35);
  krakenGroup.add(lockLed);

  // 5 Gold SMA Ports along the rear face (-Z) of the KrakenSDR
  const smaPortWorldPositions: THREE.Vector3[] = [];
  for (let k = 0; k < 5; k++) {
    const px = -0.42 + k * 0.21;
    const sma = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.12, 12), goldMat);
    sma.rotation.x = Math.PI / 2;
    sma.position.set(px, 0.0, -0.38);
    krakenGroup.add(sma);
    smaPortWorldPositions.push(new THREE.Vector3(px, plateY + 0.18, 0.18 - 0.43));
  }

  // ---------------- 5 VHF WHIP ANTENNAS + 5 COAX CABLES INTO KRAKENSDR ----------------
  const coaxCurves: THREE.CatmullRomCurve3[] = [];
  const coaxPulses: THREE.Mesh[] = [];
  const antennaAngles: number[] = [];

  for (let k = 0; k < 5; k++) {
    // 5 antennas evenly spaced around the circular array (offset so front center stays clean for KrakenSDR)
    const ang = -Math.PI / 2 + (k * Math.PI * 2) / 5;
    antennaAngles.push(ang);
    const ax = Math.cos(ang) * arrayR;
    const az = Math.sin(ang) * arrayR;

    const antGroup = new THREE.Group();
    antGroup.position.set(ax, plateY + 0.05, az);
    root.add(antGroup);

    // Magnetic / NMO black mount base + brass collar
    const magBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.12, 20), darkMetalMat);
    magBase.position.y = 0.06;
    magBase.castShadow = true;
    antGroup.add(magBase);

    const brassCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.08, 16), goldMat);
    brassCollar.position.y = 0.15;
    antGroup.add(brassCollar);

    // Tall brushed-steel 143.05 MHz vertical whip rod
    const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 1.65, 12), steelMat);
    whip.position.y = 0.98;
    whip.castShadow = true;
    antGroup.add(whip);

    // Tip bead + subtle cyan RF reception spark at antenna top
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), steelMat);
    tip.position.y = 1.81;
    antGroup.add(tip);

    // Curved Black Coaxial Cable routing cleanly from antenna base to KrakenSDR SMA port k!
    const targetPort = smaPortWorldPositions[k];
    const midX = ax * 0.58 + targetPort.x * 0.42;
    const midZ = az * 0.52 + targetPort.z * 0.48 - 0.12;
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ax, plateY + 0.1, az),
      new THREE.Vector3(ax * 0.85, plateY + 0.08, az * 0.85),
      new THREE.Vector3(midX, plateY + 0.09, midZ),
      new THREE.Vector3(targetPort.x, plateY + 0.14, targetPort.z - 0.16),
      targetPort,
    ]);
    coaxCurves.push(cableCurve);

    const cableMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cableCurve, 28, 0.022, 8, false),
      coaxMat
    );
    root.add(cableMesh);

    // Glowing RF signal packet traveling along coax cable into KrakenSDR!
    const pulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.048, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    root.add(pulse);
    coaxPulses.push(pulse);
  }

  // ---------------- ORBITING SATELLITE ECHO & 3D BEAMFORMER CONE ----------------
  const satGroup = new THREE.Group();
  root.add(satGroup);

  const satBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.14, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.7, roughness: 0.2 })
  );
  satGroup.add(satBody);

  const solarPanelMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    emissive: 0x2563eb,
    emissiveIntensity: 0.6,
    metalness: 0.5,
    roughness: 0.25,
  });
  [-0.26, 0.26].forEach((sx) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.14), solarPanelMat);
    panel.position.x = sx;
    satGroup.add(panel);
  });

  // Amber glowing target halo on satellite
  const satHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.7 })
  );
  satGroup.add(satHalo);

  // Subtle dashed orbital track ring overhead
  const orbitTrack = new THREE.Mesh(
    new THREE.TorusGeometry(2.55, 0.008, 8, 72),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.26 })
  );
  orbitTrack.rotation.x = Math.PI / 2 + 0.18;
  orbitTrack.position.y = 1.65;
  root.add(orbitTrack);

  // Translucent Emerald 3D Direction-Finding Beamformer Cone tracking the satellite live!
  const beamPivot = new THREE.Group();
  beamPivot.position.set(0, plateY + 0.65, 0);
  root.add(beamPivot);

  const beamConeMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beamCone = new THREE.Mesh(new THREE.ConeGeometry(0.46, 2.75, 28, 1, true), beamConeMat);
  // Shift cone so its apex sits cleanly at the array center (pivot origin) and opens outward along +Z
  beamCone.rotation.x = -Math.PI / 2;
  beamCone.position.z = 1.38;
  beamPivot.add(beamCone);

  let satSpeedMult = 1.0;
  let manualAzimuthDeg: number | null = null;
  let phaseCalibrated = true;
  let lastAoaEmit = 0;

  const toggleSweepSpeed = () => {
    manualAzimuthDeg = null;
    satSpeedMult = satSpeedMult > 0 ? 0 : 1.0;
    return satSpeedMult > 0;
  };
  const setManualAzimuth = (deg: number | null) => {
    manualAzimuthDeg = deg;
  };
  const setCalibrated = (cal: boolean) => {
    phaseCalibrated = cal;
  };

  const gravesAnchors: Record<string, THREE.Object3D> = {
    'kraken-sdr': makeAnchor(krakenGroup, 0, 0.24, 0.12),
    'vhf-array': makeAnchor(root, 1.48, plateY + 0.95, -0.35),
    'ground-plane': makeAnchor(root, 1.35, plateY + 0.04, 0.95),
    'coax-phase': makeAnchor(root, -0.82, plateY + 0.22, 0.22),
    'dsp-pipeline': makeAnchor(root, -1.35, plateY + 0.85, -0.55),
    'beam-target': makeAnchor(satGroup, 0, 0.22, 0),
  };

  return {
    root,
    anchors: gravesAnchors,
    toggleSweepSpeed,
    setManualAzimuth,
    setCalibrated,
    update: (elapsed: number, _dt: number, onAoaUpdate?: (deg: number) => void) => {
      // Orbit the GRAVES passive satellite target smoothly overhead (or follow visitor's slider!)
      const orbitAng =
        manualAzimuthDeg !== null
          ? (manualAzimuthDeg * Math.PI) / 180
          : elapsed * 0.48 * satSpeedMult + 0.4;
      const sx = Math.cos(orbitAng) * 2.55;
      const sz = Math.sin(orbitAng) * 2.55;
      const sy = 1.65 + Math.sin(orbitAng) * 0.46;
      satGroup.position.set(sx, sy, sz);
      satGroup.lookAt(0, plateY, 0);

      // Steer 3D beamforming cone: if calibration OFF, visibly apply the real -70.61 deg hardware phase error!
      const beamAng = phaseCalibrated ? orbitAng : orbitAng - (70.61 * Math.PI) / 180;
      const bx = Math.cos(beamAng) * 2.55;
      const bz = Math.sin(beamAng) * 2.55;
      beamPivot.lookAt(bx, sy, bz);
      beamConeMat.color.setHex(phaseCalibrated ? 0x10b981 : 0xef4444);
      beamConeMat.opacity = (phaseCalibrated ? 0.18 : 0.24) + Math.sin(elapsed * 5) * 0.05;

      // Animate 5 RF signal pulses racing down the 5 coax cables with realistic bearing phase offsets!
      coaxCurves.forEach((curve, idx) => {
        const phaseOffset = Math.cos(orbitAng - antennaAngles[idx]) * 0.14;
        const u = ((elapsed * 0.95 + phaseOffset) % 1 + 1) % 1;
        const pt = curve.getPoint(u);
        coaxPulses[idx].position.copy(pt);
      });

      // Emit live AOA bearing in degrees (~6 Hz) for telemetry badge
      if (elapsed - lastAoaEmit > 0.16) {
        lastAoaEmit = elapsed;
        const deg = Math.round((((Math.atan2(bx, -bz) * 180) / Math.PI) + 360) % 360);
        onAoaUpdate?.(deg);
      }
    },
    dispose: () => {
      gpTex.dispose();
      krakenTex.dispose();
    },
  };
}

function createVinciPlacardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, 256, 384);
  ctx.fillStyle = '#EAB308';
  ctx.fillRect(18, 22, 16, 16);
  ctx.fillStyle = '#111315';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('VINCI 2026', 42, 35);
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText('182', 18, 86);
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText("RAINDROP'S JOURNEY", 18, 114);
  ctx.fillText('ACROSS THE GLOBE', 18, 136);
  ctx.fillStyle = '#64748B';
  ctx.font = '11px monospace';
  ctx.fillText('L. Prévost-Bonnefille et al.', 18, 162);
  ctx.fillText('UTokyo · Univ. Bordeaux', 18, 178);

  // Clean editorial text block lines
  ctx.fillStyle = '#94A3B8';
  for (let i = 0; i < 9; i++) {
    ctx.fillRect(18, 206 + i * 15, i % 3 === 2 ? 150 : 212, 5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawMoistureGlobeScreen(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  globeAngle: number,
  mode: 'wind' | 'rain',
  elapsed: number
) {
  ctx.fillStyle = '#05080F';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.48;
  const cy = h * 0.5;
  const r = h * 0.37;

  // Outer atmospheric cyan-blue halo (matching moisture-vinci-hangzhou.webp)
  const halo = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r * 1.32);
  halo.addColorStop(0, mode === 'wind' ? 'rgba(56, 189, 248, 0.5)' : 'rgba(52, 211, 153, 0.45)');
  halo.addColorStop(1, 'rgba(5, 8, 15, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Luminous blue Earth sphere
  const sphere = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r);
  if (mode === 'wind') {
    sphere.addColorStop(0, '#7DD3FC');
    sphere.addColorStop(0.55, '#0284C7');
    sphere.addColorStop(1, '#1E3A8A');
  } else {
    sphere.addColorStop(0, '#6EE7B7');
    sphere.addColorStop(0.55, '#0EA5E9');
    sphere.addColorStop(1, '#1E3A8A');
  }
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = sphere;
  ctx.fill();

  // Rotating meridians & stylized continent arcs synchronized to visitor's trackball!
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
  ctx.lineWidth = 1.4;
  for (let m = 0; m < 6; m++) {
    const a = globeAngle + (m * Math.PI) / 3;
    const rx = Math.abs(Math.cos(a)) * r;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(2, rx), r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let lat = -0.6; lat <= 0.6; lat += 0.3) {
    const ry = Math.sqrt(1 - lat * lat) * r;
    ctx.beginPath();
    ctx.moveTo(cx - ry, cy + lat * r);
    ctx.lineTo(cx + ry, cy + lat * r);
    ctx.stroke();
  }

  // Animated IsoGSM moisture & wind plumes streaming across globe
  for (let s = 0; s < 14; s++) {
    const sy = cy - r * 0.72 + ((s * 29) % (r * 1.44));
    const sx = cx - r + (((elapsed * 55 + s * 41 + globeAngle * 60) % (r * 2.2) + r * 2.2) % (r * 2.2));
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + 22, sy - 9, sx + 44, sy + 2);
    ctx.strokeStyle = mode === 'wind' ? 'rgba(224, 242, 254, 0.85)' : 'rgba(167, 243, 208, 0.9)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }
  ctx.restore();

  // Crisp bright rim
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Telemetry UI sidebar on right (just like moisture-vinci-hangzhou.webp)
  ctx.fillStyle = '#93C5FD';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('IsoGSM · 60 FPS', 18, 28);
  ctx.fillStyle = mode === 'wind' ? '#38BDF8' : '#34D399';
  ctx.fillText(mode === 'wind' ? 'MODE: WIND VECTORS' : 'MODE: RAIN / MOISTURE', 18, 48);

  // Legend bars bottom-right
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(w - 94, h - 86 + i * 14, 48 - i * 4, 5);
    ctx.fillStyle = mode === 'wind' ? '#38BDF8' : '#34D399';
    ctx.fillRect(w - 108, h - 86 + i * 14, 8, 5);
  }
}

function buildMoistureScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const floorY = -1.1;

  // Dark polished museum gallery floor
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(3.25, 3.35, 0.08, 56),
    new THREE.MeshStandardMaterial({ color: 0x0b101b, roughness: 0.35, metalness: 0.2 })
  );
  floor.position.y = floorY - 0.04;
  floor.receiveShadow = true;
  root.add(floor);

  // Translucent Corrugated Exhibition Backdrop Wall + Aluminum Truss Frame (Tianmuli Gallery!)
  const trussMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.8,
    roughness: 0.3,
  });
  const wallGroup = new THREE.Group();
  wallGroup.position.set(0.35, 0.38, -1.25);
  root.add(wallGroup);

  const frostedWall = new THREE.Mesh(
    new THREE.BoxGeometry(3.75, 2.85, 0.05),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.36,
      roughness: 0.45,
      metalness: 0.2,
    })
  );
  wallGroup.add(frostedWall);

  // Metallic truss perimeter beams
  [-1.88, 1.88].forEach((x) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.95, 0.1), trussMat);
    post.position.x = x;
    wallGroup.add(post);
  });
  [-1.42, 1.42].forEach((y) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(3.84, 0.08, 0.1), trussMat);
    rail.position.y = y;
    wallGroup.add(rail);
  });

  // ---------------- LARGE WALL-MOUNTED GLOBE EXHIBITION DISPLAY ----------------
  const displayCanvas = document.createElement('canvas');
  displayCanvas.width = 512;
  displayCanvas.height = 300;
  const displayCtx = displayCanvas.getContext('2d')!;
  const displayTex = new THREE.CanvasTexture(displayCanvas);
  displayTex.colorSpace = THREE.SRGBColorSpace;
  drawMoistureGlobeScreen(displayCtx, 512, 300, 0, 'wind', 0);
  displayTex.needsUpdate = true;

  const tvFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.38, 1.44, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x0f1218, roughness: 0.3, metalness: 0.4 })
  );
  tvFrame.position.set(0.55, 0.46, -1.16);
  tvFrame.castShadow = true;
  root.add(tvFrame);

  const tvScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.26, 1.32),
    new THREE.MeshStandardMaterial({
      map: displayTex,
      emissiveMap: displayTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.85,
      roughness: 0.15,
    })
  );
  tvScreen.position.set(0.55, 0.46, -1.115);
  root.add(tvScreen);

  const screenGlowLight = new THREE.PointLight(0x38bdf8, 1.8, 4.2);
  screenGlowLight.position.set(0.55, 0.46, -0.55);
  root.add(screenGlowLight);

  // ---------------- WHITE GALLERY PEDESTAL + TANGIBLE PMMA HMI CONSOLE ----------------
  const pedX = -0.35;
  const pedZ = 0.55;
  const pedH = 1.12;
  const pedTopY = floorY + pedH;

  const pedestal = new THREE.Mesh(
    new THREE.BoxGeometry(1.08, pedH, 0.72),
    new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.65, metalness: 0.04 })
  );
  pedestal.position.set(pedX, floorY + pedH / 2, pedZ);
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  root.add(pedestal);

  // Frosted PMMA HMI Console on Left Side of Pedestal (exact match to moisture-hmi-console.webp!)
  const hmiGroup = new THREE.Group();
  hmiGroup.position.set(pedX - 0.16, pedTopY + 0.04, pedZ);
  root.add(hmiGroup);

  const pmmaMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    transparent: true,
    opacity: 0.72,
    roughness: 0.22,
    metalness: 0.15,
  });
  const hmiBox = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 0.34), pmmaMat);
  hmiBox.castShadow = true;
  hmiGroup.add(hmiBox);

  // Rotary Potentiometer Knob (Country)
  const knob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.06, 0.05, 20),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.4, roughness: 0.3 })
  );
  knob.position.set(-0.21, 0.065, -0.04);
  hmiGroup.add(knob);
  const knobCap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.015, 16), trussMat);
  knobCap.position.set(-0.21, 0.095, -0.04);
  hmiGroup.add(knobCap);

  // Iconic Bright BLUE Sanwa Arcade Button (wind on/off)
  const blueBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.064, 0.042, 20),
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    })
  );
  blueBtn.position.set(0.02, 0.058, -0.04);
  hmiGroup.add(blueBtn);

  // Iconic Bright YELLOW Sanwa Arcade Button (moisture/rain)
  const yellowBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.064, 0.042, 20),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xeab308,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    })
  );
  yellowBtn.position.set(0.18, 0.058, -0.04);
  hmiGroup.add(yellowBtn);

  // Horizontal ALPS Timeline Slider
  const sliderTrack = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.014, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x1e293b })
  );
  sliderTrack.position.set(-0.02, 0.045, 0.09);
  hmiGroup.add(sliderTrack);

  const sliderHandle = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.045, 0.045),
    trussMat
  );
  sliderHandle.position.set(-0.08, 0.06, 0.09);
  hmiGroup.add(sliderHandle);

  // Kensington Black Trackball with Glossy DARK-RED Sphere (Right Side of Pedestal!)
  const tbGroup = new THREE.Group();
  tbGroup.position.set(pedX + 0.3, pedTopY + 0.035, pedZ + 0.02);
  root.add(tbGroup);

  const tbBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.07, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.4, metalness: 0.2 })
  );
  tbGroup.add(tbBase);

  const redBall = new THREE.Mesh(
    new THREE.SphereGeometry(0.082, 24, 24),
    new THREE.MeshStandardMaterial({
      color: 0x9f1239,
      metalness: 0.45,
      roughness: 0.14,
      emissive: 0x4c0519,
      emissiveIntensity: 0.35,
    })
  );
  redBall.position.set(0, 0.06, -0.01);
  tbGroup.add(redBall);

  // VINCI 2026 #182 Exhibition Placard Stand right next to pedestal (like moisture-vinci-hangzhou.webp)
  const placardTex = createVinciPlacardTexture();
  const placardStand = new THREE.Group();
  placardStand.position.set(0.62, floorY, 0.35);
  placardStand.rotation.y = -0.25;
  root.add(placardStand);

  [-0.22, 0.22].forEach((lx) => {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 1.35, 10),
      new THREE.MeshStandardMaterial({ color: 0x111315, roughness: 0.5 })
    );
    leg.position.set(lx, 0.68, 0);
    placardStand.add(leg);
  });
  const placardBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 1.02, 0.025),
    new THREE.MeshStandardMaterial({ map: placardTex, roughness: 0.5 })
  );
  placardBoard.position.set(0, 1.02, 0.01);
  placardBoard.castShadow = true;
  placardStand.add(placardBoard);

  // USB-Serial Data Cable + Glowing Signal Pulses from Pedestal HMI to Wall Screen!
  const usbPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(pedX + 0.1, pedTopY - 0.05, pedZ - 0.35),
    new THREE.Vector3(pedX + 0.2, floorY + 0.12, -0.25),
    new THREE.Vector3(0.55, floorY + 0.14, -1.1),
    new THREE.Vector3(0.55, 0.05, -1.14),
  ]);
  const usbTube = new THREE.Mesh(
    new THREE.TubeGeometry(usbPath, 32, 0.022, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x111315, roughness: 0.6 })
  );
  root.add(usbTube);

  const serialPulses = [0, 0.33, 0.66].map((offset) => {
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    root.add(p);
    return { mesh: p, offset };
  });

  // ---------------- TWO STYLIZED ARCHITECTURAL GALLERY VISITORS ----------------
  const visitorMat1 = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45, metalness: 0.12 });
  const visitorAccent1 = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 });
  const visitorMat2 = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5, metalness: 0.1 });

  // Visitor 1: Active Operator Standing at the Pedestal Manipulating Trackball & Sanwa Buttons!
  const visitor1 = new THREE.Group();
  visitor1.position.set(pedX - 0.22, floorY, pedZ + 0.72);
  visitor1.rotation.y = 0.22;
  root.add(visitor1);

  // Stylized legs & coat torso
  const v1Lower = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.92, 20), visitorAccent1);
  v1Lower.position.y = 0.46;
  v1Lower.castShadow = true;
  visitor1.add(v1Lower);

  const v1Torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.66, 20), visitorMat1);
  v1Torso.position.y = 1.24;
  v1Torso.castShadow = true;
  visitor1.add(v1Torso);

  const v1Head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), visitorMat1);
  v1Head.position.set(0, 1.74, -0.02);
  v1Head.castShadow = true;
  visitor1.add(v1Head);

  // Right arm pivot reaching onto the Red Trackball (rolls it smoothly!)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.22, 1.42, -0.04);
  visitor1.add(rightArmPivot);

  const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.58, 8, 14), visitorMat1);
  rArm.rotation.x = 1.12;
  rArm.rotation.z = -0.25;
  rArm.position.set(0.14, -0.22, -0.32);
  rightArmPivot.add(rArm);

  // Left arm pivot reaching onto the PMMA HMI Console (presses Blue/Yellow Sanwa buttons!)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.22, 1.42, -0.04);
  visitor1.add(leftArmPivot);

  const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.56, 8, 14), visitorMat1);
  lArm.rotation.x = 1.08;
  lArm.rotation.z = 0.22;
  lArm.position.set(-0.04, -0.22, -0.32);
  leftArmPivot.add(lArm);

  // Visitor 2: Companion Observer Watching the Glowing Globe Screen Beside Visitor 1
  const visitor2 = new THREE.Group();
  visitor2.position.set(pedX - 0.96, floorY, pedZ + 0.42);
  visitor2.rotation.y = 0.68;
  root.add(visitor2);

  const v2Lower = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.96, 20), visitorAccent1);
  v2Lower.position.y = 0.48;
  v2Lower.castShadow = true;
  visitor2.add(v2Lower);

  const v2Torso = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.19, 0.68, 20), visitorMat2);
  v2Torso.position.y = 1.28;
  v2Torso.castShadow = true;
  visitor2.add(v2Torso);

  const v2Head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 20, 20), visitorMat2);
  v2Head.position.set(0, 1.79, 0);
  v2Head.castShadow = true;
  visitor2.add(v2Head);

  // ---------------- SYNCHRONIZED HMI + GLOBE + VISITORS ANIMATION ----------------
  let displayMode: 'wind' | 'rain' = 'wind';
  let lastAutoSwitch = 0;
  let lastScreenDraw = 0;
  let globeAngle = 0;
  let manualGlobeDeg: number | null = null;
  let btnPressTimer = 0;

  const toggleDisplayMode = () => {
    displayMode = displayMode === 'wind' ? 'rain' : 'wind';
    btnPressTimer = 0.6;
    return displayMode;
  };
  const setManualGlobeDeg = (deg: number | null) => {
    manualGlobeDeg = deg;
  };

  const moistureAnchors: Record<string, THREE.Object3D> = {
    'hmi-enclosure': makeAnchor(hmiGroup, -0.22, 0.08, 0.08),
    'sanwa-controls': makeAnchor(hmiGroup, 0.1, 0.12, -0.04),
    'mcu-slider': makeAnchor(hmiGroup, -0.02, 0.08, 0.16),
    'trackball': makeAnchor(root, pedX + 0.28, pedTopY + 0.18, pedZ + 0.02),
    'webserial-bus': makeAnchor(root, 0.25, floorY + 0.52, -0.35),
    'isogsm-globe': makeAnchor(wallGroup, 0.15, 0.16, 0.18),
  };

  return {
    root,
    anchors: moistureAnchors,
    toggleDisplayMode,
    setManualGlobeDeg,
    update: (elapsed: number, dt: number, onModeChange?: (mode: 'wind' | 'rain') => void) => {
      // Auto-toggle Wind / Rain mode periodically unless visitor manually drives the HMI
      if (manualGlobeDeg === null && elapsed - lastAutoSwitch > 5.0) {
        lastAutoSwitch = elapsed;
        displayMode = displayMode === 'wind' ? 'rain' : 'wind';
        btnPressTimer = 0.65;
        onModeChange?.(displayMode);
      }

      // Visitor 1 or virtual trackball slider rolls the Kensington red trackball -> Globe rotates in exact sync!
      if (manualGlobeDeg !== null) {
        const targetAng = (manualGlobeDeg * Math.PI) / 180;
        globeAngle += (targetAng - globeAngle) * Math.min(1, dt * 8);
      } else {
        const rollVel = 0.75 + Math.sin(elapsed * 1.4) * 0.45;
        globeAngle += dt * rollVel;
      }
      redBall.rotation.y = globeAngle * 2.2;
      redBall.rotation.x = Math.sin(elapsed * 1.4) * 0.35;

      // Right arm subtle natural trackball-rolling gesture
      rightArmPivot.rotation.y = Math.sin(elapsed * 2.2) * 0.12;
      rightArmPivot.rotation.x = Math.cos(elapsed * 1.4) * 0.06;

      // Left arm presses Blue or Yellow Sanwa button when mode toggles!
      if (btnPressTimer > 0) {
        btnPressTimer = Math.max(0, btnPressTimer - dt);
        const p = Math.sin((btnPressTimer / 0.65) * Math.PI);
        leftArmPivot.rotation.x = p * 0.18;
        leftArmPivot.rotation.y = displayMode === 'wind' ? 0.08 : -0.14;
        if (displayMode === 'wind') {
          blueBtn.position.y = 0.058 - p * 0.022;
          yellowBtn.position.y = 0.058;
        } else {
          yellowBtn.position.y = 0.058 - p * 0.022;
          blueBtn.position.y = 0.058;
        }
      } else {
        leftArmPivot.rotation.x = Math.sin(elapsed * 0.9) * 0.03;
        blueBtn.position.y = 0.058;
        yellowBtn.position.y = 0.058;
      }

      // Timeline slider gently glides & Visitors subtly look toward the big screen
      sliderHandle.position.x = -0.12 + ((elapsed * 0.05) % 0.24);
      v1Head.rotation.y = -0.18 + Math.sin(elapsed * 0.8) * 0.08;
      v2Head.rotation.y = -0.12 + Math.cos(elapsed * 0.7) * 0.1;

      // Glowing USB-Serial telemetry packets streaming from HMI pedestal to wall display
      serialPulses.forEach((sp) => {
        const u = (elapsed * 0.75 + sp.offset) % 1;
        sp.mesh.position.copy(usbPath.getPoint(u));
        (sp.mesh.material as THREE.MeshBasicMaterial).color.setHex(
          displayMode === 'wind' ? 0x38bdf8 : 0x34d399
        );
      });

      // Redraw live glowing globe exhibition screen at ~20 FPS
      if (elapsed - lastScreenDraw > 0.05) {
        lastScreenDraw = elapsed;
        drawMoistureGlobeScreen(displayCtx, 512, 300, globeAngle, displayMode, elapsed);
        displayTex.needsUpdate = true;
      }
      screenGlowLight.color.setHex(displayMode === 'wind' ? 0x38bdf8 : 0x34d399);
    },
    dispose: () => {
      displayTex.dispose();
      placardTex.dispose();
    },
  };
}

// ============================================================================
// 08. 5-DOF TENDON-DRIVEN ROBOTIC HAND + TELEOPERATION FLEX GLOVE (DU ROBOTIQUE × DU TSS)
// ============================================================================

type HandGestureMode = 'demo' | 'open' | 'fist' | 'peace';

function buildHandScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const floorY = -1.04;

  // Materials faithful to the real lab video (matte-black base, metallic bronze-olive 3D-printed skeleton, white flex glove)
  const benchMat = new THREE.MeshStandardMaterial({
    color: 0x0b101b,
    roughness: 0.42,
    metalness: 0.25,
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: 0x141821,
    roughness: 0.44,
    metalness: 0.42,
  });
  const bronzePrintMat = new THREE.MeshStandardMaterial({
    color: 0xa48952,
    roughness: 0.36,
    metalness: 0.56,
  });
  const darkBronzeMat = new THREE.MeshStandardMaterial({
    color: 0x6f5b34,
    roughness: 0.45,
    metalness: 0.48,
  });
  const steelPinMat = new THREE.MeshStandardMaterial({
    color: 0xd8dee9,
    roughness: 0.22,
    metalness: 0.88,
  });
  const hornMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.35,
    metalness: 0.12,
  });
  const tendonMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.3,
    metalness: 0.7,
  });
  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0x14532d,
    roughness: 0.42,
    metalness: 0.2,
  });
  const gloveWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.78,
    metalness: 0.04,
  });
  const flexStripMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.35,
    metalness: 0.45,
  });
  const yellowBoardMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.38,
    metalness: 0.15,
  });
  const redWireMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    roughness: 0.45,
    metalness: 0.1,
  });

  // Circular workbench base plate
  const benchDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.85, 0.08, 56), benchMat);
  benchDisc.position.y = floorY - 0.04;
  benchDisc.receiveShadow = true;
  root.add(benchDisc);

  // ---------------- ROBOTIC HAND ASSEMBLY (LEFT-CENTER) ----------------
  const handAssembly = new THREE.Group();
  handAssembly.position.set(-0.62, floorY, -0.08);
  handAssembly.rotation.y = 0.26;
  root.add(handAssembly);

  // Matte-black acrylic stand base + vertical wrist tower
  const acrylicBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 1.0, 0.12, 40),
    matteBlackMat
  );
  acrylicBase.position.y = 0.06;
  acrylicBase.castShadow = true;
  acrylicBase.receiveShadow = true;
  handAssembly.add(acrylicBase);

  // 4 silver stand bolts around base perimeter
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 12), steelPinMat);
    bolt.position.set(Math.cos(a) * 0.78, 0.13, Math.sin(a) * 0.78);
    handAssembly.add(bolt);
  }

  // Wrist servo housing column
  const wristCore = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.78, 0.48), matteBlackMat);
  wristCore.position.set(0, 0.51, 0);
  wristCore.castShadow = true;
  handAssembly.add(wristCore);

  // Side support ribs
  [-0.54, 0.54].forEach((sx) => {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.86, 0.56), darkBronzeMat);
    cheek.position.set(sx, 0.54, 0);
    cheek.castShadow = true;
    handAssembly.add(cheek);
  });

  // 5 Exposed Micro-Servos with Animated Horns & Tendons
  const servoHorns: THREE.Object3D[] = [];
  const tendonMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const sx = -0.38 + i * 0.19;
    const servoBody = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.34, 0.22), matteBlackMat);
    servoBody.position.set(sx, 0.48, 0.25);
    servoBody.castShadow = true;
    handAssembly.add(servoBody);

    const servoCap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.24), darkBronzeMat);
    servoCap.position.set(sx, 0.65, 0.25);
    handAssembly.add(servoCap);

    const hornPivot = new THREE.Group();
    hornPivot.position.set(sx, 0.56, 0.37);
    const hornArm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, 0.025), hornMat);
    hornArm.position.y = 0.07;
    const hornHub = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 14), steelPinMat);
    hornHub.rotation.x = Math.PI / 2;
    hornPivot.add(hornArm, hornHub);
    handAssembly.add(hornPivot);
    servoHorns.push(hornPivot);

    // Visible taut tendon line running upward into the palm
    const tendon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.68, 8),
      tendonMat
    );
    tendon.position.set(sx, 0.92, 0.32);
    handAssembly.add(tendon);
    tendonMeshes.push(tendon);
  }

  // Embedded MCU Receiver & Mapping Controller PCB at base front
  const mcuGroup = new THREE.Group();
  mcuGroup.position.set(0.56, 0.24, 0.48);
  mcuGroup.rotation.y = -0.35;
  mcuGroup.rotation.x = -0.32;
  handAssembly.add(mcuGroup);

  const mcuPcb = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.36), pcbMat);
  mcuPcb.castShadow = true;
  mcuGroup.add(mcuPcb);

  const mcuChip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.16), matteBlackMat);
  mcuChip.position.set(-0.04, 0.04, 0);
  mcuGroup.add(mcuChip);

  const mcuLedMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const mcuLed = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), mcuLedMat);
  mcuLed.position.set(0.16, 0.05, 0.08);
  mcuGroup.add(mcuLed);

  const mcuGlow = new THREE.PointLight(0x38bdf8, 1.4, 2.0);
  mcuGlow.position.set(0.16, 0.14, 0.08);
  mcuGroup.add(mcuGlow);

  // Bronze 3D-Printed Palm Chassis
  const palmGroup = new THREE.Group();
  palmGroup.position.set(0, 1.24, 0);
  handAssembly.add(palmGroup);

  const palmMain = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.72, 0.28), bronzePrintMat);
  palmMain.castShadow = true;
  palmGroup.add(palmMain);

  // Sculpted dorsal palm plate + knuckle bar
  const knuckleBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, 1.16, 18),
    darkBronzeMat
  );
  knuckleBar.rotation.z = Math.PI / 2;
  knuckleBar.position.set(0, 0.35, 0);
  palmGroup.add(knuckleBar);

  // Build 5 Articulated 3-Phalanx Fingers (0=Thumb, 1=Index, 2=Middle, 3=Ring, 4=Pinky)
  interface ArticulatedFinger {
    p1: THREE.Group;
    p2: THREE.Group;
    p3: THREE.Group;
    isThumb: boolean;
  }

  const buildRobotFinger = (
    x: number,
    y: number,
    z: number,
    lengths: [number, number, number],
    width: number,
    zTilt: number,
    isThumb = false
  ): ArticulatedFinger => {
    const baseMount = new THREE.Group();
    baseMount.position.set(x, y, z);
    baseMount.rotation.z = zTilt;
    if (isThumb) {
      baseMount.rotation.y = -0.58;
    }
    palmGroup.add(baseMount);

    const makeSegment = (len: number, w: number, parent: THREE.Group): THREE.Group => {
      const joint = new THREE.Group();
      parent.add(joint);

      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(w * 0.32, w * 0.32, w * 1.26, 12),
        steelPinMat
      );
      pin.rotation.z = Math.PI / 2;
      joint.add(pin);

      const phalanx = new THREE.Mesh(
        new THREE.BoxGeometry(w, len, w * 0.88),
        bronzePrintMat
      );
      phalanx.position.y = len * 0.5;
      phalanx.castShadow = true;
      joint.add(phalanx);

      const darkRib = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.52, len * 0.78, w * 0.96),
        darkBronzeMat
      );
      darkRib.position.y = len * 0.5;
      joint.add(darkRib);

      const tipSocket = new THREE.Group();
      tipSocket.position.y = len;
      joint.add(tipSocket);
      return joint;
    };

    const p1 = makeSegment(lengths[0], width, baseMount);
    const p2Parent = new THREE.Group();
    p2Parent.position.y = lengths[0];
    p1.add(p2Parent);
    const p2 = makeSegment(lengths[1], width * 0.88, p2Parent);
    const p3Parent = new THREE.Group();
    p3Parent.position.y = lengths[1];
    p2.add(p3Parent);
    const p3 = makeSegment(lengths[2], width * 0.76, p3Parent);

    return { p1, p2, p3, isThumb };
  };

  const robotFingers: ArticulatedFinger[] = [
    buildRobotFinger(0.62, -0.06, 0.1, [0.36, 0.30, 0.24], 0.17, -0.62, true),
    buildRobotFinger(0.39, 0.37, 0, [0.42, 0.32, 0.24], 0.155, -0.07),
    buildRobotFinger(0.13, 0.40, 0, [0.46, 0.35, 0.26], 0.16, 0.0),
    buildRobotFinger(-0.14, 0.37, 0, [0.42, 0.32, 0.24], 0.15, 0.06),
    buildRobotFinger(-0.40, 0.31, 0, [0.34, 0.26, 0.21], 0.135, 0.14),
  ];

  // ---------------- TELEOPERATION MASTER GLOVE (RIGHT FOREGROUND) ----------------
  const gloveGroup = new THREE.Group();
  gloveGroup.position.set(1.06, floorY + 0.16, 0.44);
  gloveGroup.rotation.y = -0.38;
  root.add(gloveGroup);

  // White glove palm resting slightly tilted like a hand over the bench
  const glovePalm = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.16, 0.84), gloveWhiteMat);
  glovePalm.castShadow = true;
  gloveGroup.add(glovePalm);

  const gloveCuff = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.15, 0.42), gloveWhiteMat);
  gloveCuff.position.set(0, -0.01, 0.58);
  gloveGroup.add(gloveCuff);

  // Yellow voltage-divider mini-board mounted on glove wrist (matching real video!)
  const gloveBoard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.22), yellowBoardMat);
  gloveBoard.position.set(0.06, 0.1, 0.56);
  gloveGroup.add(gloveBoard);

  // 5 Articulated White Glove Fingers with Black Resistive Flex Sensor Strips
  const gloveFingers: ArticulatedFinger[] = [];
  const buildGloveFinger = (
    x: number,
    z: number,
    lengths: [number, number, number],
    width: number,
    yRot: number,
    isThumb = false
  ): ArticulatedFinger => {
    const mount = new THREE.Group();
    mount.position.set(x, 0, z);
    mount.rotation.y = yRot;
    gloveGroup.add(mount);

    const makeGloveSeg = (len: number, w: number, parent: THREE.Group) => {
      const joint = new THREE.Group();
      parent.add(joint);

      const seg = new THREE.Mesh(new THREE.BoxGeometry(w, w * 0.78, len), gloveWhiteMat);
      seg.position.z = -len * 0.5;
      seg.castShadow = true;
      joint.add(seg);

      // Black resistive flex-sensor strip on top of each finger
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.46, 0.018, len * 0.88),
        flexStripMat
      );
      strip.position.set(0, w * 0.42, -len * 0.5);
      joint.add(strip);

      return joint;
    };

    const p1 = makeGloveSeg(lengths[0], width, mount);
    const p2Host = new THREE.Group();
    p2Host.position.z = -lengths[0];
    p1.add(p2Host);
    const p2 = makeGloveSeg(lengths[1], width * 0.88, p2Host);
    const p3Host = new THREE.Group();
    p3Host.position.z = -lengths[1];
    p2.add(p3Host);
    const p3 = makeGloveSeg(lengths[2], width * 0.76, p3Host);

    // Subtle red lead wire running back from sensor base to yellow wrist board
    const wire = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.72), redWireMat);
    wire.position.set(x * 0.65, 0.1, 0.16);
    wire.rotation.y = -x * 0.35;
    gloveGroup.add(wire);

    return { p1, p2, p3, isThumb };
  };

  gloveFingers.push(
    buildGloveFinger(-0.46, -0.06, [0.28, 0.22, 0.18], 0.14, 0.62, true),
    buildGloveFinger(-0.30, -0.43, [0.32, 0.25, 0.19], 0.13, 0.06),
    buildGloveFinger(-0.09, -0.46, [0.36, 0.27, 0.20], 0.135, 0.0),
    buildGloveFinger(0.12, -0.43, [0.32, 0.24, 0.19], 0.128, -0.05),
    buildGloveFinger(0.32, -0.37, [0.25, 0.20, 0.16], 0.115, -0.12)
  );

  // ---------------- LIVE MASTER -> SLAVE TELEMETRY DATA ARC ----------------
  const linkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.95, floorY + 0.28, 0.92),
    new THREE.Vector3(0.42, floorY + 0.68, 0.85),
    new THREE.Vector3(-0.08, floorY + 0.32, 0.42),
  ]);
  const linkTube = new THREE.Mesh(
    new THREE.TubeGeometry(linkCurve, 32, 0.012, 8, false),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42 })
  );
  root.add(linkTube);

  const packetMeshes = Array.from({ length: 4 }, () => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    root.add(m);
    return m;
  });

  // Anchors for single-beacon component inspection
  const anchors: Record<string, THREE.Object3D> = {
    phalanges: makeAnchor(palmGroup, 0.13, 0.96, 0.06),
    servos: makeAnchor(handAssembly, 0, 0.56, 0.38),
    mcu: makeAnchor(mcuGroup, 0, 0.08, 0),
    glove: makeAnchor(gloveGroup, -0.08, 0.18, -0.35),
    tendons: makeAnchor(handAssembly, 0, 0.95, 0.34),
  };

  let gestureMode: HandGestureMode = 'demo';
  const gloveCurls = [0, 0, 0, 0, 0];
  const robotCurls = [0, 0, 0, 0, 0];

  const getTargetCurls = (mode: HandGestureMode, t: number): [number, number, number, number, number] => {
    if (mode === 'open') return [0.04, 0.04, 0.04, 0.04, 0.04];
    if (mode === 'fist') return [0.85, 0.96, 0.98, 0.98, 0.96];
    if (mode === 'peace') return [0.82, 0.06, 0.06, 0.96, 0.96];

    // Live Demo Cycle: Open -> Fist -> Peace -> Individual Finger Wave
    const phase = t % 12;
    if (phase < 3.0) {
      const k = 0.5 - 0.5 * Math.cos((phase / 3.0) * Math.PI * 2);
      return [k * 0.82, k * 0.95, k * 0.98, k * 0.98, k * 0.95];
    }
    if (phase < 6.0) {
      const k = Math.min(1, Math.sin(((phase - 3.0) / 3.0) * Math.PI) * 1.35);
      return [k * 0.82, 0.06, 0.06, k * 0.96, k * 0.96];
    }
    if (phase < 9.5) {
      const w = phase - 6.0;
      return [
        Math.max(0.05, Math.sin(w * 2.2) * 0.8),
        Math.max(0.05, Math.sin(w * 2.2 - 0.55) * 0.92),
        Math.max(0.05, Math.sin(w * 2.2 - 1.1) * 0.95),
        Math.max(0.05, Math.sin(w * 2.2 - 1.65) * 0.95),
        Math.max(0.05, Math.sin(w * 2.2 - 2.2) * 0.92),
      ];
    }
    return [0.06, 0.06, 0.06, 0.06, 0.06];
  };

  return {
    anchors,
    setGestureMode: (m: HandGestureMode) => {
      gestureMode = m;
    },
    update: (elapsed: number, dt: number) => {
      const targetGlove = getTargetCurls(gestureMode, elapsed);
      // Master glove responds first; slave robotic hand follows with realistic ~80 ms servo mapping lag
      const targetRobot = getTargetCurls(gestureMode, Math.max(0, elapsed - 0.09));
      const kGlove = 1 - Math.exp(-dt * 9.5);
      const kRobot = 1 - Math.exp(-dt * 7.5);

      for (let i = 0; i < 5; i++) {
        gloveCurls[i] += (targetGlove[i] - gloveCurls[i]) * kGlove;
        robotCurls[i] += (targetRobot[i] - robotCurls[i]) * kRobot;

        // Animate bronze 3D-printed robotic hand phalanges (curling forward +Z toward palm)
        const rc = robotCurls[i];
        const rf = robotFingers[i];
        rf.p1.rotation.x = rc * (rf.isThumb ? 0.72 : 0.92);
        rf.p2.rotation.x = rc * (rf.isThumb ? 0.85 : 1.05);
        rf.p3.rotation.x = rc * 0.76;

        // Animate servo horn rotation & subtle tendon pull
        servoHorns[i].rotation.z = -0.55 + rc * 1.15;
        tendonMeshes[i].position.y = 0.92 - rc * 0.06;

        // Animate white flex-sensor master glove fingers (curling downward -X)
        const gc = gloveCurls[i];
        const gf = gloveFingers[i];
        gf.p1.rotation.x = -gc * (gf.isThumb ? 0.65 : 0.85);
        gf.p2.rotation.x = -gc * 0.95;
        gf.p3.rotation.x = -gc * 0.7;
      }

      // Stream glowing cyan packets from Master Glove -> Slave Robotic Hand MCU
      packetMeshes.forEach((pkt, idx) => {
        const u = (elapsed * 0.65 + idx / packetMeshes.length) % 1;
        linkCurve.getPointAt(u, pkt.position);
      });

      mcuGlow.intensity = 1.1 + Math.sin(elapsed * 5.0) * 0.45;
    },
    dispose: () => {},
  };
}

// ============================================================================
// 09. H&L WEB DESIGN — BESPOKE WORDPRESS & WEBFLOW STUDIO (ZERO-AI ERA, 2024–2025)
// ============================================================================

type HlWebViewMode = 'design' | 'wireframe' | 'live';

function drawHlWebScreen(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mode: HlWebViewMode,
  elapsed: number
) {
  ctx.fillStyle = mode === 'wireframe' ? '#0B1220' : '#0F172A';
  ctx.fillRect(0, 0, w, h);

  // Browser chrome top bar
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(0, 0, w, 34);
  ['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(20 + i * 16, 17, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // URL pill
  ctx.fillStyle = '#0B101B';
  ctx.fillRect(82, 8, 260, 18);
  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 10px monospace';
  ctx.fillText(
    mode === 'live'
      ? 'https://client-smb.fr  ·  SSL LIVE'
      : mode === 'wireframe'
        ? 'webflow.designer  ·  12-COL GRID'
        : 'H&L WEB DESIGN  ·  WP / WEBFLOW',
    92,
    20
  );

  // Subtle top-right mode badge
  ctx.fillStyle = mode === 'live' ? '#047857' : '#1D4ED8';
  ctx.fillRect(w - 118, 7, 104, 20);
  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 9.5px monospace';
  ctx.fillText(
    mode === 'live' ? 'PRODUCTION OK' : mode === 'wireframe' ? 'BLUEPRINT' : 'HAND-CRAFTED',
    w - 108,
    20
  );

  if (mode === 'wireframe') {
    // 12-column blueprint grid overlay
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 1;
    const colW = (w - 48) / 12;
    for (let c = 0; c <= 12; c++) {
      const x = 24 + c * colW;
      ctx.beginPath();
      ctx.moveTo(x, 42);
      ctx.lineTo(x, h - 18);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(28, 56, 220, 118);
    ctx.strokeRect(264, 56, 220, 118);
    ctx.strokeRect(28, 190, 142, 86);
    ctx.strokeRect(184, 190, 142, 86);
    ctx.strokeRect(340, 190, 144, 86);

    ctx.fillStyle = '#7DD3FC';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('HERO_CONTAINER (flex)', 40, 78);
    ctx.fillText('MEDIA_FRAME (16:10)', 276, 78);
    ctx.fillText('CMS_CARD_01', 40, 214);
    ctx.fillText('CMS_CARD_02', 196, 214);
    ctx.fillText('CMS_CARD_03', 352, 214);
    return;
  }

  // Hero block (left)
  ctx.fillStyle = '#FAF9F6';
  ctx.font = 'bold 21px sans-serif';
  ctx.fillText('H&L Web Design', 28, 84);

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 9.5px monospace';
  ctx.fillText('WORDPRESS · WEBFLOW · ZERO AI', 28, 105);

  ctx.fillStyle = '#94A3B8';
  ctx.fillRect(28, 120, 196, 7);
  ctx.fillRect(28, 134, 168, 7);

  // CTA button
  ctx.fillStyle = mode === 'live' ? '#10B981' : '#2563EB';
  ctx.fillRect(28, 154, 108, 26);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 10px monospace';
  ctx.fillText(mode === 'live' ? 'CLIENT LIVE ✓' : 'DISCOVER →', 42, 171);

  // Right hero visual card
  const grad = ctx.createLinearGradient(258, 56, 484, 184);
  grad.addColorStop(0, '#1E3A8A');
  grad.addColorStop(1, '#0EA5E9');
  ctx.fillStyle = grad;
  ctx.fillRect(258, 56, 226, 126);

  // Animated responsive scanline inside visual card
  const scanX = 266 + ((elapsed * 44) % 190);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(scanX, 62, 18, 114);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('CUSTOM SMB SITE', 274, 86);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '10px monospace';
  ctx.fillText('SEO · SSL · RESPONSIVE', 274, 104);

  // 3 Lower feature / client KPI cards
  const cards =
    mode === 'live'
      ? [
          ['HTTPS / SSL', 'ACTIVE'],
          ['PAGE SPEED', '98 / 100'],
          ['CLIENTS', 'PAYING SMBs'],
        ]
      : [
          ['01 · DESIGN', 'BESPOKE UI'],
          ['02 · CMS', 'WP / WEBFLOW'],
          ['03 · LAUNCH', 'TURNKEY'],
        ];

  cards.forEach(([label, val], idx) => {
    const cx = 28 + idx * 156;
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(cx, 200, 144, 78);
    ctx.strokeStyle = mode === 'live' ? 'rgba(16,185,129,0.5)' : 'rgba(56,189,248,0.35)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx, 200, 144, 78);

    ctx.fillStyle = mode === 'live' ? '#34D399' : '#7DD3FC';
    ctx.font = 'bold 9.5px monospace';
    ctx.fillText(label, cx + 12, 224);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(val, cx + 12, 250);
  });
}

function buildHlWebScene(scene: THREE.Object3D) {
  const root = new THREE.Group();
  scene.add(root);

  const floorY = -1.04;

  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0b101b,
    roughness: 0.36,
    metalness: 0.35,
  });
  const aluMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.24,
    metalness: 0.85,
  });
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.32,
    metalness: 0.5,
  });
  const glassCardMat = new THREE.MeshStandardMaterial({
    color: 0x172554,
    roughness: 0.25,
    metalness: 0.3,
    transparent: true,
    opacity: 0.9,
  });

  // Base circular studio plinth
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.65, 0.08, 56), plinthMat);
  plinth.position.y = floorY - 0.04;
  plinth.receiveShadow = true;
  root.add(plinth);

  // ---------------- MAIN ULTRAWIDE STUDIO MONITOR ----------------
  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(0, floorY, -0.25);
  root.add(monitorGroup);

  // Aluminum foot & neck
  const foot = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.62), aluMat);
  foot.position.set(0, 0.03, 0.05);
  foot.castShadow = true;
  monitorGroup.add(foot);

  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.1), aluMat);
  neck.position.set(0, 0.38, -0.08);
  neck.rotation.x = 0.14;
  monitorGroup.add(neck);

  // Monitor body
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.74, 1.66, 0.09), bezelMat);
  frame.position.set(0, 1.32, 0);
  frame.castShadow = true;
  monitorGroup.add(frame);

  // Brushed aluminum back shell
  const backShell = new THREE.Mesh(new THREE.BoxGeometry(2.76, 1.68, 0.03), aluMat);
  backShell.position.set(0, 1.32, -0.05);
  monitorGroup.add(backShell);

  // Live procedural desktop website display
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 512;
  screenCanvas.height = 300;
  const screenCtx = screenCanvas.getContext('2d')!;
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  drawHlWebScreen(screenCtx, 512, 300, 'design', 0);
  screenTex.needsUpdate = true;

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.56, 1.48),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screenMesh.position.set(0, 1.32, 0.052);
  monitorGroup.add(screenMesh);

  // ---------------- FLOATING RESPONSIVE SMARTPHONE (LEFT FOREGROUND) ----------------
  const mobileGroup = new THREE.Group();
  mobileGroup.position.set(-1.66, floorY + 0.88, 0.65);
  mobileGroup.rotation.y = 0.44;
  mobileGroup.rotation.z = 0.04;
  root.add(mobileGroup);

  const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.2, 0.07), bezelMat);
  phoneBody.castShadow = true;
  mobileGroup.add(phoneBody);

  const phoneRim = new THREE.Mesh(new THREE.BoxGeometry(0.64, 1.22, 0.04), aluMat);
  phoneRim.position.z = -0.02;
  mobileGroup.add(phoneRim);

  const phoneScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 1.08),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  phoneScreen.position.z = 0.04;
  mobileGroup.add(phoneScreen);

  // ---------------- FLOATING WEBFLOW / WORDPRESS CMS BLOCKS (RIGHT FOREGROUND) ----------------
  const cmsGroup = new THREE.Group();
  cmsGroup.position.set(1.62, floorY + 0.96, 0.58);
  cmsGroup.rotation.y = -0.42;
  root.add(cmsGroup);

  const cmsCard = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.68, 0.05), glassCardMat);
  cmsCard.castShadow = true;
  cmsGroup.add(cmsCard);

  const cmsEdge = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.98, 0.70, 0.06)),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
  );
  cmsGroup.add(cmsEdge);

  // Layered UI blocks inside CMS card
  const barColors = [0x38bdf8, 0x60a5fa, 0x34d399];
  barColors.forEach((col, i) => {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.74 - i * 0.12, 0.11, 0.03),
      new THREE.MeshBasicMaterial({ color: col })
    );
    bar.position.set(-0.06 + i * 0.06, 0.17 - i * 0.17, 0.04);
    cmsGroup.add(bar);
  });

  // Delivery / Client Launch Badge Cube (front-right plinth)
  const launchNode = new THREE.Group();
  launchNode.position.set(1.22, floorY + 0.24, 1.18);
  root.add(launchNode);

  const launchPad = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.08, 32), bezelMat);
  launchNode.add(launchPad);
  const launchRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.022, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0x10b981 })
  );
  launchRing.rotation.x = Math.PI / 2;
  launchRing.position.y = 0.05;
  launchNode.add(launchRing);
  const launchLight = new THREE.PointLight(0x38bdf8, 1.3, 2.6);
  launchLight.position.set(0, 0.28, 0);
  launchNode.add(launchLight);

  const anchors: Record<string, THREE.Object3D> = {
    monitor: makeAnchor(monitorGroup, 0, 1.36, 0.1),
    mobile: makeAnchor(mobileGroup, 0, 0.1, 0.08),
    cms: makeAnchor(cmsGroup, 0, 0.05, 0.08),
    delivery: makeAnchor(launchNode, 0, 0.22, 0),
  };

  let viewMode: HlWebViewMode = 'design';
  let lastDraw = -1;

  return {
    anchors,
    setViewMode: (m: HlWebViewMode) => {
      viewMode = m;
      lastDraw = -1;
    },
    update: (elapsed: number) => {
      mobileGroup.position.y = floorY + 0.88 + Math.sin(elapsed * 1.9) * 0.06;
      cmsGroup.position.y = floorY + 0.96 + Math.cos(elapsed * 1.7) * 0.06;
      launchRing.rotation.z = elapsed * 1.2;
      launchLight.color.setHex(viewMode === 'live' ? 0x10b981 : 0x38bdf8);

      if (elapsed - lastDraw > 0.06) {
        lastDraw = elapsed;
        drawHlWebScreen(screenCtx, 512, 300, viewMode, elapsed);
        screenTex.needsUpdate = true;
      }
    },
    dispose: () => {
      screenTex.dispose();
    },
  };
}

export interface HardwareUnitHandle {
  update: (elapsed: number, dt: number) => void;
  dispose: () => void;
}

/**
 * Mounts one of the 8 procedural hardware digital twins into an arbitrary
 * THREE.Object3D parent group so it can be staged inside unified multi-model
 * scenes such as the circular 3D Showroom Carousel.
 */
export function buildHardwareUnit(
  model: Model3dId,
  parent: THREE.Object3D
): HardwareUnitHandle {
  if (model === 'hb9cv') {
    const built = buildHb9cvScene(parent);
    return {
      update: (elapsed) => built.update(elapsed, false),
      dispose: built.dispose,
    };
  }
  if (model === 'sumo') {
    const built = buildSumoScene(parent, false);
    return {
      update: (elapsed, dt) => built.update(elapsed, dt),
      dispose: built.dispose,
    };
  }
  if (model === 'jrc') {
    const built = buildJrcScene(parent);
    return {
      update: (elapsed, dt) => built.update(elapsed, dt),
      dispose: built.dispose,
    };
  }
  if (model === 'prospectia') {
    const built = buildProspectiaScene(parent);
    return {
      update: (elapsed, dt) => built.update(elapsed, dt),
      dispose: built.dispose,
    };
  }
  if (model === 'graves') {
    const built = buildGravesScene(parent);
    return {
      update: (elapsed, dt) => built.update(elapsed, dt),
      dispose: built.dispose,
    };
  }
  if (model === 'moisture') {
    const built = buildMoistureScene(parent);
    return {
      update: (elapsed, dt) => built.update(elapsed, dt),
      dispose: built.dispose,
    };
  }
  if (model === 'hand') {
    const built = buildHandScene(parent);
    return {
      update: (elapsed, dt) => built.update(elapsed, dt),
      dispose: built.dispose,
    };
  }
  if (model === 'hlweb') {
    const built = buildHlWebScene(parent);
    return {
      update: (elapsed) => built.update(elapsed),
      dispose: built.dispose,
    };
  }
  const built = buildSafeScene(parent);
  return {
    update: (elapsed, dt) => built.update(elapsed, dt),
    dispose: built.dispose,
  };
}

function createStudioFloorGlowTex(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const grad = ctx.createRadialGradient(cx, cx, size * 0.05, cx, cx, size * 0.5);
  grad.addColorStop(0.0, 'rgba(56, 189, 248, 0.24)');
  grad.addColorStop(0.45, 'rgba(37, 99, 235, 0.16)');
  grad.addColorStop(0.7, 'rgba(56, 189, 248, 0.22)');
  grad.addColorStop(0.8, 'rgba(29, 78, 216, 0.06)');
  grad.addColorStop(1.0, 'rgba(7, 11, 20, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStudioBeamTex(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, 'rgba(56, 189, 248, 0.0)');
  grad.addColorStop(0.22, 'rgba(56, 189, 248, 0.20)');
  grad.addColorStop(0.75, 'rgba(96, 165, 250, 0.12)');
  grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// REACT THREE.JS VIEWER COMPONENT
// ============================================================================

export const HardwareModel3D: React.FC<HardwareModel3DProps> = ({
  model,
  compact = false,
  interactiveOrbit = false,
  allowWheelZoom = true,
  showroomMode = false,
  className = '',
  hotspots = [],
  selectedHotspotId = null,
  onSelectHotspot,
  showHotspots = true,
  onToggleHotspots,
  centerTelemetry = false,
  bottomLeftSlot,
}) => {
  const { lang, t } = useLanguage();
  const isFr = lang === 'fr';
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Direct DOM refs for 60 FPS CAD leader-line arrows & compact numbered circles (zero React re-renders!)
  const pinElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const lineElsRef = useRef<Record<string, SVGPolylineElement | null>>({});
  const dotElsRef = useRef<Record<string, SVGCircleElement | null>>({});
  const activeBadgeRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef<string | null>(selectedHotspotId);
  const prevSelectedIdRef = useRef<string | null>(selectedHotspotId);
  const showHotspotsRef = useRef<boolean>(showHotspots);
  const hotspotsRef = useRef<ComponentHotspotSpec[]>(hotspots);

  // Camera & interactive object control refs
  const cameraApiRef = useRef<{
    zoomBy: (delta: number) => void;
    resetView: () => void;
    flyTo: (preset: { theta: number; phi: number; radius: number }) => void;
  } | null>(null);

  const triggerSafeRef = useRef<(() => boolean) | null>(null);
  const triggerSafeCaptureRef = useRef<(() => boolean) | null>(null);
  const triggerSafeReplayRef = useRef<(() => boolean) | null>(null);
  const toggleJrcModeRef = useRef<((manual: boolean) => void) | null>(null);
  const triggerProspectiaRef = useRef<(() => number) | null>(null);
  const toggleGravesRef = useRef<(() => boolean) | null>(null);
  const setGravesAzimuthRef = useRef<((deg: number | null) => void) | null>(null);
  const setGravesCalibRef = useRef<((cal: boolean) => void) | null>(null);
  const toggleMoistureRef = useRef<(() => 'wind' | 'rain') | null>(null);
  const setMoistureGlobeRef = useRef<((deg: number | null) => void) | null>(null);
  const setHb9cvAimRef = useRef<((deg: number | null) => void) | null>(null);
  const setHb9cvMatchRef = useRef<((on: boolean) => void) | null>(null);
  const setSumoModeRef = useRef<((m: 'idle' | 'patrol' | 'opponent') => void) | null>(null);
  const setHandModeRef = useRef<((m: HandGestureMode) => void) | null>(null);
  const setHlWebModeRef = useRef<((m: HlWebViewMode) => void) | null>(null);

  const [safeOpen, setSafeOpen] = useState(false);
  const [safeCaptured, setSafeCaptured] = useState(false);
  const [jrcManual, setJrcManual] = useState(false);
  const [prospectCount, setProspectCount] = useState(15);
  const [gravesAoa, setGravesAoa] = useState(42);
  const [gravesTracking, setGravesTracking] = useState(true);
  const [gravesCalib, setGravesCalib] = useState(true);
  const [gravesManualDeg, setGravesManualDeg] = useState<number | null>(null);
  const [moistureMode, setMoistureMode] = useState<'wind' | 'rain'>('wind');
  const [moistureDialDeg, setMoistureDialDeg] = useState<number | null>(null);
  const [hb9cvAimDeg, setHb9cvAimDeg] = useState<number | null>(null);
  const [hb9cvMatchOn, setHb9cvMatchOn] = useState(true);
  const [hb9cvRssi, setHb9cvRssi] = useState(-48);
  const [hb9cvS11, setHb9cvS11] = useState(-33.5);
  const [sumoMode, setSumoModeState] = useState<'idle' | 'patrol' | 'opponent'>('idle');
  const [handMode, setHandModeState] = useState<HandGestureMode>('demo');
  const [hlWebMode, setHlWebModeState] = useState<HlWebViewMode>('design');
  const [jrcStats, setJrcStats] = useState<JrcTelemetry>({
    score: 0,
    lastReactionMs: 242,
    activeBtn: 'SW1',
    hitFlash: false,
  });

  useEffect(() => {
    selectedIdRef.current = selectedHotspotId;
    if (!compact) {
      if (selectedHotspotId) {
        const found = hotspots.find((h) => h.id === selectedHotspotId);
        if (found) {
          cameraApiRef.current?.flyTo(found.cameraPreset);
        }
      } else if (prevSelectedIdRef.current !== null) {
        cameraApiRef.current?.resetView();
      }
    }
    prevSelectedIdRef.current = selectedHotspotId;
  }, [selectedHotspotId, hotspots, compact]);

  useEffect(() => {
    showHotspotsRef.current = showHotspots;
  }, [showHotspots]);

  useEffect(() => {
    hotspotsRef.current = hotspots;
  }, [hotspots]);

  // Reset interactive control states cleanly when switching project
  useEffect(() => {
    setSafeOpen(false);
    setSafeCaptured(false);
    setJrcManual(false);
    setGravesTracking(true);
    setGravesCalib(true);
    setGravesManualDeg(null);
    setMoistureDialDeg(null);
    setHb9cvAimDeg(null);
    setHb9cvMatchOn(true);
    setSumoModeState('idle');
    setHandModeState('demo');
    setHlWebModeState('design');
  }, [model]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    if (showroomMode && !compact) {
      scene.fog = new THREE.FogExp2(0x070b14, 0.026);
    }

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(compact ? 38 : 35, width / height, 0.1, 55);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio 3-point + hemisphere engineering lighting
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 1.18);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(4.5, 6.6, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.18);
    rimLight.position.set(-5.0, 3.2, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfef3c7, 0.55);
    fillLight.position.set(-3.0, -1.5, 4.0);
    scene.add(fillLight);

    if (showroomMode && !compact) {
      const studioSpot = new THREE.SpotLight(0xe0f2fe, 12.0, 22, Math.PI / 4.2, 0.72, 1.2);
      studioSpot.position.set(0, 7.2, 1.2);
      studioSpot.target.position.set(0, -0.2, 0);
      scene.add(studioSpot);
      scene.add(studioSpot.target);
    }

    // Subtle 3D Luminous Selection Beacon (snaps to active component anchor in full mode!)
    const beaconGroup = new THREE.Group();
    beaconGroup.visible = false;
    const beaconRing = new THREE.Mesh(
      new THREE.TorusGeometry(showroomMode ? 0.21 : 0.18, showroomMode ? 0.02 : 0.016, 12, 36),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.95,
        depthTest: !showroomMode,
      })
    );
    beaconRing.rotation.x = Math.PI / 2;
    if (showroomMode) beaconRing.renderOrder = 999;
    const beaconCore = new THREE.Mesh(
      new THREE.SphereGeometry(showroomMode ? 0.06 : 0.055, 16, 16),
      new THREE.MeshBasicMaterial({
        color: showroomMode ? 0xe0f2fe : 0x7dd3fc,
        transparent: true,
        opacity: 0.98,
        depthTest: !showroomMode,
      })
    );
    if (showroomMode) beaconCore.renderOrder = 1000;
    beaconGroup.add(beaconRing, beaconCore);
    scene.add(beaconGroup);

    // Build selected 3D model inside a dedicated container so Showroom lighting can ground accurately
    const modelContainer = new THREE.Group();
    scene.add(modelContainer);
    let disposeModel: () => void = () => {};
    let updateModel: (elapsed: number, dt: number) => void = () => {};
    let anchorsMap: Record<string, THREE.Object3D> = {};
    let raycastTarget: THREE.Object3D | null = null;
    let jrcSwitchTargets: THREE.Object3D[] = [];
    let onJrcSwitchHit: ((idx: number) => void) | null = null;

    const defaultOrbit = {
      theta:
        model === 'hb9cv'
          ? 0.55
          : model === 'sumo'
            ? 0.65
            : model === 'jrc'
              ? 0.22
              : model === 'prospectia'
                ? 0.35
                : model === 'graves'
                  ? 0.45
                  : model === 'moisture'
                    ? -0.48
                    : 0.28,
      phi:
        model === 'hb9cv'
          ? 0.84
          : model === 'sumo'
            ? 0.98
            : model === 'jrc'
              ? 0.82
              : model === 'prospectia'
                ? 1.08
                : model === 'graves'
                  ? 0.96
                  : model === 'moisture'
                    ? 1.15
                    : 1.12,
      radius:
        model === 'hb9cv'
          ? compact ? 6.0 : 5.4
          : model === 'sumo'
            ? compact ? 6.4 : 5.8
            : model === 'jrc'
              ? compact ? 5.5 : 4.8
              : model === 'prospectia'
                ? compact ? 6.4 : 5.6
                : model === 'graves'
                  ? compact ? 6.5 : 5.8
                  : model === 'moisture'
                    ? compact ? 6.4 : 5.7
                    : compact ? 6.2 : 5.5,
    };

    const orbit = {
      ...defaultOrbit,
      dragging: false,
      lastX: 0,
      lastY: 0,
      dragDist: 0,
      userInteracted: false,
      flyTarget: null as { theta: number; phi: number; radius: number } | null,
    };

    if (model === 'hb9cv') {
      const built = buildHb9cvScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      setHb9cvAimRef.current = built.setAimDeg;
      setHb9cvMatchRef.current = built.setMatchingOn;
      updateModel = (elapsed) =>
        built.update(elapsed, compact, (rssi, s11) => {
          setHb9cvRssi(rssi);
          setHb9cvS11(s11);
        });
    } else if (model === 'sumo') {
      const built = buildSumoScene(modelContainer, !compact);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      setSumoModeRef.current = (nextMode) => {
        built.setSumoMode(nextMode);
        setSumoModeState(nextMode);
      };
      updateModel = (elapsed, dt) => built.update(elapsed, dt);
    } else if (model === 'jrc') {
      const built = buildJrcScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      jrcSwitchTargets = built.switchTargets;
      toggleJrcModeRef.current = (manual: boolean) => {
        built.setManualPlay(manual);
        setJrcManual(manual);
      };
      onJrcSwitchHit = (idx: number) => {
        built.setManualPlay(true);
        setJrcManual(true);
        built.handleManualSwitchClick(idx, (tel) => setJrcStats(tel));
      };
      updateModel = (elapsed, dt) => built.update(elapsed, dt, (tel) => setJrcStats(tel));
    } else if (model === 'prospectia') {
      const built = buildProspectiaScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      triggerProspectiaRef.current = () => {
        const next = built.triggerCampaignBurst();
        setProspectCount(next);
        return next;
      };
      updateModel = (elapsed, dt) => built.update(elapsed, dt);
    } else if (model === 'graves') {
      const built = buildGravesScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      toggleGravesRef.current = () => {
        const active = built.toggleSweepSpeed();
        setGravesTracking(active);
        setGravesManualDeg(null);
        return active;
      };
      setGravesAzimuthRef.current = built.setManualAzimuth;
      setGravesCalibRef.current = built.setCalibrated;
      updateModel = (elapsed, dt) => built.update(elapsed, dt, (deg) => setGravesAoa(deg));
    } else if (model === 'moisture') {
      const built = buildMoistureScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      toggleMoistureRef.current = () => {
        const next = built.toggleDisplayMode();
        setMoistureMode(next);
        return next;
      };
      setMoistureGlobeRef.current = built.setManualGlobeDeg;
      updateModel = (elapsed, dt) => built.update(elapsed, dt, (m) => setMoistureMode(m));
    } else if (model === 'hand') {
      const built = buildHandScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      setHandModeRef.current = (nextMode) => {
        built.setGestureMode(nextMode);
        setHandModeState(nextMode);
      };
      updateModel = (elapsed, dt) => built.update(elapsed, dt);
    } else if (model === 'hlweb') {
      const built = buildHlWebScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      setHlWebModeRef.current = (nextMode) => {
        built.setViewMode(nextMode);
        setHlWebModeState(nextMode);
      };
      updateModel = (elapsed) => built.update(elapsed);
    } else {
      const built = buildSafeScene(modelContainer);
      disposeModel = built.dispose;
      anchorsMap = built.anchors;
      raycastTarget = built.remoteGroup;
      triggerSafeRef.current = () => {
        const next = built.triggerRemote();
        setSafeOpen(next);
        return next;
      };
      triggerSafeCaptureRef.current = () => {
        built.triggerHackrfCapture();
        setSafeCaptured(true);
        return true;
      };
      triggerSafeReplayRef.current = () => {
        built.triggerHackrfReplay();
        setSafeCaptured(true);
        setSafeOpen(true);
        return true;
      };
      updateModel = (elapsed, dt) => built.update(elapsed, dt, (open) => setSafeOpen(open));
    }

    // Harmonized Showroom Studio Floor, Luminous Ring & Soft Beam (Showroom Mode Only)
    let studioGlowTex: THREE.CanvasTexture | null = null;
    let studioBeamTex: THREE.CanvasTexture | null = null;
    let studioRingMat: THREE.MeshBasicMaterial | null = null;

    if (showroomMode && !compact) {
      const modelBox = new THREE.Box3().setFromObject(modelContainer);
      const modelSize = modelBox.getSize(new THREE.Vector3());
      const floorY = Number.isFinite(modelBox.min.y) ? modelBox.min.y - 0.04 : -1.05;
      const ringR = Math.min(3.85, Math.max(2.75, Math.max(modelSize.x, modelSize.z) * 0.54));

      const studioFloor = new THREE.Mesh(
        new THREE.CircleGeometry(28, 64),
        new THREE.MeshStandardMaterial({
          color: 0x070b14,
          roughness: 0.82,
          metalness: 0.12,
        })
      );
      studioFloor.rotation.x = -Math.PI / 2;
      studioFloor.position.y = floorY;
      studioFloor.receiveShadow = true;
      scene.add(studioFloor);

      studioGlowTex = createStudioFloorGlowTex();
      const floorGlow = new THREE.Mesh(
        new THREE.CircleGeometry(ringR * 1.45, 64),
        new THREE.MeshBasicMaterial({
          map: studioGlowTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      floorGlow.rotation.x = -Math.PI / 2;
      floorGlow.position.y = floorY + 0.008;
      scene.add(floorGlow);

      studioRingMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const outerRing = new THREE.Mesh(
        new THREE.RingGeometry(ringR, ringR + 0.065, 96),
        studioRingMat
      );
      outerRing.rotation.x = -Math.PI / 2;
      outerRing.position.y = floorY + 0.015;
      scene.add(outerRing);

      const subtleHaloRing = new THREE.Mesh(
        new THREE.RingGeometry(ringR + 0.42, ringR + 0.445, 96),
        new THREE.MeshBasicMaterial({
          color: 0x60a5fa,
          transparent: true,
          opacity: 0.16,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      subtleHaloRing.rotation.x = -Math.PI / 2;
      subtleHaloRing.position.y = floorY + 0.012;
      scene.add(subtleHaloRing);

      studioBeamTex = createStudioBeamTex();
      const beamCone = new THREE.Mesh(
        new THREE.CylinderGeometry(ringR * 0.45, ringR * 1.1, 7.6, 48, 1, true),
        new THREE.MeshBasicMaterial({
          map: studioBeamTex,
          transparent: true,
          opacity: 0.2,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      beamCone.position.y = floorY + 3.8;
      scene.add(beamCone);
    }

    const updateCamera = () => {
      const sinPhi = Math.sin(orbit.phi);
      camera.position.set(
        orbit.radius * sinPhi * Math.sin(orbit.theta),
        orbit.radius * Math.cos(orbit.phi),
        orbit.radius * sinPhi * Math.cos(orbit.theta)
      );
      camera.lookAt(0, model === 'sumo' ? -0.05 : 0.05, 0);
    };
    updateCamera();

    cameraApiRef.current = {
      zoomBy: (delta: number) => {
        orbit.flyTarget = null;
        orbit.radius = Math.max(2.6, Math.min(8.8, orbit.radius + delta));
        updateCamera();
      },
      resetView: () => {
        orbit.flyTarget = { ...defaultOrbit };
      },
      flyTo: (preset) => {
        orbit.flyTarget = { ...preset };
      },
    };

    // Natural drag-to-orbit + optional wheel zoom + raycast click
    const dom = renderer.domElement;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const canOrbit = !compact || interactiveOrbit;
    const canWheelZoom = !compact && allowWheelZoom;

    const onPointerDown = (e: PointerEvent) => {
      if (!canOrbit) return;
      orbit.dragging = true;
      orbit.userInteracted = true;
      orbit.flyTarget = null;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      orbit.dragDist = 0;
      dom.style.cursor = 'grabbing';
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!canOrbit || !orbit.dragging) return;
      const dx = e.clientX - orbit.lastX;
      const dy = e.clientY - orbit.lastY;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      orbit.dragDist += Math.abs(dx) + Math.abs(dy);
      orbit.theta -= dx * 0.0085;
      orbit.phi = Math.max(0.32, Math.min(1.48, orbit.phi - dy * 0.0075));
      updateCamera();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!canOrbit) return;
      orbit.dragging = false;
      dom.style.cursor = 'grab';
      if (!compact && orbit.dragDist < 6) {
        const rect = dom.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);

        if (raycastTarget && triggerSafeRef.current) {
          const hits = raycaster.intersectObject(raycastTarget, true);
          if (hits.length > 0) {
            triggerSafeRef.current();
          }
        } else if (jrcSwitchTargets.length > 0 && onJrcSwitchHit) {
          const hits = raycaster.intersectObjects(jrcSwitchTargets, true);
          if (hits.length > 0) {
            let cur: THREE.Object3D | null = hits[0].object;
            while (cur && cur.userData?.channelIdx === undefined) {
              cur = cur.parent;
            }
            if (cur && typeof cur.userData?.channelIdx === 'number') {
              onJrcSwitchHit(cur.userData.channelIdx);
            }
          }
        }
      }
    };

    const onPointerCancel = () => {
      orbit.dragging = false;
      if (canOrbit) dom.style.cursor = 'grab';
    };

    const onWheel = (e: WheelEvent) => {
      if (!canWheelZoom) return;
      e.preventDefault();
      orbit.flyTarget = null;
      orbit.radius = Math.max(2.6, Math.min(8.8, orbit.radius + e.deltaY * 0.0035));
      updateCamera();
    };

    if (canOrbit) {
      dom.style.cursor = 'grab';
      dom.style.touchAction = canWheelZoom ? 'none' : 'pan-y';
      dom.addEventListener('pointerdown', onPointerDown);
      dom.addEventListener('pointermove', onPointerMove);
      dom.addEventListener('pointerup', onPointerUp);
      dom.addEventListener('pointercancel', onPointerCancel);
    }
    if (canWheelZoom) {
      dom.addEventListener('wheel', onWheel, { passive: false });
    }

    // ResizeObserver for crisp responsiveness
    const ro = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    // Pause WebGL loop automatically when off-screen (0% idle GPU!)
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const tmpVec = new THREE.Vector3();
    let rafId = 0;
    let prevTime = performance.now();
    const startTime = prevTime;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) {
        prevTime = now;
        return;
      }
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const elapsed = (now - startTime) / 1000;

      // Smooth camera fly-to when user clicks a component pin or resets view
      if (orbit.flyTarget && !orbit.dragging) {
        const k = Math.min(1, dt * 6.5);
        orbit.theta += (orbit.flyTarget.theta - orbit.theta) * k;
        orbit.phi += (orbit.flyTarget.phi - orbit.phi) * k;
        orbit.radius += (orbit.flyTarget.radius - orbit.radius) * k;
        updateCamera();
        if (
          Math.abs(orbit.flyTarget.theta - orbit.theta) < 0.004 &&
          Math.abs(orbit.flyTarget.phi - orbit.phi) < 0.004 &&
          Math.abs(orbit.flyTarget.radius - orbit.radius) < 0.01
        ) {
          orbit.flyTarget = null;
        }
      }

      updateModel(elapsed, dt);

      if (studioRingMat) {
        studioRingMat.opacity = 0.6 + Math.sin(elapsed * 2.1) * 0.1;
      }

      // Update 3D selection beacon + project callouts at 60 FPS with zero React re-renders
      if (!compact) {
        const activeId = selectedIdRef.current;
        const activeAnchor = activeId ? anchorsMap[activeId] : undefined;
        const showBeacon = Boolean(activeAnchor && (showroomMode || showHotspotsRef.current));

        if (showBeacon && activeAnchor) {
          activeAnchor.getWorldPosition(tmpVec);
          beaconGroup.position.copy(tmpVec);
          beaconGroup.visible = true;
          const pulse = 1 + Math.sin(elapsed * 5.2) * 0.22;
          beaconRing.scale.set(pulse, pulse, 1);
          beaconRing.rotation.z = elapsed * 1.4;
        } else {
          beaconGroup.visible = false;
        }

        const cw = container.clientWidth;
        const ch = container.clientHeight;

        if (showroomMode) {
          const badgeEl = activeBadgeRef.current;
          if (badgeEl) {
            if (showBeacon && activeAnchor) {
              activeAnchor.getWorldPosition(tmpVec);
              tmpVec.project(camera);
              if (tmpVec.z <= 1) {
                const ax = Math.max(96, Math.min(cw - 96, (tmpVec.x * 0.5 + 0.5) * cw));
                const ay = Math.max(76, Math.min(ch - 92, (-tmpVec.y * 0.5 + 0.5) * ch - 28));
                badgeEl.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0) translate(-50%, -100%)`;
                badgeEl.style.opacity = '1';
              } else {
                badgeEl.style.opacity = '0';
              }
            } else {
              badgeEl.style.opacity = '0';
            }
          }
        } else {
          const offsetScale = Math.max(0.58, Math.min(1.15, cw / 980));
          for (const hs of hotspotsRef.current) {
            const el = pinElsRef.current[hs.id];
            const lineEl = lineElsRef.current[hs.id];
            const dotEl = dotElsRef.current[hs.id];
            const anc = anchorsMap[hs.id];
            if (!el || !anc) continue;
            if (!showHotspotsRef.current) {
              el.style.opacity = '0';
              el.style.pointerEvents = 'none';
              if (lineEl) lineEl.style.opacity = '0';
              if (dotEl) dotEl.style.opacity = '0';
              continue;
            }
            anc.getWorldPosition(tmpVec);
            tmpVec.project(camera);
            if (tmpVec.z > 1) {
              el.style.opacity = '0';
              el.style.pointerEvents = 'none';
              if (lineEl) lineEl.style.opacity = '0';
              if (dotEl) dotEl.style.opacity = '0';
              continue;
            }
            const ax = (tmpVec.x * 0.5 + 0.5) * cw;
            const ay = (-tmpVec.y * 0.5 + 0.5) * ch;
            const [odx, ody] = hs.calloutOffset;
            const rawBx = ax + odx * offsetScale;
            const rawBy = ay + ody * offsetScale;
            const bx = Math.max(30, Math.min(cw - 62, rawBx));
            const by = Math.max(76, Math.min(ch - 78, rawBy));

            const elbowX = bx + (ax > bx ? 18 : -18);
            const elbowY = by;

            const vx = ax - elbowX;
            const vy = ay - elbowY;
            const vLen = Math.hypot(vx, vy) || 1;
            const tipX = ax - (vx / vLen) * 5;
            const tipY = ay - (vy / vLen) * 5;

            if (lineEl) {
              lineEl.setAttribute(
                'points',
                `${bx.toFixed(1)},${by.toFixed(1)} ${elbowX.toFixed(1)},${elbowY.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)}`
              );
              lineEl.style.opacity = '1';
            }
            if (dotEl) {
              dotEl.setAttribute('cx', ax.toFixed(1));
              dotEl.setAttribute('cy', ay.toFixed(1));
              dotEl.style.opacity = '1';
            }
            el.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) translate(-50%, -50%)`;
            el.style.opacity = '1';
            el.style.pointerEvents = 'auto';
          }
        }
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (canOrbit) {
        dom.removeEventListener('pointerdown', onPointerDown);
        dom.removeEventListener('pointermove', onPointerMove);
        dom.removeEventListener('pointerup', onPointerUp);
        dom.removeEventListener('pointercancel', onPointerCancel);
      }
      if (canWheelZoom) {
        dom.removeEventListener('wheel', onWheel);
      }
      disposeModel();
      studioGlowTex?.dispose();
      studioBeamTex?.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [model, compact, interactiveOrbit, allowWheelZoom, showroomMode]);

  const activeHotspot = selectedHotspotId
    ? hotspots.find((h) => h.id === selectedHotspotId) ?? null
    : null;

  const modelControls = (
    <>
      {/* HB9CV: Aim Antenna + L-Matching 2.4 pF / 120 nH */}
      {model === 'hb9cv' && (
        <>
          <label className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 font-mono text-[10.5px] text-slate-200 ring-1 ring-white/10">
            <Sliders className="h-3 w-3 text-sky-400" aria-hidden="true" />
            <span>{isFr ? 'Orienter' : 'Aim'}</span>
            <input
              type="range"
              min={-180}
              max={180}
              value={hb9cvAimDeg ?? 0}
              onChange={(e) => {
                const val = Number(e.target.value);
                setHb9cvAimDeg(val);
                setHb9cvAimRef.current?.(val);
              }}
              className="h-1.5 w-20 cursor-pointer accent-sky-400"
            />
            <span className="w-9 text-right text-sky-300 tabular-nums">
              {`${hb9cvAimDeg ?? 0}°`}
            </span>
          </label>
          <button
            type="button"
            onClick={() => {
              const next = !hb9cvMatchOn;
              setHb9cvMatchOn(next);
              setHb9cvMatchRef.current?.(next);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10.5px] font-semibold transition-all active:scale-95 ${
              hb9cvMatchOn
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-amber-600 text-white hover:bg-amber-700'
            }`}
          >
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {hb9cvMatchOn
                ? isFr
                  ? 'Adaptation L : ON'
                  : 'L-Match: ON'
                : isFr
                  ? 'Adaptation L : OFF'
                  : 'L-Match: OFF'}
            </span>
          </button>
        </>
      )}

      {/* JRC: Play SW1-SW4 */}
      {model === 'jrc' && (
        <button
          type="button"
          onClick={() => toggleJrcModeRef.current?.(!jrcManual)}
          className="inline-flex items-center gap-2 rounded-full bg-cobalt-600 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white transition-all hover:bg-cobalt-700 active:scale-95"
        >
          <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {jrcManual
              ? isFr
                ? `Mode Joueur · ${jrcStats.activeBtn} (Auto)`
                : `Play Mode · ${jrcStats.activeBtn} (Auto)`
              : isFr
                ? 'Jouer au JRC (SW1–SW4)'
                : 'Play JRC (SW1–SW4)'}
          </span>
        </button>
      )}

      {/* Prospect'iA: Campaign Burst */}
      {model === 'prospectia' && (
        <button
          type="button"
          onClick={() => triggerProspectiaRef.current?.()}
          className="inline-flex items-center gap-2 rounded-full bg-cobalt-600 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white transition-all hover:bg-cobalt-700 active:scale-95"
        >
          <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isFr ? 'Lancer une campagne IA' : 'Run AI Campaign'}</span>
        </button>
      )}

      {/* GRAVES: Target Azimuth + Real -70.61 deg Calibration Toggle */}
      {model === 'graves' && (
        <>
          <label className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 font-mono text-[10.5px] text-slate-200 ring-1 ring-white/10">
            <Radar className="h-3 w-3 text-sky-400" aria-hidden="true" />
            <span>{isFr ? 'Cible' : 'Target'}</span>
            <input
              type="range"
              min={0}
              max={359}
              value={gravesManualDeg ?? gravesAoa}
              onChange={(e) => {
                const val = Number(e.target.value);
                setGravesManualDeg(val);
                setGravesTracking(false);
                setGravesAzimuthRef.current?.(val);
              }}
              className="h-1.5 w-20 cursor-pointer accent-emerald-400"
            />
            <span className="w-8 text-right text-sky-300 tabular-nums">{gravesAoa}°</span>
          </label>
          <button
            type="button"
            onClick={() => {
              const next = !gravesCalib;
              setGravesCalib(next);
              setGravesCalibRef.current?.(next);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10.5px] font-semibold transition-all active:scale-95 ${
              gravesCalib
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-rose-600 text-white hover:bg-rose-700'
            }`}
          >
            <span>
              {gravesCalib
                ? isFr
                  ? 'Calib −70,61° : ON'
                  : 'Calib −70.61°: ON'
                : isFr
                  ? 'Calib −70,61° : OFF'
                  : 'Calib −70.61°: OFF'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => toggleGravesRef.current?.()}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1.5 font-mono text-[10.5px] font-medium text-slate-200 hover:bg-white/20"
          >
            <span>{gravesTracking ? (isFr ? 'Pause' : 'Hold') : 'Auto'}</span>
          </button>
        </>
      )}

      {/* Moisture Commons: Trackball Dial + Wind/Rain Sanwa Buttons */}
      {model === 'moisture' && (
        <>
          <label className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 font-mono text-[10.5px] text-slate-200 ring-1 ring-white/10">
            <Sliders className="h-3 w-3 text-sky-400" aria-hidden="true" />
            <span>Trackball</span>
            <input
              type="range"
              min={0}
              max={360}
              value={moistureDialDeg ?? 180}
              onChange={(e) => {
                const val = Number(e.target.value);
                setMoistureDialDeg(val);
                setMoistureGlobeRef.current?.(val);
              }}
              className="h-1.5 w-20 cursor-pointer accent-sky-400"
            />
          </label>
          <button
            type="button"
            onClick={() => toggleMoistureRef.current?.()}
            className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-600 px-3 py-1.5 font-mono text-[10.5px] font-semibold text-white transition-all hover:bg-cobalt-700 active:scale-95"
          >
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {moistureMode === 'wind'
                ? isFr
                  ? 'Sanwa · Pluie'
                  : 'Sanwa · Rain'
                : isFr
                  ? 'Sanwa · Vents'
                  : 'Sanwa · Wind'}
            </span>
          </button>
        </>
      )}

      {/* HackRF Safe: 3-step Real RF Capture & Replay Workflow */}
      {model === 'safe' && (
        <>
          <button
            type="button"
            onClick={() => triggerSafeRef.current?.()}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[10.5px] font-semibold text-slate-100 transition-all hover:bg-white/20 active:scale-95"
          >
            {safeOpen ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
            <span>
              {safeOpen
                ? isFr
                  ? 'Refermer'
                  : 'Lock'
                : isFr
                  ? '1. Télécommande'
                  : '1. Remote'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => triggerSafeCaptureRef.current?.()}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10.5px] font-semibold transition-all active:scale-95 ${
              safeCaptured
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'bg-cobalt-600 text-white hover:bg-cobalt-700'
            }`}
          >
            <Radio className="h-3 w-3" aria-hidden="true" />
            <span>{isFr ? '2. RX 52-bit' : '2. Capture RX'}</span>
          </button>
          <button
            type="button"
            onClick={() => triggerSafeReplayRef.current?.()}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 font-mono text-[10.5px] font-semibold text-white transition-all hover:bg-emerald-700 active:scale-95"
          >
            <Unlock className="h-3 w-3" aria-hidden="true" />
            <span>{isFr ? '3. TX HackRF' : '3. Replay TX'}</span>
          </button>
        </>
      )}

      {/* Mini-Sumo: Stationary Inspection (Default) / Patrol / Drop Opponent */}
      {model === 'sumo' && (
        <div className="inline-flex items-center gap-0.5 font-mono text-[10.5px]">
          <button
            type="button"
            onClick={() => setSumoModeRef.current?.('idle')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              sumoMode === 'idle'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Inspection' : 'Inspect'}
          </button>
          <button
            type="button"
            onClick={() => setSumoModeRef.current?.('patrol')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              sumoMode === 'patrol'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Patrouille' : 'Patrol'}
          </button>
          <button
            type="button"
            onClick={() => setSumoModeRef.current?.('opponent')}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-semibold transition-colors ${
              sumoMode === 'opponent'
                ? 'bg-rose-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Swords className="h-3 w-3" aria-hidden="true" />
            <span>{isFr ? 'Adversaire' : 'Opponent'}</span>
          </button>
        </div>
      )}

      {/* 5-DOF Robotic Hand: Real-Time Teleoperation Gestures */}
      {model === 'hand' && (
        <div className="inline-flex items-center gap-0.5 font-mono text-[10.5px]">
          <button
            type="button"
            onClick={() => setHandModeRef.current?.('demo')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              handMode === 'demo'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Démo Gant' : 'Glove Demo'}
          </button>
          <button
            type="button"
            onClick={() => setHandModeRef.current?.('open')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              handMode === 'open'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Ouverte' : 'Open'}
          </button>
          <button
            type="button"
            onClick={() => setHandModeRef.current?.('fist')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              handMode === 'fist'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Poing' : 'Fist'}
          </button>
          <button
            type="button"
            onClick={() => setHandModeRef.current?.('peace')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              handMode === 'peace'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Paix' : 'Peace'}
          </button>
        </div>
      )}

      {/* H&L Web Design: Bespoke Design / Wireframe Grid / Client Production */}
      {model === 'hlweb' && (
        <div className="inline-flex items-center gap-0.5 font-mono text-[10.5px]">
          <button
            type="button"
            onClick={() => setHlWebModeRef.current?.('design')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              hlWebMode === 'design'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Design' : 'Design'}
          </button>
          <button
            type="button"
            onClick={() => setHlWebModeRef.current?.('wireframe')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              hlWebMode === 'wireframe'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Grille CSS' : 'Grid'}
          </button>
          <button
            type="button"
            onClick={() => setHlWebModeRef.current?.('live')}
            className={`rounded-full px-3 py-1.5 font-semibold transition-colors ${
              hlWebMode === 'live'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isFr ? 'Mise en ligne' : 'Live Client'}
          </button>
        </div>
      )}
    </>
  );

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        showroomMode
          ? 'bg-[radial-gradient(ellipse_at_top,_#162447_0%,_#090E1A_58%,_#060910_100%)]'
          : 'bg-[radial-gradient(ellipse_at_top,_#172554_0%,_#0B101B_62%,_#060910_100%)]'
      } ${className}`}
    >
      <div ref={mountRef} className="h-full w-full" />

      {/* Single Clean Floating Label for Active Component (Showroom Mode Only — Zero Arrows!) */}
      {!compact && showroomMode && (
        <div
          ref={activeBadgeRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute left-0 top-0 z-20 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10.5px] font-medium text-white shadow-xl backdrop-blur-md ring-1 ring-sky-400/50 transition-opacity duration-200"
        >
          {activeHotspot && (
            <>
              <span className="font-semibold text-sky-300">{activeHotspot.code}</span>
              <span className="text-white/25">·</span>
              <span>{t(activeHotspot.name)}</span>
            </>
          )}
        </div>
      )}

      {/* Legacy CAD Leader-Line Arrows (Non-Showroom Mode Only) */}
      {!compact && !showroomMode && hotspots.length > 0 && (
        <>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
          >
            <defs>
              <marker
                id="cad-arrow-default"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(125, 211, 252, 0.85)" />
              </marker>
              <marker
                id="cad-arrow-active"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8" />
              </marker>
            </defs>

            {hotspots.map((hs) => {
              const isSelected = selectedHotspotId === hs.id;
              return (
                <g key={`arrow-${hs.id}`}>
                  <polyline
                    ref={(el) => {
                      lineElsRef.current[hs.id] = el;
                    }}
                    fill="none"
                    stroke={isSelected ? '#38BDF8' : 'rgba(148, 197, 255, 0.65)'}
                    strokeWidth={isSelected ? 1.8 : 1.15}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd={isSelected ? 'url(#cad-arrow-active)' : 'url(#cad-arrow-default)'}
                    style={{ opacity: 0, transition: 'stroke 150ms, stroke-width 150ms' }}
                  />
                  <circle
                    ref={(el) => {
                      dotElsRef.current[hs.id] = el;
                    }}
                    r={isSelected ? 3.5 : 2.2}
                    fill={isSelected ? '#38BDF8' : 'rgba(186, 230, 253, 0.9)'}
                    style={{ opacity: 0 }}
                  />
                </g>
              );
            })}
          </svg>

          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            {hotspots.map((hs) => {
              const isSelected = selectedHotspotId === hs.id;
              return (
                <button
                  key={hs.id}
                  ref={(el) => {
                    pinElsRef.current[hs.id] = el;
                  }}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHotspot?.(hs.id);
                  }}
                  aria-label={`${hs.code} · ${t(hs.name)}`}
                  style={{ opacity: 0 }}
                  className={`group absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-bold shadow-lg transition-colors duration-150 ${
                    isSelected
                      ? 'z-30 bg-cobalt-600 text-white ring-2 ring-sky-300'
                      : 'z-10 bg-ink/90 text-sky-200 backdrop-blur-md ring-1 ring-sky-400/65 hover:bg-cobalt-600 hover:text-white hover:ring-sky-300'
                  }`}
                >
                  <span>{hs.code}</span>
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink/95 px-2 py-0.5 font-sans text-[10.5px] font-medium text-white opacity-0 shadow-md ring-1 ring-white/15 transition-opacity group-hover:opacity-100">
                    {t(hs.name)}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Live 3D Hardware Telemetry Badge (Hidden in Minimal Showroom Mode) */}
      {!showroomMode && (
        <div
          className={`pointer-events-none absolute top-3 z-20 inline-flex items-center gap-1.5 rounded-md bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-300 backdrop-blur-sm ring-1 ring-white/10 ${
            centerTelemetry ? 'left-1/2 hidden -translate-x-1/2 md:inline-flex' : 'left-3'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            {model === 'hb9cv' &&
              `3D · HB9CV 144 MHZ · ${hb9cvRssi} dBm · S11 ${hb9cvS11.toFixed(1)} dB`}
            {model === 'sumo' &&
              `3D · MINI-SUMO · ${
                sumoMode === 'opponent'
                  ? isFr
                    ? 'CIBLE IR VERROUILLÉE'
                    : 'IR TARGET LOCKED'
                  : sumoMode === 'patrol'
                    ? isFr
                      ? 'PATROUILLE LIGNE BLANCHE'
                      : 'WHITE-LINE PATROL'
                    : '335.59 g · INSPECTION'
              }`}
            {model === 'safe' &&
              `3D · HACKRF 433.92 MHZ · ${safeOpen ? (isFr ? 'DÉVERROUILLÉ' : 'UNLOCKED') : safeCaptured ? '52-BIT CAPTURED' : 'LOCKED'}`}
            {model === 'jrc' &&
              `3D · JRC PCB · ${jrcStats.lastReactionMs} ms · SCORE ${String(jrcStats.score).padStart(2, '0')}`}
            {model === 'prospectia' &&
              `3D · PROSPECT'IA · ${prospectCount} LEADS · +2H/DAY`}
            {model === 'graves' &&
              `3D · KRAKENSDR · AOA ${String(gravesAoa).padStart(3, '0')}° · ${gravesCalib ? 'CAL −70.61°' : 'RAW UNCALIB'}`}
            {model === 'moisture' &&
              `3D · VINCI #182 · HMI → GLOBE · ${moistureMode === 'wind' ? 'WIND' : 'RAIN'}`}
            {model === 'hand' &&
              `3D · 5-DOF HAND · FLEX GLOVE → SERVOS · ${handMode.toUpperCase()}`}
            {model === 'hlweb' &&
              `3D · H&L WEB DESIGN · WP & WEBFLOW · ${hlWebMode.toUpperCase()}`}
          </span>
        </div>
      )}

      {/* Top-Right Studio Camera & Pin Controls (Legacy Full Mode Only) */}
      {!compact && !showroomMode && (
        <div className="absolute right-3 top-14 z-20 flex flex-col gap-1.5 sm:top-12">
          <div className="inline-flex flex-col overflow-hidden rounded-lg bg-ink/80 backdrop-blur-md ring-1 ring-white/15">
            <button
              type="button"
              onClick={() => cameraApiRef.current?.zoomBy(-0.75)}
              title={isFr ? 'Zoomer' : 'Zoom in'}
              className="p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => cameraApiRef.current?.zoomBy(0.75)}
              title={isFr ? 'Dézoomer' : 'Zoom out'}
              className="border-t border-white/10 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectHotspot?.(null);
                cameraApiRef.current?.resetView();
              }}
              title={isFr ? 'Réinitialiser la vue' : 'Reset camera'}
              className="border-t border-white/10 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {hotspots.length > 0 && onToggleHotspots && (
              <button
                type="button"
                onClick={onToggleHotspots}
                title={isFr ? 'Afficher / Masquer les repères 3D' : 'Toggle 3D component pins'}
                className={`border-t border-white/10 p-2 transition-colors ${
                  showHotspots
                    ? 'bg-cobalt-600/80 text-white hover:bg-cobalt-600'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Showroom-Style Single Centered Bottom Pill (Showroom Mode Only) */}
      {!compact && showroomMode && (
        <div className="pointer-events-none absolute inset-x-4 bottom-5 z-20 flex justify-center">
          <div className="pointer-events-auto inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-ink/80 px-2 py-1.5 shadow-2xl backdrop-blur-xl ring-1 ring-white/15 sm:rounded-full">
            {modelControls}
            {bottomLeftSlot && (
              <>
                <span className="mx-1 hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
                {bottomLeftSlot}
              </>
            )}
          </div>
        </div>
      )}

      {/* Legacy Interactive Tactile Control Bar (Non-Showroom Full Mode Only) */}
      {!compact && !showroomMode && (
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-end justify-between gap-2.5">
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            {bottomLeftSlot}
            <div className="hidden items-center gap-1.5 rounded-lg bg-ink/75 px-2.5 py-1.5 font-mono text-[10px] text-slate-300 backdrop-blur-sm ring-1 ring-white/10 lg:inline-flex">
              <Move className="h-3 w-3 text-sky-400" aria-hidden="true" />
              <span>
                {allowWheelZoom
                  ? isFr
                    ? 'Glisser · Molette zoom · Cliquer repères'
                    : 'Drag · Scroll zoom · Click pins'
                  : isFr
                    ? 'Glisser 360° · Commandes en direct →'
                    : 'Drag 360° · Live controls →'}
              </span>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
            {modelControls}
          </div>
        </div>
      )}
    </div>
  );
};

export default HardwareModel3D;

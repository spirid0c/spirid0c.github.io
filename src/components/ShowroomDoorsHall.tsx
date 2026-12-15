import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowRight } from 'lucide-react';
import { buildHardwareUnit, type HardwareUnitHandle } from './HardwareModel3D';
import type { BilingualText, Model3dId } from '../types';

export interface DoorPortalSpec {
  id: string;
  rank: string;
  label: BilingualText;
  projectCount: number;
  projectTitles: BilingualText[];
  coverModel: Model3dId;
  accentHex: string;
}

interface ShowroomDoorsHallProps {
  portals: DoorPortalSpec[];
  lang: 'en' | 'fr';
  onEnterPortal: (portalId: string) => void;
  exitingFromPortalId?: string | null;
  onExitComplete?: () => void;
}

interface ProjectedPortal {
  id: string;
  xPct: number;
  yPct: number;
  widthPct: number;
  visible: boolean;
}

const MODEL_PREVIEW_SCALE: Record<Model3dId, { scale: number; yOffset: number; yaw: number }> = {
  moisture: { scale: 0.35, yOffset: 1.38, yaw: 0.28 },
  graves: { scale: 0.37, yOffset: 1.4, yaw: -0.32 },
  hand: { scale: 0.39, yOffset: 1.36, yaw: -0.2 },
  prospectia: { scale: 0.39, yOffset: 1.4, yaw: -0.22 },
  jrc: { scale: 0.37, yOffset: 1.38, yaw: -0.2 },
  hb9cv: { scale: 0.35, yOffset: 1.46, yaw: -0.4 },
  safe: { scale: 0.35, yOffset: 1.38, yaw: -0.2 },
  sumo: { scale: 0.37, yOffset: 1.36, yaw: -0.45 },
  hlweb: { scale: 0.37, yOffset: 1.38, yaw: -0.2 },
};

function createThresholdShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 86, 12, 128, 128, 122);
  grad.addColorStop(0.0, 'rgba(17, 19, 21, 0.16)');
  grad.addColorStop(0.45, 'rgba(17, 19, 21, 0.07)');
  grad.addColorStop(1.0, 'rgba(17, 19, 21, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createChamberGlowTexture(hexColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const col = new THREE.Color(hexColor);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);

  const grad = ctx.createRadialGradient(128, 240, 14, 128, 256, 225);
  grad.addColorStop(
    0.0,
    `rgba(${Math.min(255, r + 90)}, ${Math.min(255, g + 90)}, ${Math.min(255, b + 90)}, 0.55)`
  );
  grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.26)`);
  grad.addColorStop(1.0, 'rgba(7, 12, 22, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFrostedGlassTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Fine architectural fluted mineral glass texture
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#eef2f6');
  bg.addColorStop(0.5, '#dde4ec');
  bg.addColorStop(1, '#cfd8e3');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 256);

  for (let x = 0; x < 128; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(255, 255, 255, 0.28)' : 'rgba(15, 23, 42, 0.055)';
    ctx.fillRect(x, 0, 1.5, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createMachinedAluminumIndexTexture(rank: string, hexColor: string): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 320;
  const h = 96;

  // Brushed anodized aluminum industrial nameplate (zero gold — pure Hangzhou/Komaba DNA)
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#cfd5dc');
  bg.addColorStop(0.5, '#dfe4ea');
  bg.addColorStop(1, '#bcc3cc');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Fine horizontal brushed-aluminum micro-grain
  for (let y = 0; y < h; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(20,25,35,0.06)';
    ctx.fillRect(0, y, w, 1);
  }

  // Crisp machined dark perimeter bevel
  ctx.strokeStyle = '#1f2530';
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, w - 6, h - 6);

  // 4 corner machined hex-bolt mounting rivets
  [
    [16, 16],
    [w - 16, 16],
    [16, h - 16],
    [w - 16, h - 16],
  ].forEach(([rx, ry]) => {
    ctx.fillStyle = '#333b48';
    ctx.beginPath();
    ctx.arc(rx, ry, 4.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Left technical cobalt registration stripe
  ctx.fillStyle = hexColor;
  ctx.fillRect(34, 24, 7, 48);

  // Subtle industrial alignment rule
  ctx.strokeStyle = 'rgba(17, 19, 21, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(212, 48);
  ctx.lineTo(286, 48);
  ctx.stroke();

  // Deep-etched dark steel industrial numeral
  ctx.font = '700 44px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = '#11151c';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(rank, 152, 49);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#b0b0b0';
  bctx.fillRect(0, 0, w, h);
  bctx.strokeStyle = '#303030';
  bctx.lineWidth = 4;
  bctx.strokeRect(3, 3, w - 6, h - 6);
  bctx.font = '700 44px ui-monospace, SFMono-Regular, Menlo, monospace';
  bctx.fillStyle = '#181818';
  bctx.textAlign = 'center';
  bctx.textBaseline = 'middle';
  bctx.fillText(rank, 152, 49);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  return { map, bumpMap };
}

function createPolycarbonateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Translucent cellular/corrugated polycarbonate sheet (signature VINCI Hangzhou partition)
  ctx.fillStyle = '#cfd6de';
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 6) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.fillRect(x, 0, 2, 256);
    ctx.fillStyle = 'rgba(30, 41, 59, 0.14)';
    ctx.fillRect(x + 3, 0, 2, 256);
  }
  // Subtle horizontal structural polycarbonate seam every 128px
  ctx.fillStyle = 'rgba(30, 41, 59, 0.16)';
  ctx.fillRect(0, 127, 256, 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  return tex;
}

function createVinciStandPlacardTexture(
  rank: string,
  title: string,
  projectCount: number,
  hexColor: string
): THREE.CanvasTexture {
  const w = 256;
  const h = 360;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Authentic white gallery foam-board placard inspired by VINCI 2026 #182 stand
  ctx.fillStyle = '#f6f7f8';
  ctx.fillRect(0, 0, w, h);

  // Subtle crisp top bar & dark mount clip band
  ctx.fillStyle = '#181c22';
  ctx.fillRect(0, 0, w, 12);
  ctx.fillStyle = hexColor;
  ctx.fillRect(20, 26, 22, 8);

  // Exhibition header metadata
  ctx.font = '700 12px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = '#374151';
  ctx.textAlign = 'left';
  ctx.fillText('SHOWROOM · GALLERY', 52, 34);

  // Giant bold graphic room number (direct echo of #182 at Hangzhou)
  ctx.font = '700 58px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = '#111315';
  ctx.fillText(rank, 20, 96);

  // Vertical black rule + title block
  ctx.fillStyle = '#111315';
  ctx.fillRect(20, 114, 4, 52);

  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#111315';
  const words = title.toUpperCase().split(' ');
  const line1 = words.slice(0, 2).join(' ');
  const line2 = words.slice(2).join(' ');
  ctx.fillText(line1, 34, 134);
  if (line2) ctx.fillText(line2, 34, 158);

  // Divider hairline
  ctx.fillStyle = 'rgba(17, 19, 21, 0.16)';
  ctx.fillRect(20, 184, w - 40, 2);

  // Crisp micro-typographic curatorial caption lines
  const lines = [180, 150, 195, 130, 175, 110];
  lines.forEach((len, i) => {
    ctx.fillStyle = i < 2 ? 'rgba(17, 19, 21, 0.45)' : 'rgba(17, 19, 21, 0.24)';
    ctx.fillRect(20, 204 + i * 16, len, 4);
  });

  // Bottom index dots matching number of exhibits in this room
  for (let i = 0; i < projectCount; i++) {
    ctx.fillStyle = i === 0 ? hexColor : '#1f2937';
    ctx.fillRect(20 + i * 22, h - 38, 14, 5);
  }

  ctx.strokeStyle = 'rgba(17, 19, 21, 0.2)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorArcTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Swiss/Japanese museum floor brass/ink architectural arc inlays
  ctx.strokeStyle = 'rgba(17, 19, 21, 0.16)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.44, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(29, 78, 216, 0.22)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.415, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const major = i % 8 === 0;
    const r0 = size * (major ? 0.415 : 0.428);
    const r1 = size * 0.44;
    ctx.strokeStyle = major ? 'rgba(29, 78, 216, 0.48)' : 'rgba(17, 19, 21, 0.14)';
    ctx.lineWidth = major ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStoneFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Cool satin industrial polished concrete / grey mineral resin floor (Hangzhou / Komaba DNA)
  ctx.fillStyle = '#9aa0a8';
  ctx.fillRect(0, 0, size, size);

  // Subtle poured-concrete slab variation across a 2x2 expansion-joint grid
  const slabTones = [
    'rgba(255, 255, 255, 0.05)',
    'rgba(45, 52, 64, 0.06)',
    'rgba(75, 84, 96, 0.05)',
    'rgba(240, 244, 248, 0.04)',
  ];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      ctx.fillStyle = slabTones[row * 2 + col];
      ctx.fillRect(col * 256, row * 256, 256, 256);
    }
  }

  // Fine mineral concrete aggregate speckles
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 2800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.5;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(30, 36, 46, 0.07)' : 'rgba(240, 245, 252, 0.05)';
    ctx.fillRect(x, y, r, r);
  }

  // Crisp saw-cut industrial concrete expansion joints
  ctx.strokeStyle = 'rgba(34, 40, 50, 0.34)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 0.75);
  ctx.lineTo(size, 0.75);
  ctx.moveTo(0, 256);
  ctx.lineTo(size, 256);
  ctx.moveTo(0.75, 0);
  ctx.lineTo(0.75, size);
  ctx.moveTo(256, 0);
  ctx.lineTo(256, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(11, 11);
  return tex;
}

function createStoneRoughnessTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Honed semi-polished limestone slab surface (darker = glossier reflection in roughnessMap)
  ctx.fillStyle = '#5c5c5c';
  ctx.fillRect(0, 0, size, size);

  const slabShades = ['#545454', '#636363', '#5a5a5a', '#686868'];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      ctx.fillStyle = slabShades[row * 2 + col];
      ctx.fillRect(col * 256, row * 256, 256, 256);
    }
  }

  let seed = 8821;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 1800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Matte rough mortar joints (#e6e6e6 = ~0.9 roughness)
  ctx.strokeStyle = '#e8e8e8';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 1.5);
  ctx.lineTo(size, 1.5);
  ctx.moveTo(0, 256);
  ctx.lineTo(size, 256);
  ctx.moveTo(1.5, 0);
  ctx.lineTo(1.5, size);
  ctx.moveTo(256, 0);
  ctx.lineTo(256, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(11, 11);
  return tex;
}

function createSpotBeamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, 'rgba(235, 244, 255, 0.7)');
  grad.addColorStop(0.28, 'rgba(226, 238, 252, 0.32)');
  grad.addColorStop(0.75, 'rgba(220, 234, 250, 0.07)');
  grad.addColorStop(1.0, 'rgba(220, 234, 250, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDustMoteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0.0, 'rgba(240, 246, 255, 0.92)');
  grad.addColorStop(0.35, 'rgba(226, 236, 248, 0.38)');
  grad.addColorStop(1.0, 'rgba(226, 236, 248, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTechExhibitTexture(
  variant: 'climate' | 'rf' | 'robotics' | 'systems' | 'side-left' | 'side-right'
): THREE.CanvasTexture {
  const isWide = variant === 'side-left' || variant === 'side-right';
  const w = isWide ? 512 : 220;
  const h = isWide ? 360 : 420;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Archival architectural exhibition plate background
  ctx.fillStyle = '#f8f6f0';
  ctx.fillRect(0, 0, w, h);

  // Subtle millimeter engineering grid
  ctx.strokeStyle = 'rgba(29, 78, 216, 0.07)';
  ctx.lineWidth = 1;
  for (let x = 20; x < w; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 16);
    ctx.lineTo(x, h - 16);
    ctx.stroke();
  }
  for (let y = 20; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(w - 16, y);
    ctx.stroke();
  }

  // Crisp frame border
  ctx.strokeStyle = 'rgba(17, 19, 21, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  // Cobalt index header bar
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(24, 26, 36, 5);

  ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = '#111315';
  ctx.textAlign = 'left';

  const cx = w / 2;
  const cy = h * 0.5;

  if (variant === 'climate' || variant === 'side-left') {
    ctx.fillText(isWide ? 'EXHIBITION PLATE 01 · SYSTEMS & RF ARCHITECTURE' : 'FIG. 01 · ISOGSM', 24, 48);
    // Concentric globe/latitude blueprint
    const r = isWide ? 96 : 64;
    ctx.strokeStyle = 'rgba(17, 19, 21, 0.62)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy + 8, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = 'rgba(29, 78, 216, 0.38)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 8, r * (i / 3.4), r, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy + 8, r, r * (i / 3.4), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Telemetry callout crosshairs
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - r - 18, cy + 8);
    ctx.lineTo(cx + r + 18, cy + 8);
    ctx.moveTo(cx, cy + 8 - r - 18);
    ctx.lineTo(cx, cy + 8 + r + 18);
    ctx.stroke();
  } else if (variant === 'rf') {
    ctx.fillText('FIG. 02 · 144 MHZ', 24, 48);
    // Polar antenna radiation lobe diagram
    const r = 68;
    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = 'rgba(17, 19, 21, 0.2)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy + 10, (r * i) / 3, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += 0.05) {
      const gain = Math.pow(Math.abs(Math.cos(a * 0.5)), 2.2) * r + 10;
      const px = cx + Math.sin(a) * gain;
      const py = cy + 10 - Math.cos(a) * gain;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  } else if (variant === 'robotics' || variant === 'side-right') {
    ctx.fillText(isWide ? 'EXHIBITION PLATE 02 · MECHATRONICS & KINEMATICS' : 'FIG. 03 · 5-DOF', 24, 48);
    // Robotic kinematic joint & trajectory schematic
    ctx.strokeStyle = 'rgba(17, 19, 21, 0.72)';
    ctx.lineWidth = 2.2;
    const baseY = cy + (isWide ? 76 : 62);
    const pts = isWide
      ? [
          [cx - 110, baseY],
          [cx - 48, baseY - 76],
          [cx + 38, baseY - 122],
          [cx + 108, baseY - 66],
        ]
      : [
          [cx - 48, baseY],
          [cx - 16, baseY - 62],
          [cx + 28, baseY - 112],
          [cx + 52, baseY - 68],
        ];
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();
    pts.forEach(([px, py], i) => {
      ctx.fillStyle = i === pts.length - 1 ? '#1d4ed8' : '#f8f6f0';
      ctx.strokeStyle = '#111315';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    // Workspace arc
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(29, 78, 216, 0.52)';
    ctx.beginPath();
    ctx.arc(pts[0][0], pts[0][1], isWide ? 168 : 112, -Math.PI * 0.72, -0.05);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.fillText('FIG. 04 · SYSTEMS', 24, 48);
    // Modular architecture nodes
    const boxes = [
      [cx - 56, cy - 68, 112, 34],
      [cx - 64, cy - 8, 56, 36],
      [cx + 8, cy - 8, 56, 36],
      [cx - 46, cy + 56, 92, 34],
    ];
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 34);
    ctx.lineTo(cx, cy + 56);
    ctx.moveTo(cx - 36, cy + 10);
    ctx.lineTo(cx + 36, cy + 10);
    ctx.stroke();
    boxes.forEach(([bx, by, bw, bh], i) => {
      ctx.fillStyle = i === 0 ? 'rgba(29, 78, 216, 0.12)' : '#f8f6f0';
      ctx.strokeStyle = 'rgba(17, 19, 21, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);
    });
  }

  // Footer caption bars
  ctx.fillStyle = 'rgba(17, 19, 21, 0.55)';
  ctx.fillRect(24, h - 42, w * 0.42, 4);
  ctx.fillStyle = 'rgba(17, 19, 21, 0.25)';
  ctx.fillRect(24, h - 30, w * 0.66, 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorAOTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0.0, 'rgba(18, 16, 14, 0.42)');
  grad.addColorStop(0.35, 'rgba(18, 16, 14, 0.18)');
  grad.addColorStop(1.0, 'rgba(18, 16, 14, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAluminumTrussBeam(
  length: number,
  sectionSize: number,
  mat: THREE.Material
): THREE.Group {
  const truss = new THREE.Group();
  const half = sectionSize / 2;
  const chordR = 0.015;

  // 4 longitudinal extruded aluminum chord tubes along X
  ([-half, half] as const).forEach((cy) => {
    ([-half, half] as const).forEach((cz) => {
      const chord = new THREE.Mesh(
        new THREE.CylinderGeometry(chordR, chordR, length, 8),
        mat
      );
      chord.rotation.z = Math.PI / 2;
      chord.position.set(0, cy, cz);
      chord.castShadow = true;
      truss.add(chord);
    });
  });

  // Periodic vertical/diagonal industrial truss web bracing struts
  const bays = Math.max(4, Math.round(length / (sectionSize * 1.45)));
  const bayW = length / bays;
  const diagLen = Math.hypot(bayW, sectionSize);
  const diagAng = Math.atan2(sectionSize, bayW);

  for (let i = 0; i <= bays; i++) {
    const x = -length / 2 + i * bayW;
    ([-half, half] as const).forEach((cz) => {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, sectionSize, 6),
        mat
      );
      post.position.set(x, 0, cz);
      truss.add(post);
    });

    if (i < bays) {
      const midX = x + bayW / 2;
      const sign = i % 2 === 0 ? 1 : -1;
      ([-half, half] as const).forEach((cz) => {
        const diag = new THREE.Mesh(
          new THREE.CylinderGeometry(0.007, 0.007, diagLen, 6),
          mat
        );
        diag.position.set(midX, 0, cz);
        diag.rotation.z = Math.PI / 2 - sign * diagAng;
        truss.add(diag);
      });
    }
  }

  return truss;
}

function createJapaneseMaplePlanter(
  seedInit: number,
  concreteTex: THREE.Texture,
  stainlessMat: THREE.Material
): THREE.Group {
  const planter = new THREE.Group();

  let seed = seedInit;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Raw poured grey concrete monolithic planter with brushed stainless steel corner guards
  const concretePotMat = new THREE.MeshStandardMaterial({
    color: 0x878d96,
    map: concreteTex,
    roughness: 0.84,
    metalness: 0.06,
  });
  const gravelMat = new THREE.MeshStandardMaterial({
    color: 0xbac0c8,
    roughness: 0.94,
    metalness: 0.02,
  });
  const darkBaseMat = new THREE.MeshStandardMaterial({
    color: 0x1b2028,
    roughness: 0.6,
    metalness: 0.45,
  });
  const barkMat = new THREE.MeshStandardMaterial({
    color: 0x423836,
    roughness: 0.88,
    metalness: 0.02,
  });

  // Recessed dark steel shadow-gap toe-kick
  const toeKick = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.06, 0.64), darkBaseMat);
  toeKick.position.y = 0.03;
  planter.add(toeKick);

  // Monolithic raw concrete planter box
  const potBody = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.54, 0.74), concretePotMat);
  potBody.position.y = 0.33;
  potBody.castShadow = true;
  potBody.receiveShadow = true;
  planter.add(potBody);

  // Industrial brushed stainless-steel top collar rim
  const rimFrame = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.036, 0.78), stainlessMat);
  rimFrame.position.y = 0.615;
  rimFrame.castShadow = true;
  planter.add(rimFrame);

  // Pale grey Japanese Zen mineral gravel bed
  const gravel = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.032, 0.68), gravelMat);
  gravel.position.y = 0.618;
  planter.add(gravel);

  // Sculptural Japanese Red Maple (Acer palmatum / Momiji): graceful dark spreading pagoda branches
  const foliageAnchors: Array<{ pos: THREE.Vector3; spread: number }> = [];
  const branchConfigs = [
    {
      pts: [
        new THREE.Vector3(0.0, 0.62, 0.0),
        new THREE.Vector3(-0.08, 1.06, 0.05),
        new THREE.Vector3(0.06, 1.56, -0.04),
        new THREE.Vector3(-0.05, 2.08, 0.04),
        new THREE.Vector3(0.14, 2.34, 0.08),
      ],
      radius: 0.033,
      spread: 0.42,
    },
    {
      pts: [
        new THREE.Vector3(-0.03, 0.96, 0.02),
        new THREE.Vector3(-0.28, 1.24, -0.06),
        new THREE.Vector3(-0.56, 1.48, 0.04),
        new THREE.Vector3(-0.74, 1.56, 0.12),
      ],
      radius: 0.022,
      spread: 0.38,
    },
    {
      pts: [
        new THREE.Vector3(0.02, 1.18, -0.02),
        new THREE.Vector3(0.28, 1.44, 0.12),
        new THREE.Vector3(0.56, 1.66, 0.04),
        new THREE.Vector3(0.72, 1.72, -0.08),
      ],
      radius: 0.021,
      spread: 0.38,
    },
    {
      pts: [
        new THREE.Vector3(0.03, 1.48, -0.03),
        new THREE.Vector3(-0.22, 1.76, -0.22),
        new THREE.Vector3(-0.46, 1.94, -0.28),
      ],
      radius: 0.016,
      spread: 0.34,
    },
    {
      pts: [
        new THREE.Vector3(0.0, 1.66, 0.02),
        new THREE.Vector3(0.22, 1.92, 0.28),
        new THREE.Vector3(0.42, 2.08, 0.36),
      ],
      radius: 0.015,
      spread: 0.34,
    },
    {
      pts: [
        new THREE.Vector3(-0.04, 1.88, 0.02),
        new THREE.Vector3(-0.32, 2.12, 0.18),
        new THREE.Vector3(-0.5, 2.24, 0.22),
      ],
      radius: 0.013,
      spread: 0.32,
    },
  ];

  branchConfigs.forEach((cfg) => {
    const curve = new THREE.CatmullRomCurve3(cfg.pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 14, cfg.radius, 8, false);
    const branch = new THREE.Mesh(tubeGeo, barkMat);
    branch.castShadow = true;
    branch.receiveShadow = true;
    planter.add(branch);

    foliageAnchors.push({ pos: cfg.pts[cfg.pts.length - 1], spread: cfg.spread });
    foliageAnchors.push({ pos: curve.getPoint(0.7), spread: cfg.spread * 0.85 });
  });

  // Iconic 5-lobe stylized Momiji Japanese Maple leaf silhouette (1 InstancedMesh draw call, real shadows!)
  const mapleShape = new THREE.Shape();
  mapleShape.moveTo(0, 0);
  mapleShape.lineTo(-0.045, 0.022);
  mapleShape.lineTo(-0.022, 0.038);
  mapleShape.lineTo(-0.052, 0.072);
  mapleShape.lineTo(-0.016, 0.068);
  mapleShape.lineTo(0, 0.118);
  mapleShape.lineTo(0.016, 0.068);
  mapleShape.lineTo(0.052, 0.072);
  mapleShape.lineTo(0.022, 0.038);
  mapleShape.lineTo(0.045, 0.022);
  mapleShape.closePath();
  const leafGeo = new THREE.ShapeGeometry(mapleShape);

  const leafMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.58,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const leafCount = 340;
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  leaves.castShadow = true;
  leaves.receiveShadow = true;

  // Authentic deep Momiji crimson / burgundy / burnt-vermilion Japanese maple palette
  const palette = [
    new THREE.Color(0x8e2426), // Deep Momiji crimson
    new THREE.Color(0xa8322e), // Sunlit Japanese maple red
    new THREE.Color(0x6b1a1d), // Shadowed burgundy leaf
    new THREE.Color(0xbc4538), // Subtle vermilion highlight
  ];
  const dummy = new THREE.Object3D();

  for (let i = 0; i < leafCount; i++) {
    const anchor = foliageAnchors[i % foliageAnchors.length];
    // Horizontal layered canopy spread typical of Japanese Acer palmatum
    const r = 0.04 + Math.pow(rand(), 0.65) * anchor.spread;
    const theta = rand() * Math.PI * 2;
    dummy.position.set(
      anchor.pos.x + Math.cos(theta) * r,
      anchor.pos.y + (rand() - 0.42) * 0.18,
      anchor.pos.z + Math.sin(theta) * r
    );
    dummy.rotation.set(
      (rand() - 0.5) * 1.1 + 0.35,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 0.9
    );
    const s = 0.78 + rand() * 0.62;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    leaves.setColorAt(i, palette[Math.floor(rand() * palette.length)]);
  }
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  planter.add(leaves);

  return planter;
}

function createJapaneseBambooTrough(
  seedInit: number,
  concreteTex: THREE.Texture,
  stainlessMat: THREE.Material
): THREE.Group {
  const grove = new THREE.Group();

  let seed = seedInit;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const troughLen = 2.4;
  const troughMat = new THREE.MeshStandardMaterial({
    color: 0x7d838c,
    map: concreteTex,
    roughness: 0.85,
    metalness: 0.06,
  });
  const gravelMat = new THREE.MeshStandardMaterial({
    color: 0xb6bcc4,
    roughness: 0.94,
    metalness: 0.02,
  });
  const culmMat = new THREE.MeshStandardMaterial({
    color: 0x57754e,
    roughness: 0.44,
    metalness: 0.05,
  });
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0x3b5235,
    roughness: 0.62,
    metalness: 0.04,
  });

  // Slim linear architectural concrete & stainless trough
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, troughLen), troughMat);
  body.position.y = 0.21;
  body.castShadow = true;
  body.receiveShadow = true;
  grove.add(body);

  const rim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.028, troughLen + 0.04), stainlessMat);
  rim.position.y = 0.43;
  grove.add(rim);

  const bed = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, troughLen - 0.08), gravelMat);
  bed.position.y = 0.425;
  grove.add(bed);

  // Articulated vertical Moso Japanese bamboo culms with horizontal node rings
  const leafAnchors: THREE.Vector3[] = [];
  const culmCount = 11;
  for (let i = 0; i < culmCount; i++) {
    const cz = -troughLen / 2 + 0.22 + (i / (culmCount - 1)) * (troughLen - 0.44) + (rand() - 0.5) * 0.1;
    const cx = (rand() - 0.5) * 0.2;
    const h = 2.65 + rand() * 1.15;
    const r = 0.017 + rand() * 0.008;
    const tiltX = (rand() - 0.5) * 0.055;
    const tiltZ = (rand() - 0.5) * 0.055;

    const culmGroup = new THREE.Group();
    culmGroup.position.set(cx, 0.42, cz);
    culmGroup.rotation.set(tiltX, 0, tiltZ);

    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r, h, 8), culmMat);
    stalk.position.y = h / 2;
    stalk.castShadow = true;
    culmGroup.add(stalk);

    // Bamboo culm node rings every ~0.42m
    for (let ny = 0.36; ny < h - 0.15; ny += 0.42) {
      const nr = r * (1 - (ny / h) * 0.25) + 0.004;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(nr, 0.0045, 6, 12), nodeMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ny;
      culmGroup.add(ring);
    }

    grove.add(culmGroup);
    leafAnchors.push(new THREE.Vector3(cx, 0.42 + h * 0.68, cz));
    leafAnchors.push(new THREE.Vector3(cx, 0.42 + h * 0.88, cz));
    leafAnchors.push(new THREE.Vector3(cx, 0.42 + h, cz));
  }

  // Airy lance-shaped Moso bamboo leaves (1 InstancedMesh draw call)
  const bShape = new THREE.Shape();
  bShape.moveTo(0, 0);
  bShape.quadraticCurveTo(0.018, 0.06, 0, 0.17);
  bShape.quadraticCurveTo(-0.018, 0.06, 0, 0);
  const bLeafGeo = new THREE.ShapeGeometry(bShape, 4);
  const bLeafMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.55,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const bLeafCount = 220;
  const bLeaves = new THREE.InstancedMesh(bLeafGeo, bLeafMat, bLeafCount);
  bLeaves.castShadow = true;
  const bPalette = [
    new THREE.Color(0x4c6e46),
    new THREE.Color(0x618557),
    new THREE.Color(0x3a5736),
  ];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < bLeafCount; i++) {
    const a = leafAnchors[i % leafAnchors.length];
    const rad = 0.04 + rand() * 0.26;
    const ang = rand() * Math.PI * 2;
    dummy.position.set(
      a.x + Math.cos(ang) * rad,
      a.y + (rand() - 0.5) * 0.28,
      a.z + Math.sin(ang) * rad
    );
    dummy.rotation.set(
      0.55 + (rand() - 0.5) * 0.8,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 0.7
    );
    dummy.scale.setScalar(0.8 + rand() * 0.55);
    dummy.updateMatrix();
    bLeaves.setMatrixAt(i, dummy.matrix);
    bLeaves.setColorAt(i, bPalette[Math.floor(rand() * bPalette.length)]);
  }
  bLeaves.instanceMatrix.needsUpdate = true;
  if (bLeaves.instanceColor) bLeaves.instanceColor.needsUpdate = true;
  grove.add(bLeaves);

  return grove;
}

function buildAlcoveRoomPreview(
  portalId: string,
  group: THREE.Group,
  openingW: number,
  openingH: number,
  chamberDepth: number
): void {
  const backZ = -chamberDepth + 0.08;

  if (portalId === 'research-elec') {
    // Vertical brushed dark-slate & anodized aluminum architectural slats (UTokyo IIS lab echo)
    const slatMat = new THREE.MeshStandardMaterial({
      color: 0x333c4a,
      roughness: 0.42,
      metalness: 0.52,
    });
    for (let i = -3; i <= 3; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.065, openingH - 0.2, 0.07), slatMat);
      slat.position.set(i * 0.22, openingH / 2, backZ + 0.04);
      group.add(slat);
    }
    const topBar = new THREE.Mesh(
      new THREE.PlaneGeometry(openingW * 0.78, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55 })
    );
    topBar.rotation.x = Math.PI / 2;
    topBar.position.set(0, openingH - 0.08, -chamberDepth * 0.55);
    group.add(topBar);
  } else if (portalId === 'rf-telecom') {
    // Stylized matte-graphite miniature RF anechoic absorber pyramids visible behind glass
    const cols = 5;
    const rows = 7;
    const pyrGeo = new THREE.ConeGeometry(0.145, 0.26, 4);
    pyrGeo.rotateY(Math.PI / 4);
    pyrGeo.rotateX(Math.PI / 2);
    const pyrMat = new THREE.MeshStandardMaterial({
      color: 0x1a2234,
      roughness: 0.85,
      metalness: 0.16,
    });
    const pyrs = new THREE.InstancedMesh(pyrGeo, pyrMat, cols * rows);
    const dummy = new THREE.Object3D();
    let k = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dummy.position.set(
          (c - (cols - 1) / 2) * 0.31,
          0.38 + r * 0.41,
          backZ + 0.08
        );
        dummy.updateMatrix();
        pyrs.setMatrixAt(k++, dummy.matrix);
      }
    }
    pyrs.instanceMatrix.needsUpdate = true;
    group.add(pyrs);
  } else if (portalId === 'robotics') {
    // Twin miniature brushed-steel gantry columns + technical cobalt calibration stripe
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.32,
      metalness: 0.82,
    });
    [-0.64, 0.64].forEach((gx) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.12, openingH - 0.1, 0.16), steelMat);
      col.position.set(gx, openingH / 2, backZ + 0.1);
      group.add(col);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 0.16), steelMat);
    beam.position.set(0, openingH - 0.24, backZ + 0.1);
    group.add(beam);

    const calLine = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.025, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.62 })
    );
    calLine.position.set(0, 1.56, backZ + 0.03);
    group.add(calLine);
  } else {
    // Twin vertical studio softbox strips echoing the Product & Venture Studio
    const softboxMat = new THREE.MeshBasicMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.58,
    });
    [-0.62, 0.62].forEach((sx) => {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.18, openingH * 0.76), softboxMat);
      panel.position.set(sx, openingH * 0.52, backZ + 0.05);
      group.add(panel);
    });
  }
}

function createKomabaBirchBench(): THREE.Group {
  const bench = new THREE.Group();

  // Raw Scandinavian/Japanese birch plywood (signature Komaba Open Campus exhibition trestle table DNA)
  const birchMat = new THREE.MeshStandardMaterial({
    color: 0xd7c5a6,
    roughness: 0.62,
    metalness: 0.02,
  });
  const birchEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xbda782,
    roughness: 0.7,
    metalness: 0.02,
  });
  const steelClampMat = new THREE.MeshStandardMaterial({
    color: 0x20252e,
    roughness: 0.36,
    metalness: 0.74,
  });

  const benchLen = 1.66;
  const benchDepth = 0.44;
  // Thick raw birch-ply top plank
  const topPlank = new THREE.Mesh(new THREE.BoxGeometry(benchLen, 0.038, benchDepth), birchMat);
  topPlank.position.set(0, 0.45, 0);
  topPlank.castShadow = true;
  topPlank.receiveShadow = true;
  bench.add(topPlank);

  // Twin Komaba A-frame folding birch trestles
  [-benchLen / 2 + 0.24, benchLen / 2 - 0.24].forEach((tx) => {
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.038, benchDepth - 0.04), birchEdgeMat);
    topBar.position.set(tx, 0.41, 0);
    bench.add(topBar);

    ([-1, 1] as const).forEach((s) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.44, 0.042), birchMat);
      leg.position.set(tx, 0.21, s * 0.13);
      leg.rotation.x = s * -0.18;
      leg.castShadow = true;
      leg.receiveShadow = true;
      bench.add(leg);
    });

    // Horizontal trestle rung
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.028, 0.32), birchEdgeMat);
    rung.position.set(tx, 0.14, 0);
    bench.add(rung);

    // Matte black steel hinge bracket at trestle apex
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.022, 0.08), steelClampMat);
    hinge.position.set(tx, 0.425, 0);
    bench.add(hinge);
  });

  return bench;
}

function createGalleryWallTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Raw architectural poured grey concrete (Tadao Ando / IIS Komaba / Hangzhou exhibition grey)
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0.0, '#b5bac2');
  grad.addColorStop(0.55, '#a8aeb7');
  grad.addColorStop(1.0, '#989fa9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle horizontal concrete lift band variation
  ctx.fillStyle = 'rgba(255, 252, 245, 0.05)';
  ctx.fillRect(0, 0, width, height * 0.5);

  // Fine concrete mineral micro-grain
  let seed = 4209;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 3600; i++) {
    const x = rand() * width;
    const y = rand() * height;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(65, 62, 56, 0.055)' : 'rgba(255, 252, 245, 0.045)';
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // Architectural formwork panel seams (4 vertical panels + 1 mid horizontal joint)
  ctx.strokeStyle = 'rgba(68, 64, 58, 0.30)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    const x = i * 256 + 0.75;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();

    // Recessed tie-rod formwork cone dots (signature Japanese museum concrete detail)
    const dotXs = [i * 256 + 64, i * 256 + 192];
    const dotYs = [128, 384];
    dotXs.forEach((dx) => {
      dotYs.forEach((dy) => {
        ctx.fillStyle = 'rgba(62, 58, 52, 0.34)';
        ctx.beginPath();
        ctx.arc(dx, dy, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 250, 242, 0.38)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(dx - 0.6, dy - 0.6, 3.6, 0, Math.PI * 2);
        ctx.stroke();
      });
    });
  }

  // Mid horizontal formwork seam
  ctx.strokeStyle = 'rgba(68, 64, 58, 0.24)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, height * 0.5);
  ctx.lineTo(width, height * 0.5);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3.5, 1);
  return tex;
}

interface PortalRig {
  spec: DoorPortalSpec;
  group: THREE.Group;
  leftDoor: THREE.Group;
  rightDoor: THREE.Group;
  leftLeafMat: THREE.MeshPhysicalMaterial;
  rightLeafMat: THREE.MeshPhysicalMaterial;
  rimMat: THREE.MeshBasicMaterial;
  coveMat: THREE.MeshBasicMaterial;
  thresholdBarMat: THREE.MeshBasicMaterial;
  chamberGlowMat: THREE.MeshBasicMaterial;
  chamberLight: THREE.PointLight;
  modelFillLight: THREE.PointLight;
  trackSpot: THREE.SpotLight;
  trackLensMat: THREE.MeshBasicMaterial;
  spotBeamMat: THREE.MeshBasicMaterial;
  previewPivot: THREE.Group;
  previewHandle: HardwareUnitHandle;
  hitMesh: THREE.Mesh;
  worldCenter: THREE.Vector3;
  worldForward: THREE.Vector3;
  openProgress: number;
  hoverAmount: number;
}

const ShowroomDoorsHall: React.FC<ShowroomDoorsHallProps> = ({
  portals,
  lang,
  onEnterPortal,
  exitingFromPortalId = null,
  onExitComplete,
}) => {
  const isFr = lang === 'fr';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const hoveredIdRef = useRef<string | null>(null);
  const openingIdRef = useRef<string | null>(null);
  const openingStartRef = useRef<number>(0);
  const enterTriggeredRef = useRef<boolean>(false);
  const initialExitIdRef = useRef<string | null>(exitingFromPortalId);
  const exitingIdRef = useRef<string | null>(exitingFromPortalId);
  const exitingStartRef = useRef<number>(0);
  const onEnterPortalRef = useRef(onEnterPortal);
  onEnterPortalRef.current = onEnterPortal;
  const onExitCompleteRef = useRef(onExitComplete);
  onExitCompleteRef.current = onExitComplete;

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [exitingId, setExitingId] = useState<string | null>(exitingFromPortalId);
  const [projected, setProjected] = useState<ProjectedPortal[]>([]);

  const triggerOpenPortal = (portalId: string) => {
    if (openingIdRef.current || exitingIdRef.current) return;
    openingIdRef.current = portalId;
    openingStartRef.current = performance.now();
    enterTriggeredRef.current = false;
    setOpeningId(portalId);
    setHoveredId(portalId);
    hoveredIdRef.current = portalId;
  };

  // Keyboard navigation across the 4 doors (Left/Right + Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (openingIdRef.current || exitingIdRef.current) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const currentIdx = hoveredIdRef.current
        ? portals.findIndex((p) => p.id === hoveredIdRef.current)
        : -1;

      if (e.key === 'ArrowRight') {
        const next = portals[(currentIdx + 1) % portals.length];
        hoveredIdRef.current = next.id;
        setHoveredId(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          currentIdx <= 0 ? portals.length - 1 : currentIdx - 1;
        const prev = portals[prevIdx];
        hoveredIdRef.current = prev.id;
        setHoveredId(prev.id);
      } else if (e.key === 'Enter' && hoveredIdRef.current) {
        triggerOpenPortal(hoveredIdRef.current);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [portals]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 720;

    // Industrial Japanese contemporary exhibition atmosphere (Hangzhou VINCI × Komaba IIS × Kashiwa)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xb2b7bf);
    scene.fog = new THREE.FogExp2(0xb2b7bf, 0.019);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 70);
    const computeBaseCameraZ = (aspect: number) =>
      aspect < 1.48 ? 8.6 * (1.48 / Math.max(aspect, 0.72)) : 8.6;

    const baseCameraPos = new THREE.Vector3(0, 1.82, computeBaseCameraZ(width / height));
    const baseLookTarget = new THREE.Vector3(0, 1.72, -1.6);
    camera.position.copy(baseCameraPos);
    camera.lookAt(baseLookTarget);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Photorealistic procedural studio reflections (PMREM + RoomEnvironment, crisp on stainless & polycarbonate)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.46;

    // Crisp cool-daylight industrial gallery lighting with strong oblique skylight shadows
    const hemiLight = new THREE.HemisphereLight(0xeef4fa, 0x3b4048, 0.62);
    scene.add(hemiLight);

    const sunShaft = new THREE.DirectionalLight(0xf6f9fc, 2.75);
    sunShaft.position.set(6.8, 9.8, 5.4);
    sunShaft.target.position.set(-0.9, 0.0, -0.4);
    sunShaft.castShadow = true;
    sunShaft.shadow.mapSize.set(2048, 2048);
    sunShaft.shadow.bias = -0.00045;
    sunShaft.shadow.normalBias = 0.02;
    sunShaft.shadow.camera.near = 1.5;
    sunShaft.shadow.camera.far = 28;
    sunShaft.shadow.camera.left = -10;
    sunShaft.shadow.camera.right = 10;
    sunShaft.shadow.camera.top = 9;
    sunShaft.shadow.camera.bottom = -9;
    scene.add(sunShaft);
    scene.add(sunShaft.target);

    const overheadKey = new THREE.SpotLight(0xf0f6ff, 0.72, 28, Math.PI / 2.3, 0.78, 1.0);
    overheadKey.position.set(-1.8, 8.2, 5.4);
    overheadKey.target.position.set(0, 1.4, -1.6);
    scene.add(overheadKey);
    scene.add(overheadKey.target);

    const frontFill = new THREE.DirectionalLight(0xe2e8f0, 0.22);
    frontFill.position.set(-4.5, 3.6, 9.2);
    scene.add(frontFill);

    // I1 + D4. Satin polished concrete / epoxy gallery floor + dark charcoal perimeter + brushed aluminum expansion joints
    const stoneFloorTex = createStoneFloorTexture();
    const stoneRoughTex = createStoneRoughnessTexture();
    const floorAOTex = createFloorAOTexture();
    const polycarbTex = createPolycarbonateTexture();
    const floorGeo = new THREE.CircleGeometry(28, 84);
    const floorMat = new THREE.MeshPhysicalMaterial({
      color: 0xadb3bc,
      map: stoneFloorTex,
      roughnessMap: stoneRoughTex,
      bumpMap: stoneRoughTex,
      bumpScale: 0.014,
      roughness: 0.7,
      metalness: 0.08,
      clearcoat: 0.3,
      clearcoatRoughness: 0.3,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    const darkPerimeterStoneMat = new THREE.MeshPhysicalMaterial({
      color: 0x2c313a,
      roughnessMap: stoneRoughTex,
      roughness: 0.68,
      metalness: 0.1,
      clearcoat: 0.2,
      clearcoatRoughness: 0.38,
    });
    // Zero gold: pure brushed stainless steel & anodized galvanized aluminum throughout
    const stainlessMat = new THREE.MeshStandardMaterial({
      color: 0xcbd3dc,
      roughness: 0.24,
      metalness: 0.9,
    });
    const galvanizedMat = new THREE.MeshStandardMaterial({
      color: 0x9aa3ae,
      roughness: 0.36,
      metalness: 0.78,
    });

    // Left & right dark epoxy perimeter bands framing the central polished concrete exhibition floor
    ([-1, 1] as const).forEach((side) => {
      const borderBand = new THREE.Mesh(
        new THREE.PlaneGeometry(2.15, 13.5),
        darkPerimeterStoneMat
      );
      borderBand.rotation.x = -Math.PI / 2;
      borderBand.position.set(side * 4.92, 0.003, 3.4);
      borderBand.receiveShadow = true;
      scene.add(borderBand);

      // Flush brushed-aluminum expansion joint separating dark perimeter & concrete center
      const borderAlu = new THREE.Mesh(new THREE.PlaneGeometry(0.024, 13.5), stainlessMat);
      borderAlu.rotation.x = -Math.PI / 2;
      borderAlu.position.set(side * 3.84, 0.006, 3.4);
      scene.add(borderAlu);
    });

    // Subtle engraved architectural floor threshold arc aligned with the 4 portals
    const arcRadius = 11.0;
    const arcCenterZ = 9.0;
    const floorArcTex = createFloorArcTexture();
    const floorArcPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(arcRadius * 2.38, arcRadius * 2.38),
      new THREE.MeshBasicMaterial({
        map: floorArcTex,
        transparent: true,
        opacity: 0.74,
        depthWrite: false,
      })
    );
    floorArcPlane.rotation.x = -Math.PI / 2;
    floorArcPlane.position.set(0, 0.005, arcCenterZ);
    scene.add(floorArcPlane);

    // =========================================================================
    // I1 + I2. RAW CONCRETE ENCLOSURE, ALUMINUM TRUSSES, POLYCARBONATE PARTITIONS & CIRCULAR COLUMNS
    // =========================================================================
    const galleryWallTex = createGalleryWallTexture();
    const wallArchMat = new THREE.MeshStandardMaterial({
      color: 0xb6bbc3,
      map: galleryWallTex,
      roughness: 0.88,
      metalness: 0.05,
    });
    const pierArchMat = new THREE.MeshStandardMaterial({
      color: 0xaab0b8,
      map: galleryWallTex,
      roughness: 0.84,
      metalness: 0.06,
    });
    const shadowGapMat = new THREE.MeshStandardMaterial({
      color: 0x161a21,
      roughness: 0.7,
      metalness: 0.32,
    });
    const polycarbWallMat = new THREE.MeshPhysicalMaterial({
      color: 0xdce4ee,
      map: polycarbTex,
      roughness: 0.34,
      metalness: 0.08,
      transparent: true,
      opacity: 0.76,
      clearcoat: 0.68,
      clearcoatRoughness: 0.24,
    });
    const aoStripMat = new THREE.MeshBasicMaterial({
      map: floorAOTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });

    // Rear curved raw-concrete enclosure behind the recessed door wall
    const backdropWall = new THREE.Mesh(
      new THREE.CylinderGeometry(14.8, 14.8, 6.2, 56, 1, true, Math.PI * 0.62, Math.PI * 0.76),
      new THREE.MeshStandardMaterial({
        color: 0xadb2ba,
        map: galleryWallTex,
        roughness: 0.9,
        metalness: 0.04,
        side: THREE.BackSide,
      })
    );
    backdropWall.position.set(0, 3.1, arcCenterZ);
    backdropWall.receiveShadow = true;
    scene.add(backdropWall);

    // Continuous monumental upper raw-concrete frieze uniting all 4 bays & 5 piers
    const upperFrieze = new THREE.Mesh(
      new THREE.CylinderGeometry(
        arcRadius - 0.16,
        arcRadius - 0.16,
        0.96,
        56,
        1,
        true,
        Math.PI * 0.64,
        Math.PI * 0.72
      ),
      new THREE.MeshStandardMaterial({
        color: 0xaab0b8,
        map: galleryWallTex,
        roughness: 0.86,
        metalness: 0.05,
        side: THREE.BackSide,
      })
    );
    upperFrieze.position.set(0, 3.98, arcCenterZ);
    upperFrieze.receiveShadow = true;
    scene.add(upperFrieze);

    // Crisp recessed steel shadow-reveal strip along bottom of upper frieze
    const friezeReveal = new THREE.Mesh(
      new THREE.TorusGeometry(arcRadius - 0.19, 0.024, 8, 56, Math.PI * 0.64),
      shadowGapMat
    );
    friezeReveal.rotation.x = Math.PI / 2;
    friezeReveal.rotation.z = Math.PI * 1.18;
    friezeReveal.position.set(0, 3.52, arcCenterZ);
    scene.add(friezeReveal);

    const exhibitPanelBackMat = new THREE.MeshStandardMaterial({
      color: 0x161a21,
      roughness: 0.36,
      metalness: 0.65,
    });
    const disposableTextures: THREE.Texture[] = [
      stoneFloorTex,
      stoneRoughTex,
      floorAOTex,
      floorArcTex,
      galleryWallTex,
      polycarbTex,
    ];

    // Left & right perspective industrial walls: raw concrete + VINCI Hangzhou extruded aluminum trusses + polycarbonate sheets
    ([-1, 1] as const).forEach((side) => {
      const sideGroup = new THREE.Group();
      sideGroup.position.set(side * 5.65, 0, 3.9);
      sideGroup.rotation.y = side * -0.14;

      const wallLen = 11.4;
      const wallH = 4.52;
      const wallMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, wallH, wallLen), wallArchMat);
      wallMesh.position.set(side * 0.16, wallH / 2, 0);
      wallMesh.receiveShadow = true;
      sideGroup.add(wallMesh);

      // Soft contact AO shadow along floor edge
      const wallAO = new THREE.Mesh(new THREE.PlaneGeometry(wallLen, 1.05), aoStripMat);
      wallAO.rotation.x = -Math.PI / 2;
      wallAO.rotation.z = side === -1 ? -Math.PI / 2 : Math.PI / 2;
      wallAO.position.set(-side * 0.52, 0.004, 0);
      sideGroup.add(wallAO);

      // Dark steel recessed baseboard
      const baseGap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, wallLen), shadowGapMat);
      baseGap.position.set(-side * 0.01, 0.055, 0);
      sideGroup.add(baseGap);

      // I2. Exposed extruded-aluminum truss scaffolding & translucent fluted polycarbonate wall partitions (VINCI Hangzhou DNA)
      const polySheet = new THREE.Mesh(
        new THREE.BoxGeometry(0.036, 3.56, 8.2),
        polycarbWallMat
      );
      polySheet.position.set(-side * 0.18, 1.98, -0.4);
      sideGroup.add(polySheet);

      // Top & bottom horizontal aluminum truss headers clamping the polycarbonate partition
      [3.82, 0.2].forEach((ty) => {
        const horizTruss = createAluminumTrussBeam(8.6, 0.18, galvanizedMat);
        horizTruss.rotation.y = Math.PI / 2;
        horizTruss.position.set(-side * 0.24, ty, -0.4);
        sideGroup.add(horizTruss);
      });

      // Vertical aluminum truss scaffolding towers dividing the polycarbonate panels
      [-4.5, -1.75, 1.0, 3.75].forEach((tz) => {
        const vertTruss = createAluminumTrussBeam(4.36, 0.18, galvanizedMat);
        vertTruss.rotation.z = Math.PI / 2;
        vertTruss.position.set(-side * 0.24, 2.22, tz);
        sideGroup.add(vertTruss);
      });

      // Framed technical engineering schematic plate mounted on the polycarbonate truss wall (no photos)
      const sidePlateTex = createTechExhibitTexture(side === -1 ? 'side-left' : 'side-right');
      disposableTextures.push(sidePlateTex);
      const plateFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.24, 1.72), exhibitPanelBackMat);
      plateFrame.position.set(-side * 0.22, 1.96, -3.12);
      plateFrame.castShadow = true;
      sideGroup.add(plateFrame);

      const plateMat = new THREE.MeshStandardMaterial({
        map: sidePlateTex,
        emissive: new THREE.Color(0xf4f7fb),
        emissiveMap: sidePlateTex,
        emissiveIntensity: 0.14,
        roughness: 0.42,
        metalness: 0.04,
      });
      const plateFace = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 1.14), plateMat);
      plateFace.position.set(-side * 0.248, 1.96, -3.12);
      plateFace.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
      sideGroup.add(plateFace);

      scene.add(sideGroup);

      // I2. Iconic massive circular raw poured-concrete structural columns (exact echo of VINCI Hangzhou column!)
      const colGroup = new THREE.Group();
      colGroup.position.set(side * 5.05, 0, -0.42);
      const roundColumn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.39, 0.39, 4.65, 32),
        pierArchMat
      );
      roundColumn.position.y = 2.325;
      roundColumn.castShadow = true;
      roundColumn.receiveShadow = true;
      colGroup.add(roundColumn);

      const colSteelBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.41, 0.42, 0.1, 32),
        shadowGapMat
      );
      colSteelBase.position.y = 0.05;
      colGroup.add(colSteelBase);

      const colCapRing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.41, 0.41, 0.08, 32),
        galvanizedMat
      );
      colCapRing.position.y = 4.42;
      colGroup.add(colCapRing);
      scene.add(colGroup);
    });

    // =========================================================================
    // I3. INDUSTRIAL TECHNICAL CEILING (OPEN-WEB STEEL TRUSSES, GALVANIZED HVAC DUCTS & CABLE RIGS)
    // =========================================================================
    const ceilingY = 4.46;
    const ceilingGroup = new THREE.Group();
    const rawCeilingSlabMat = new THREE.MeshStandardMaterial({
      color: 0x767c85,
      roughness: 0.9,
      metalness: 0.06,
    });
    const darkSteelTrussMat = new THREE.MeshStandardMaterial({
      color: 0x262c36,
      roughness: 0.44,
      metalness: 0.72,
    });
    const diffuserMat = new THREE.MeshBasicMaterial({
      color: 0xeef5fc,
      transparent: true,
      opacity: 0.68,
    });

    // Dark raw concrete structural roof deck above trusses
    const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.22, 14.5), rawCeilingSlabMat);
    roofDeck.position.set(0, ceilingY + 0.56, 2.2);
    roofDeck.receiveShadow = true;
    ceilingGroup.add(roofDeck);

    // 3 linear industrial skylight daylight diffuser strips recessed between roof trusses
    [-2.1, 0, 2.1].forEach((sx) => {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 9.2), diffuserMat);
      strip.rotation.x = Math.PI / 2;
      strip.position.set(sx, ceilingY + 0.44, 1.8);
      ceilingGroup.add(strip);
    });

    // 6 exposed open-web steel structural roof trusses spanning left-to-right (casting crisp shadows!)
    for (let i = 0; i < 6; i++) {
      const tz = -1.6 + i * 1.45;
      const roofTruss = createAluminumTrussBeam(11.8, 0.28, darkSteelTrussMat);
      roofTruss.position.set(0, ceilingY + 0.14, tz);
      ceilingGroup.add(roofTruss);
    }

    // 2 exposed cylindrical galvanized-steel HVAC ventilation ducts running along left & right ceiling flanks
    ([-1, 1] as const).forEach((side) => {
      const duct = new THREE.Mesh(
        new THREE.CylinderGeometry(0.21, 0.21, 11.6, 24),
        galvanizedMat
      );
      duct.rotation.x = Math.PI / 2;
      duct.position.set(side * 3.78, ceilingY - 0.04, 2.2);
      duct.castShadow = true;
      ceilingGroup.add(duct);

      // Periodic galvanized flange collars & ceiling hanger rods along each HVAC duct
      for (let fz = -2.2; fz <= 6.2; fz += 1.68) {
        const flange = new THREE.Mesh(
          new THREE.TorusGeometry(0.222, 0.014, 8, 24),
          stainlessMat
        );
        flange.position.set(side * 3.78, ceilingY - 0.04, fz);
        ceilingGroup.add(flange);

        const hanger = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 0.44, 6),
          stainlessMat
        );
        hanger.position.set(side * 3.78, ceilingY + 0.22, fz);
        ceilingGroup.add(hanger);
      }
    });
    scene.add(ceilingGroup);

    // Curved dark-steel overhead spotlight track rail suspended by thin steel cables from roof trusses
    const trackRailRadius = arcRadius - 1.38;
    const trackRailY = 4.16;
    const trackRailMat = new THREE.MeshStandardMaterial({
      color: 0x181d25,
      roughness: 0.36,
      metalness: 0.76,
    });
    const trackRail = new THREE.Mesh(
      new THREE.TorusGeometry(trackRailRadius, 0.028, 10, 56, Math.PI * 0.46),
      trackRailMat
    );
    trackRail.rotation.x = Math.PI / 2;
    trackRail.rotation.z = Math.PI * 1.27;
    trackRail.position.set(0, trackRailY, arcCenterZ);
    scene.add(trackRail);

    // Thin vertical steel suspension cables dropping from trusses to the curved track rail
    [-0.56, -0.19, 0.19, 0.56].forEach((ang) => {
      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0045, 0.0045, 0.58, 6),
        stainlessMat
      );
      cable.position.set(
        Math.sin(ang) * trackRailRadius,
        trackRailY + 0.29,
        arcCenterZ - Math.cos(ang) * trackRailRadius
      );
      scene.add(cable);
    });

    // =========================================================================
    // I4 + B. KOMABA BIRCH TRESTLE BENCHES & JAPANESE TREES MIX (MOMIJI RED MAPLES + MOSO BAMBOO)
    // =========================================================================
    ([-1, 1] as const).forEach((side) => {
      // Komaba IIS raw birch-plywood trestle bench
      const bench = createKomabaBirchBench();
      bench.position.set(side * 4.28, 0, 2.45);
      bench.rotation.y = side * (Math.PI / 2 - 0.14);
      scene.add(bench);

      // Sculptural Japanese Red Maple (Acer palmatum / Momiji) flanking the circular concrete columns
      const maple = createJapaneseMaplePlanter(
        side === -1 ? 4109 : 7321,
        galleryWallTex,
        stainlessMat
      );
      maple.position.set(side * 4.46, 0, 0.68);
      maple.rotation.y = side * 0.48;
      scene.add(maple);

      // Architectural Japanese Moso Bamboo linear trough tucked along the translucent polycarbonate wall
      const bamboo = createJapaneseBambooTrough(
        side === -1 ? 2207 : 6613,
        galleryWallTex,
        stainlessMat
      );
      bamboo.position.set(side * 4.98, 0, 3.65);
      bamboo.rotation.y = side * -0.14;
      scene.add(bamboo);
    });

    // Foreground inlaid brushed-stainless floor compass medallion (zero gold!)
    const medallionZ = 2.55;
    const medallionRing = new THREE.Mesh(
      new THREE.RingGeometry(0.46, 0.505, 64),
      stainlessMat
    );
    medallionRing.rotation.x = -Math.PI / 2;
    medallionRing.position.set(0, 0.008, medallionZ);
    scene.add(medallionRing);

    const medallionInner = new THREE.Mesh(
      new THREE.RingGeometry(0.12, 0.145, 48),
      stainlessMat
    );
    medallionInner.rotation.x = -Math.PI / 2;
    medallionInner.position.set(0, 0.008, medallionZ);
    scene.add(medallionInner);

    // Subtle atmospheric dust motes catching skylight rays (tranquil spatial depth)
    const dustTex = createDustMoteTexture();
    disposableTextures.push(dustTex);
    const dustCount = 135;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustBaseY = new Float32Array(dustCount);
    const dustPhase = new Float32Array(dustCount);
    let dustSeed = 9001;
    const dustRand = () => {
      dustSeed = (dustSeed * 16807) % 2147483647;
      return (dustSeed - 1) / 2147483646;
    };
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (dustRand() - 0.5) * 9.8;
      const py = 0.65 + dustRand() * 3.5;
      dustPositions[i * 3 + 1] = py;
      dustBaseY[i] = py;
      dustPositions[i * 3 + 2] = -1.2 + dustRand() * 6.4;
      dustPhase[i] = dustRand() * Math.PI * 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      map: dustTex,
      color: 0xfff8e7,
      size: 0.048,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Shared refined architectural materials (matte ink monoliths + brushed titanium reveals + mineral glass)
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x171a21,
      roughness: 0.44,
      metalness: 0.28,
    });
    const outerTrimMat = new THREE.MeshStandardMaterial({
      color: 0x262d38,
      roughness: 0.34,
      metalness: 0.56,
    });
    const basaltStepMat = new THREE.MeshStandardMaterial({
      color: 0x1a1e26,
      roughness: 0.48,
      metalness: 0.22,
    });
    const chamberWallMat = new THREE.MeshStandardMaterial({
      color: 0x070c16,
      roughness: 0.88,
      metalness: 0.12,
    });
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.2,
      metalness: 0.88,
    });
    const stileMat = new THREE.MeshStandardMaterial({
      color: 0x1e2430,
      roughness: 0.38,
      metalness: 0.5,
    });
    const frostedGlassTex = createFrostedGlassTexture();
    const thresholdShadowTex = createThresholdShadowTexture();
    const spotBeamTex = createSpotBeamTexture();
    disposableTextures.push(frostedGlassTex, thresholdShadowTex, spotBeamTex);

    // Portal architectural dimensions
    const outerW = 2.02;
    const outerH = 3.5;
    const frameDepth = 0.46;
    const jambThick = 0.17;
    const lintelThick = 0.36;
    const openingW = outerW - jambThick * 2; // 1.68
    const openingH = outerH - lintelThick; // 3.14
    const leafW = openingW / 2 - 0.012; // 0.828
    const leafH = openingH - 0.02;

    const count = portals.length;
    const arcStep = count === 4 ? 0.23 : 0.28;
    const portalRigs: PortalRig[] = [];
    const hitMeshes: THREE.Mesh[] = [];

    // 5 Structural Architectural Concrete Piers framing the 4 recessed bays + backlit technical plates on inner piers
    const pierVariants: Array<'climate' | 'rf' | 'robotics' | 'systems'> = [
      'climate',
      'rf',
      'robotics',
      'systems',
    ];
    for (let p = 0; p <= count; p++) {
      const isOuter = p === 0 || p === count;
      const pierTheta = isOuter
        ? (p === 0 ? -(count / 2 + 0.08) : count / 2 + 0.08) * arcStep
        : (p - count / 2) * arcStep;
      const pierX = Math.sin(pierTheta) * arcRadius;
      const pierZ = arcCenterZ - Math.cos(pierTheta) * arcRadius;

      const pierGroup = new THREE.Group();
      pierGroup.position.set(pierX, 0, pierZ);
      pierGroup.rotation.y = -pierTheta;

      const pierW = isOuter ? 1.18 : 0.54;
      const pierD = isOuter ? 1.12 : 0.88;
      const pierH = 4.44;
      const pierBlock = new THREE.Mesh(
        new THREE.BoxGeometry(pierW, pierH, pierD),
        pierArchMat
      );
      pierBlock.position.set(0, pierH / 2, 0.14);
      pierBlock.castShadow = true;
      pierBlock.receiveShadow = true;
      pierGroup.add(pierBlock);

      // Dark shadow-gap recessed base + grounded AO shadow skirt along each concrete pier
      const pierBase = new THREE.Mesh(
        new THREE.BoxGeometry(pierW + 0.01, 0.1, pierD + 0.01),
        shadowGapMat
      );
      pierBase.position.set(0, 0.05, 0.14);
      pierGroup.add(pierBase);

      const pierAO = new THREE.Mesh(
        new THREE.PlaneGeometry(pierW + 0.55, 0.72),
        aoStripMat
      );
      pierAO.rotation.x = -Math.PI / 2;
      pierAO.position.set(0, 0.004, 0.14 + pierD / 2 + 0.34);
      pierGroup.add(pierAO);

      // Industrial brushed-aluminum floor bay-divider joint extending forward from each concrete pier
      if (!isOuter) {
        const bayDivider = new THREE.Mesh(new THREE.PlaneGeometry(0.016, 2.25), stainlessMat);
        bayDivider.rotation.x = -Math.PI / 2;
        bayDivider.position.set(0, 0.007, 0.14 + pierD / 2 + 1.15);
        pierGroup.add(bayDivider);
      }

      // Recessed backlit technical blueprint plaque mounted on the 3 inner piers between doors
      if (!isOuter) {
        const plaqueTex = createTechExhibitTexture(pierVariants[(p - 1) % pierVariants.length]);
        disposableTextures.push(plaqueTex);
        const pFrame = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.68, 0.024),
          exhibitPanelBackMat
        );
        pFrame.position.set(0, 1.88, 0.14 + pierD / 2 + 0.01);
        pierGroup.add(pFrame);

        const pFaceMat = new THREE.MeshStandardMaterial({
          map: plaqueTex,
          emissive: new THREE.Color(0xf8f6f0),
          emissiveMap: plaqueTex,
          emissiveIntensity: 0.14,
          roughness: 0.44,
          metalness: 0.04,
        });

        const pFace = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.64), pFaceMat);
        pFace.position.set(0, 1.88, 0.14 + pierD / 2 + 0.024);
        pierGroup.add(pFace);
      }

      scene.add(pierGroup);
    }

    portals.forEach((spec, idx) => {
      const theta = (idx - (count - 1) / 2) * arcStep;
      const px = Math.sin(theta) * arcRadius;
      const pz = arcCenterZ - Math.cos(theta) * arcRadius;

      const group = new THREE.Group();
      group.position.set(px, 0, pz);
      group.rotation.y = -theta; // Faces gently inward toward the viewer
      scene.add(group);

      const accentColor = new THREE.Color(spec.accentHex);

      // 1. Monumental Double-Rabbet Architectural Monolith Frame
      const leftJamb = new THREE.Mesh(
        new THREE.BoxGeometry(jambThick, outerH, frameDepth),
        frameMat
      );
      leftJamb.position.set(-(openingW / 2 + jambThick / 2), outerH / 2, 0);
      leftJamb.castShadow = true;
      leftJamb.receiveShadow = true;
      group.add(leftJamb);

      const rightJamb = new THREE.Mesh(
        new THREE.BoxGeometry(jambThick, outerH, frameDepth),
        frameMat
      );
      rightJamb.position.set(openingW / 2 + jambThick / 2, outerH / 2, 0);
      rightJamb.castShadow = true;
      rightJamb.receiveShadow = true;
      group.add(rightJamb);

      // I5. Brushed stainless-steel industrial inner reveal lining + recessed cool-white LED cove (zero gold!)
      const coveMat = new THREE.MeshBasicMaterial({
        color: 0xe2efff,
        transparent: true,
        opacity: 0.22,
      });
      [-1, 1].forEach((side) => {
        const inoxLining = new THREE.Mesh(
          new THREE.BoxGeometry(0.044, openingH + 0.01, frameDepth - 0.08),
          stainlessMat
        );
        inoxLining.position.set(side * (openingW / 2 - 0.012), openingH / 2 + 0.005, -0.01);
        inoxLining.receiveShadow = true;
        group.add(inoxLining);

        const steelEdge = new THREE.Mesh(
          new THREE.BoxGeometry(0.01, openingH + 0.01, 0.014),
          shadowGapMat
        );
        steelEdge.position.set(side * (openingW / 2 - 0.032), openingH / 2 + 0.005, frameDepth / 2 - 0.04);
        group.add(steelEdge);

        // Indirect cool-white LED cove strip recessed inside the steel frame rabbet
        const sideCove = new THREE.Mesh(
          new THREE.BoxGeometry(0.012, openingH - 0.08, 0.016),
          coveMat
        );
        sideCove.position.set(side * (openingW / 2 - 0.038), openingH / 2, -0.06);
        group.add(sideCove);
      });

      const inoxHeaderSoffit = new THREE.Mesh(
        new THREE.BoxGeometry(openingW - 0.02, 0.032, frameDepth - 0.08),
        stainlessMat
      );
      inoxHeaderSoffit.position.set(0, openingH - 0.005, -0.01);
      group.add(inoxHeaderSoffit);

      const topCove = new THREE.Mesh(
        new THREE.BoxGeometry(openingW - 0.08, 0.012, 0.016),
        coveMat
      );
      topCove.position.set(0, openingH - 0.024, -0.06);
      group.add(topCove);

      // I5. Industrial Polycarbonate Glazed Transom with anodized aluminum fins & machined aluminum index plaque
      const transomHeader = new THREE.Mesh(
        new THREE.BoxGeometry(outerW, 0.072, frameDepth + 0.04),
        frameMat
      );
      transomHeader.position.set(0, outerH - 0.036, 0.01);
      transomHeader.castShadow = true;
      group.add(transomHeader);

      const transomMullion = new THREE.Mesh(
        new THREE.BoxGeometry(openingW + 0.04, 0.056, frameDepth + 0.02),
        frameMat
      );
      transomMullion.position.set(0, openingH + 0.028, 0.01);
      transomMullion.castShadow = true;
      group.add(transomMullion);

      const transomGlassH = lintelThick - 0.12;
      const transomGlassY = openingH + 0.056 + transomGlassH / 2;
      const transomGlass = new THREE.Mesh(
        new THREE.BoxGeometry(openingW, transomGlassH, 0.026),
        new THREE.MeshPhysicalMaterial({
          color: 0x334155,
          map: polycarbTex,
          roughness: 0.28,
          metalness: 0.1,
          transparent: true,
          opacity: 0.66,
          clearcoat: 0.85,
          clearcoatRoughness: 0.14,
        })
      );
      transomGlass.position.set(0, transomGlassY, 0.04);
      group.add(transomGlass);

      // 5 slender vertical anodized-aluminum transom grille fins
      [-0.64, -0.34, 0, 0.34, 0.64].forEach((fx) => {
        const fin = new THREE.Mesh(
          new THREE.BoxGeometry(0.014, transomGlassH + 0.01, 0.058),
          stainlessMat
        );
        fin.position.set(fx, transomGlassY, 0.045);
        group.add(fin);
      });

      // Stepped architectural cornice cap
      const topCornice = new THREE.Mesh(
        new THREE.BoxGeometry(outerW + 0.08, 0.04, frameDepth + 0.1),
        outerTrimMat
      );
      topCornice.position.set(0, outerH + 0.02, 0.01);
      topCornice.castShadow = true;
      group.add(topCornice);

      // I5. Machined brushed-aluminum relief nameplate (01 / 02 / 03 / 04) + cobalt accent stripe
      const { map: aluIdxMap, bumpMap: aluIdxBump } = createMachinedAluminumIndexTexture(
        spec.rank,
        spec.accentHex
      );
      disposableTextures.push(aluIdxMap, aluIdxBump);
      const indexHousing = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.24, 0.032),
        frameMat
      );
      indexHousing.position.set(0, transomGlassY, frameDepth / 2 + 0.01);
      indexHousing.castShadow = true;
      group.add(indexHousing);

      const lintelPlaque = new THREE.Mesh(
        new THREE.PlaneGeometry(0.84, 0.225),
        new THREE.MeshStandardMaterial({
          map: aluIdxMap,
          bumpMap: aluIdxBump,
          bumpScale: 0.014,
          roughness: 0.3,
          metalness: 0.72,
        })
      );
      lintelPlaque.position.set(0, transomGlassY, frameDepth / 2 + 0.028);
      group.add(lintelPlaque);

      // I4. Standing VINCI #182-style white gallery placard on slender twin black steel floor-legs
      const standTex = createVinciStandPlacardTexture(
        spec.rank,
        spec.label.en,
        spec.projectCount,
        spec.accentHex
      );
      disposableTextures.push(standTex);
      const standGroup = new THREE.Group();
      standGroup.position.set(outerW / 2 + 0.16, 0, frameDepth / 2 + 0.56);
      standGroup.rotation.y = -0.12;

      const standSteelMat = new THREE.MeshStandardMaterial({
        color: 0x161920,
        roughness: 0.42,
        metalness: 0.72,
      });
      // Twin slender matte-black steel legs (direct visual echo of VINCI Hangzhou #182 placard!)
      [-0.08, 0.08].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.96, 8), standSteelMat);
        leg.position.set(lx, 0.48, 0);
        leg.castShadow = true;
        standGroup.add(leg);
      });
      const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.014, 0.16), standSteelMat);
      standBase.position.set(0, 0.007, 0);
      standBase.receiveShadow = true;
      standGroup.add(standBase);

      const boardBacking = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 0.012), standSteelMat);
      boardBacking.position.set(0, 0.96, 0.008);
      boardBacking.rotation.x = -0.14;
      boardBacking.castShadow = true;
      standGroup.add(boardBacking);

      const boardFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.31, 0.44),
        new THREE.MeshStandardMaterial({ map: standTex, roughness: 0.62, metalness: 0.02 })
      );
      boardFace.position.set(0, 0.96, 0.0155);
      boardFace.rotation.x = -0.14;
      standGroup.add(boardFace);
      group.add(standGroup);

      // Suspended cylindrical museum track-spotlight fixture visibly mounted on lowered rail
      const fixtureGroup = new THREE.Group();
      fixtureGroup.position.set(0, trackRailY, 1.38);
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, 0.28, 12),
        trackRailMat
      );
      stem.position.y = -0.14;
      fixtureGroup.add(stem);

      const headPivot = new THREE.Group();
      headPivot.position.set(0, -0.29, 0);
      headPivot.rotation.x = -0.46; // Tilts cleanly toward the door & interior vitrine
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.078, 0.28, 20),
        frameMat
      );
      barrel.rotation.x = Math.PI / 2;
      headPivot.add(barrel);

      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.072, 0.008, 10, 24),
        handleMat
      );
      collar.position.z = -0.138;
      headPivot.add(collar);

      const trackLensMat = new THREE.MeshBasicMaterial({
        color: 0xf0f6ff,
        transparent: true,
        opacity: 0.74,
      });
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.058, 20), trackLensMat);
      lens.position.z = -0.142;
      lens.rotation.y = Math.PI;
      headPivot.add(lens);

      // Soft cool-white volumetric light cone falling from spotlight lens onto the door & threshold
      const spotBeamMat = new THREE.MeshBasicMaterial({
        map: spotBeamTex,
        color: 0xe6f0ff,
        transparent: true,
        opacity: 0.075,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spotBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 1.15, 3.6, 28, 1, true),
        spotBeamMat
      );
      spotBeam.rotation.x = Math.PI / 2;
      spotBeam.position.z = -1.94;
      headPivot.add(spotBeam);

      fixtureGroup.add(headPivot);
      group.add(fixtureGroup);

      const trackSpot = new THREE.SpotLight(0xf2f7ff, 1.85, 9.2, Math.PI / 4.0, 0.68, 1.15);
      trackSpot.position.set(0, trackRailY - 0.34, 1.32);
      trackSpot.target.position.set(0, 1.55, -0.22);
      group.add(trackSpot);
      group.add(trackSpot.target);

      // Two-tier beveled dark-steel threshold step with brushed stainless leading-edge nosing
      const sillLower = new THREE.Mesh(
        new THREE.BoxGeometry(outerW + 0.34, 0.032, frameDepth + 0.56),
        basaltStepMat
      );
      sillLower.position.set(0, 0.016, 0.16);
      sillLower.receiveShadow = true;
      sillLower.castShadow = true;
      group.add(sillLower);

      const sill = new THREE.Mesh(
        new THREE.BoxGeometry(outerW + 0.18, 0.052, frameDepth + 0.3),
        outerTrimMat
      );
      sill.position.set(0, 0.026, 0.06);
      sill.receiveShadow = true;
      sill.castShadow = true;
      group.add(sill);

      const inoxNosing = new THREE.Mesh(
        new THREE.BoxGeometry(outerW + 0.34, 0.012, 0.022),
        stainlessMat
      );
      inoxNosing.position.set(0, 0.034, 0.16 + (frameDepth + 0.56) / 2 - 0.01);
      group.add(inoxNosing);

      // Inlaid floor brushed-stainless guide line radiating from foreground compass medallion to this door's threshold
      const startPt = new THREE.Vector3(0, 0.008, medallionZ);
      const endPt = new THREE.Vector3(px, 0.008, pz).addScaledVector(
        new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), -theta),
        0.72
      );
      const dirVec = new THREE.Vector3().subVectors(endPt, startPt);
      const totalLen = dirVec.length();
      const trimStart = 0.52;
      if (totalLen > trimStart + 0.2) {
        const lineLen = totalLen - trimStart;
        const unitDir = dirVec.clone().normalize();
        const midPt = startPt.clone().addScaledVector(unitDir, trimStart + lineLen / 2);
        const guideStrip = new THREE.Mesh(
          new THREE.PlaneGeometry(0.018, lineLen),
          stainlessMat
        );
        guideStrip.rotation.x = -Math.PI / 2;
        guideStrip.rotation.z = Math.atan2(-unitDir.x, -unitDir.z);
        guideStrip.position.set(midPt.x, 0.008, midPt.z);
        scene.add(guideStrip);
      }

      // Subtle grounded architectural contact shadow on the stone floor in front of the door
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(outerW * 1.45, 2.2),
        new THREE.MeshBasicMaterial({
          map: thresholdShadowTex,
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
        })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.set(0, 0.005, 0.55);
      group.add(shadowPlane);

      // 2. Refined Hairline Cobalt Architectural Rim (recessed cleanly inside reveal, zero harsh neon)
      const rimMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.28,
      });
      const rimThickness = 0.013;
      const rimZ = frameDepth / 2 - 0.02;

      const topRim = new THREE.Mesh(
        new THREE.BoxGeometry(openingW, rimThickness, 0.016),
        rimMat
      );
      topRim.position.set(0, openingH + rimThickness / 2, rimZ);
      group.add(topRim);

      const thresholdBarMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.45,
      });
      const bottomThresholdBar = new THREE.Mesh(
        new THREE.BoxGeometry(openingW * 0.94, 0.014, 0.026),
        thresholdBarMat
      );
      bottomThresholdBar.position.set(0, 0.052, frameDepth / 2 + 0.11);
      group.add(bottomThresholdBar);

      // 3. Contrasting Dark Studio Alcove Chamber behind the doors (makes the 3D miniature pop!)
      const chamberDepth = 2.05;
      const chamberBack = new THREE.Mesh(
        new THREE.BoxGeometry(outerW + 0.12, outerH + 0.08, 0.08),
        chamberWallMat
      );
      chamberBack.position.set(0, outerH / 2, -chamberDepth);
      group.add(chamberBack);

      const chamberLeft = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, outerH, chamberDepth),
        chamberWallMat
      );
      chamberLeft.position.set(-(outerW / 2), outerH / 2, -chamberDepth / 2);
      group.add(chamberLeft);

      const chamberRight = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, outerH, chamberDepth),
        chamberWallMat
      );
      chamberRight.position.set(outerW / 2, outerH / 2, -chamberDepth / 2);
      group.add(chamberRight);

      const chamberTop = new THREE.Mesh(
        new THREE.BoxGeometry(outerW, 0.08, chamberDepth),
        chamberWallMat
      );
      chamberTop.position.set(0, outerH, -chamberDepth / 2);
      group.add(chamberTop);

      const chamberFloor = new THREE.Mesh(
        new THREE.BoxGeometry(outerW, 0.05, chamberDepth),
        chamberWallMat
      );
      chamberFloor.position.set(0, 0.025, -chamberDepth / 2);
      group.add(chamberFloor);

      // Luminous studio back-wall halo inside the dark alcove
      const chamberGlowTex = createChamberGlowTexture(spec.accentHex);
      disposableTextures.push(chamberGlowTex);
      const chamberGlowMat = new THREE.MeshBasicMaterial({
        map: chamberGlowTex,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const chamberGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(openingW * 1.15, openingH * 1.05),
        chamberGlowMat
      );
      chamberGlow.position.set(0, openingH / 2, -chamberDepth + 0.06);
      group.add(chamberGlow);

      // P2. Room-specific architectural preview backdrop already glimpsed through the fluted glass!
      buildAlcoveRoomPreview(spec.id, group, openingW, openingH, chamberDepth);

      // P2. Real sculpted cylindrical museum pedestal supporting the 3D miniature inside the alcove
      const pedZ = -0.96;
      const pedBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.35, 0.82, 40),
        basaltStepMat
      );
      pedBase.position.set(0, 0.44, pedZ);
      pedBase.receiveShadow = true;
      group.add(pedBase);

      const pedCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.026, 40),
        stainlessMat
      );
      pedCollar.position.set(0, 0.86, pedZ);
      group.add(pedCollar);

      const pedTopCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.39, 0.38, 0.042, 40),
        outerTrimMat
      );
      pedTopCap.position.set(0, 0.895, pedZ);
      pedTopCap.receiveShadow = true;
      group.add(pedTopCap);

      // Luminous top halo ring around the museum pedestal cap
      const miniPedestalRing = new THREE.Mesh(
        new THREE.RingGeometry(0.35, 0.405, 48),
        new THREE.MeshBasicMaterial({
          color: accentColor,
          transparent: true,
          opacity: 0.56,
          side: THREE.DoubleSide,
        })
      );
      miniPedestalRing.rotation.x = -Math.PI / 2;
      miniPedestalRing.position.set(0, 0.919, pedZ);
      group.add(miniPedestalRing);

      // Chamber interior point lights (museum vitrine lighting)
      const chamberLight = new THREE.PointLight(accentColor, 1.9, 5.5, 1.35);
      chamberLight.position.set(0, 2.35, -0.78);
      group.add(chamberLight);

      const modelFillLight = new THREE.PointLight(0xffffff, 1.35, 4.2, 1.4);
      modelFillLight.position.set(0.35, 1.95, -0.4);
      group.add(modelFillLight);

      // Real flagship 3D miniature floating gently inside the doorway alcove
      const previewPivot = new THREE.Group();
      const previewCfg = MODEL_PREVIEW_SCALE[spec.coverModel] ?? {
        scale: 0.35,
        yOffset: 1.38,
        yaw: 0,
      };
      previewPivot.position.set(0, previewCfg.yOffset, -0.96);
      previewPivot.rotation.y = previewCfg.yaw;
      group.add(previewPivot);

      const previewModelGroup = new THREE.Group();
      previewModelGroup.scale.setScalar(previewCfg.scale);
      previewPivot.add(previewModelGroup);
      const previewHandle = buildHardwareUnit(spec.coverModel, previewModelGroup);

      // 4. Hinged Double Architectural Frosted Glass Doors with Sculpted Pull Handles
      const createDoorLeaf = (side: -1 | 1) => {
        const pivotGroup = new THREE.Group();
        pivotGroup.position.set(side * (openingW / 2), openingH / 2 + 0.02, 0.04);

        const leafMat = new THREE.MeshPhysicalMaterial({
          color: 0xe6ecf2,
          map: frostedGlassTex,
          roughness: 0.28,
          metalness: 0.08,
          transparent: true,
          opacity: 0.46,
          clearcoat: 0.85,
          clearcoatRoughness: 0.16,
        });

        const inwardX = -side * (leafW / 2 + 0.004);
        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(leafW, leafH, 0.042),
          leafMat
        );
        panel.position.set(inwardX, 0, 0);
        pivotGroup.add(panel);

        // Slim architectural aluminum perimeter stile & rails around glass leaf
        const meetingStile = new THREE.Mesh(
          new THREE.BoxGeometry(0.024, leafH, 0.052),
          stileMat
        );
        meetingStile.position.set(-side * (leafW - 0.008), 0, 0);
        pivotGroup.add(meetingStile);

        const topRail = new THREE.Mesh(
          new THREE.BoxGeometry(leafW, 0.032, 0.052),
          stileMat
        );
        topRail.position.set(inwardX, leafH / 2 - 0.016, 0);
        pivotGroup.add(topRail);

        const botRail = new THREE.Mesh(
          new THREE.BoxGeometry(leafW, 0.046, 0.052),
          stileMat
        );
        botRail.position.set(inwardX, -leafH / 2 + 0.023, 0);
        pivotGroup.add(botRail);

        // I5. Machined stainless-steel pivot hinges along the hinge axis (top & bottom)
        [-leafH / 2 + 0.16, leafH / 2 - 0.16].forEach((hy) => {
          const hingeBarrel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.017, 0.017, 0.095, 14),
            stainlessMat
          );
          hingeBarrel.position.set(-side * 0.008, hy, 0.032);
          pivotGroup.add(hingeBarrel);
        });

        // I5. Industrial tubular brushed stainless-steel pull handle with matte-black machined standoffs
        const handleX = -side * (leafW - 0.105);
        const handleBar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.014, 0.7, 16),
          stainlessMat
        );
        handleBar.position.set(handleX, -0.02, 0.072);
        pivotGroup.add(handleBar);

        const knurledGripSleeve = new THREE.Mesh(
          new THREE.CylinderGeometry(0.0165, 0.0165, 0.24, 18),
          outerTrimMat
        );
        knurledGripSleeve.position.set(handleX, -0.02, 0.072);
        pivotGroup.add(knurledGripSleeve);

        [-0.25, 0.25].forEach((hy) => {
          const standoff = new THREE.Mesh(
            new THREE.CylinderGeometry(0.011, 0.011, 0.056, 12),
            stileMat
          );
          standoff.rotation.x = Math.PI / 2;
          standoff.position.set(handleX, -0.02 + hy, 0.044);
          pivotGroup.add(standoff);
        });

        group.add(pivotGroup);
        return { leafGroup: pivotGroup, leafMat };
      };

      const { leafGroup: leftDoor, leafMat: leftLeafMat } = createDoorLeaf(-1);
      const { leafGroup: rightDoor, leafMat: rightLeafMat } = createDoorLeaf(1);

      // 5. Invisible raycast target covering the portal opening
      const hitMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(outerW, outerH),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.set(0, outerH / 2, frameDepth / 2 + 0.06);
      hitMesh.userData = { portalId: spec.id };
      group.add(hitMesh);
      hitMeshes.push(hitMesh);

      const worldCenter = new THREE.Vector3(px, 1.68, pz);
      const worldForward = new THREE.Vector3(0, 0, 1).applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        -theta
      );

      portalRigs.push({
        spec,
        group,
        leftDoor,
        rightDoor,
        leftLeafMat,
        rightLeafMat,
        rimMat,
        coveMat,
        thresholdBarMat,
        chamberGlowMat,
        chamberLight,
        modelFillLight,
        trackSpot,
        trackLensMat,
        spotBeamMat,
        previewPivot,
        previewHandle,
        hitMesh,
        worldCenter,
        worldForward,
        openProgress: 0,
        hoverAmount: 0,
      });
    });

    // Pointer hover + click raycasting (camera stays rock-solid with zero parallax sway)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdc.set(nx, ny);

      if (openingIdRef.current || exitingIdRef.current) return;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitId = hits.length > 0 ? (hits[0].object.userData.portalId as string) : null;

      if (hitId !== hoveredIdRef.current) {
        hoveredIdRef.current = hitId;
        setHoveredId(hitId);
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'default';
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      if (!openingIdRef.current && !exitingIdRef.current && hoveredIdRef.current !== null) {
        hoveredIdRef.current = null;
        setHoveredId(null);
        renderer.domElement.style.cursor = 'default';
      }
    };

    const onClick = (e: MouseEvent) => {
      if (openingIdRef.current || exitingIdRef.current) return;
      updatePointer(e.clientX, e.clientY);
      if (hoveredIdRef.current) {
        triggerOpenPortal(hoveredIdRef.current);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);

    let forceProjectNext = true;
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1280;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      baseCameraPos.z = computeBaseCameraZ(w / h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      forceProjectNext = true;
    };
    window.addEventListener('resize', onResize);
    const resizeObserver = new ResizeObserver(() => {
      onResize();
    });
    resizeObserver.observe(container);

    // Projection scratch vectors for crisp HTML door labels
    const projBottom = new THREE.Vector3();
    const projTop = new THREE.Vector3();
    const projLeft = new THREE.Vector3();
    const projRight = new THREE.Vector3();
    const camStartPos = new THREE.Vector3();
    const camStartLook = new THREE.Vector3();
    const exitStartPos = new THREE.Vector3();
    const exitStartLook = new THREE.Vector3();
    let capturedWalkStart = false;
    let globalDimAmount = 0;

    // Pre-configure reverse walk-back animation if returning from a Level 2 room
    const maxSwingRad = 1.48; // ~85 deg inward into the dark alcove
    const initialExitRig = initialExitIdRef.current
      ? portalRigs.find((r) => r.spec.id === initialExitIdRef.current) ?? null
      : null;

    if (initialExitRig) {
      exitingIdRef.current = initialExitRig.spec.id;
      exitingStartRef.current = performance.now();
      initialExitRig.openProgress = 1.0;
      initialExitRig.hoverAmount = 0.85;
      initialExitRig.leftDoor.rotation.y = maxSwingRad;
      initialExitRig.rightDoor.rotation.y = -maxSwingRad;
      initialExitRig.leftLeafMat.opacity = 0.18;
      initialExitRig.rightLeafMat.opacity = 0.18;

      exitStartPos
        .copy(initialExitRig.worldCenter)
        .addScaledVector(initialExitRig.worldForward, -0.35);
      exitStartPos.y = 1.62;
      exitStartLook
        .copy(initialExitRig.worldCenter)
        .addScaledVector(initialExitRig.worldForward, -2.4);
      exitStartLook.y = 1.56;

      camera.position.copy(exitStartPos);
      camera.lookAt(exitStartLook);
      if (veilRef.current) {
        veilRef.current.style.opacity = '1';
      }
    } else {
      exitingIdRef.current = null;
      if (veilRef.current) {
        veilRef.current.style.opacity = '0';
      }
    }

    let rafId = 0;
    const clock = new THREE.Clock();
    let lastProjectionTime = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const openingIdNow = openingIdRef.current;
      const exitingIdNow = exitingIdRef.current;
      const anyHovered = hoveredIdRef.current !== null && !exitingIdNow;
      const openingRig = openingIdNow
        ? portalRigs.find((r) => r.spec.id === openingIdNow) ?? null
        : null;
      const exitingRig = exitingIdNow
        ? portalRigs.find((r) => r.spec.id === exitingIdNow) ?? null
        : null;

      let exitRawT = 1;

      if (openingRig) {
        if (!capturedWalkStart) {
          camStartPos.copy(camera.position);
          camStartLook.copy(baseLookTarget);
          capturedWalkStart = true;
        }

        const totalMs = 820;
        const rawT = Math.min(1, (performance.now() - openingStartRef.current) / totalMs);
        const eased =
          rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

        const doorwayDest = openingRig.worldCenter
          .clone()
          .addScaledVector(openingRig.worldForward, -0.35);
        doorwayDest.y = 1.62;

        const lookDest = openingRig.worldCenter
          .clone()
          .addScaledVector(openingRig.worldForward, -2.4);
        lookDest.y = 1.56;

        camera.position.lerpVectors(camStartPos, doorwayDest, eased);
        const curLook = new THREE.Vector3().lerpVectors(
          camStartLook,
          lookDest,
          Math.min(1, eased * 1.15)
        );
        camera.lookAt(curLook);

        // Smooth dark studio veil right as we cross from the light hall into the dark showroom
        const fadeT = THREE.MathUtils.clamp((rawT - 0.65) / 0.32, 0, 1);
        if (veilRef.current) {
          veilRef.current.style.opacity = String(fadeT);
        }

        if (rawT >= 1 && !enterTriggeredRef.current) {
          enterTriggeredRef.current = true;
          onEnterPortalRef.current(openingRig.spec.id);
        }
      } else if (exitingRig) {
        capturedWalkStart = false;
        const totalExitMs = 680;
        exitRawT = Math.min(1, (performance.now() - exitingStartRef.current) / totalExitMs);
        const easedOut = 1 - Math.pow(1 - exitRawT, 3);

        camera.position.lerpVectors(exitStartPos, baseCameraPos, easedOut);
        const curLook = new THREE.Vector3().lerpVectors(
          exitStartLook,
          baseLookTarget,
          Math.min(1, easedOut * 1.1)
        );
        camera.lookAt(curLook);

        // Dark showroom veil lifts cleanly as we glide backward into the sunlit gallery
        const veilOpacity = THREE.MathUtils.clamp(1 - exitRawT / 0.38, 0, 1);
        if (veilRef.current) {
          veilRef.current.style.opacity = String(veilOpacity);
        }

        if (exitRawT >= 1) {
          exitingIdRef.current = null;
          setExitingId(null);
          if (veilRef.current) {
            veilRef.current.style.opacity = '0';
          }
          forceProjectNext = true;
          onExitCompleteRef.current?.();
        }
      } else {
        capturedWalkStart = false;
        // Rock-solid architectural camera (zero mouse-sway drift)
        camera.position.copy(baseCameraPos);
        camera.lookAt(baseLookTarget);
      }

      // Subtle museum gallery dimmer: ambient skylight softens ~18% while hovered door's spotlight rises
      const targetGlobalDim = anyHovered || openingRig ? 1 : 0;
      globalDimAmount += (targetGlobalDim - globalDimAmount) * Math.min(1, dt * 5.0);
      hemiLight.intensity = 0.62 * (1 - globalDimAmount * 0.18);
      sunShaft.intensity = 2.75 * (1 - globalDimAmount * 0.16);
      overheadKey.intensity = 0.72 * (1 - globalDimAmount * 0.18);

      // Tranquil drift on skylight dust motes
      const posAttr = dustGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < dustCount; i++) {
        posAttr.setY(i, dustBaseY[i] + Math.sin(elapsed * 0.35 + dustPhase[i]) * 0.08);
      }
      posAttr.needsUpdate = true;

      // Animate every door rig: generous 38% hover opening, 3D miniature advancing forward, focus dimming on inactive doors
      portalRigs.forEach((rig) => {
        const isHovered = hoveredIdRef.current === rig.spec.id && !exitingRig;
        const isOpening = openingIdNow === rig.spec.id;
        const isExitingDoor = exitingIdNow === rig.spec.id;
        const isDimmed = anyHovered && !isHovered && !isOpening;

        const targetHover = isHovered || isOpening ? 1 : 0;
        rig.hoverAmount += (targetHover - rig.hoverAmount) * Math.min(1, dt * 7.5);

        const targetOpen = isOpening
          ? 1.0
          : isExitingDoor
            ? exitRawT < 0.16
              ? 1.0
              : 0.0
            : isHovered
              ? 0.38
              : 0.0;
        const openSpeed = isOpening ? 7.8 : isExitingDoor ? 5.2 : 6.2;
        rig.openProgress += (targetOpen - rig.openProgress) * Math.min(1, dt * openSpeed);

        const swingAngle = rig.openProgress * maxSwingRad;
        rig.leftDoor.rotation.y = swingAngle;
        rig.rightDoor.rotation.y = -swingAngle;

        // Frosted mineral glass clears smoothly as the doors part
        const targetGlassOpacity = isOpening
          ? 0.18
          : isExitingDoor
            ? 0.18 + (1 - rig.openProgress) * 0.28
            : isDimmed
              ? 0.56
              : 0.46 - rig.hoverAmount * 0.22;
        rig.leftLeafMat.opacity += (targetGlassOpacity - rig.leftLeafMat.opacity) * Math.min(1, dt * 8);
        rig.rightLeafMat.opacity = rig.leftLeafMat.opacity;

        // Subtle focus lighting: active alcove, oak reveal cove, track spotlight & volumetric beam brighten
        const dimFactor = isDimmed ? 0.58 : 1.0;
        rig.rimMat.opacity = (0.24 + rig.hoverAmount * 0.68) * dimFactor;
        rig.coveMat.opacity = (0.18 + rig.hoverAmount * 0.68) * dimFactor;
        rig.thresholdBarMat.opacity = (0.4 + rig.hoverAmount * 0.58) * dimFactor;
        rig.chamberGlowMat.opacity = (0.42 + rig.hoverAmount * 0.38 + rig.openProgress * 0.22) * dimFactor;
        rig.chamberLight.intensity = (1.8 + rig.hoverAmount * 1.9 + rig.openProgress * 2.2) * dimFactor;
        rig.modelFillLight.intensity = (1.3 + rig.hoverAmount * 0.85) * dimFactor;
        rig.trackSpot.intensity = (1.85 + rig.hoverAmount * 2.35) * dimFactor;
        rig.trackLensMat.opacity = (0.68 + rig.hoverAmount * 0.32) * dimFactor;
        rig.spotBeamMat.opacity = (0.075 + rig.hoverAmount * 0.105) * dimFactor;

        // Calm architectural poise at rest; smooth rotation & reveal only on the hovered/opening door
        const cfg = MODEL_PREVIEW_SCALE[rig.spec.coverModel] ?? {
          scale: 0.35,
          yOffset: 1.38,
          yaw: 0,
        };
        if (isHovered || isOpening) {
          rig.previewPivot.rotation.y += dt * 0.65;
          rig.previewHandle.update(elapsed, dt);
        }
        rig.previewPivot.position.y = cfg.yOffset;
        const targetZ = -0.96 + rig.hoverAmount * 0.24;
        rig.previewPivot.position.z += (targetZ - rig.previewPivot.position.z) * Math.min(1, dt * 6);
      });

      renderer.render(scene, camera);

      // Update projected screen coordinates (% of viewport) for dark-ink floor labels
      if (!openingIdNow && !exitingIdNow && (forceProjectNext || elapsed - lastProjectionTime > 0.032)) {
        forceProjectNext = false;
        lastProjectionTime = elapsed;
        const nextProjected: ProjectedPortal[] = portalRigs.map((rig) => {
          rig.group.updateMatrixWorld();
          projBottom.set(0, -0.08, frameDepth / 2 + 0.14).applyMatrix4(rig.group.matrixWorld).project(camera);
          projTop.set(0, outerH, frameDepth / 2 + 0.06).applyMatrix4(rig.group.matrixWorld).project(camera);
          projLeft.set(-outerW / 2, outerH / 2, frameDepth / 2 + 0.06).applyMatrix4(rig.group.matrixWorld).project(camera);
          projRight.set(outerW / 2, outerH / 2, frameDepth / 2 + 0.06).applyMatrix4(rig.group.matrixWorld).project(camera);

          const xPct = ((projBottom.x + 1) / 2) * 100;
          const yPct = ((-projBottom.y + 1) / 2) * 100;
          const leftPct = ((projLeft.x + 1) / 2) * 100;
          const rightPct = ((projRight.x + 1) / 2) * 100;

          return {
            id: rig.spec.id,
            xPct,
            yPct,
            widthPct: Math.max(12, Math.abs(rightPct - leftPct)),
            visible: projBottom.z < 1,
          };
        });
        setProjected(nextProjected);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      portalRigs.forEach((rig) => rig.previewHandle.dispose());
      disposableTextures.forEach((tex) => tex.dispose());
      envRT.dispose();
      pmremGenerator.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [portals]);

  return (
    <div className="relative h-full w-full select-none overflow-hidden bg-[#B2B7BF]">
      {/* 3D WebGL Industrial Exhibition Gallery Canvas */}
      <div ref={mountRef} className="h-full w-full" />

      {/* Subtle optical edge vignette for cool concrete museum depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,_transparent_58%,_rgba(17,22,30,0.24)_100%)]"
      />

      {/* Crisp Dark-Ink Editorial Labels Projected onto Each Door Threshold */}
      {!openingId && !exitingId && (
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {projected.map((pos) => {
            if (!pos.visible) return null;
            const spec = portals.find((p) => p.id === pos.id);
            if (!spec) return null;
            const isHovered = hoveredId === spec.id;
            const isDimmed = hoveredId !== null && !isHovered;
            const previewList = spec.projectTitles.map((pt) => pt[lang]).join(' · ');

            return (
              <button
                key={spec.id}
                type="button"
                onMouseEnter={() => {
                  hoveredIdRef.current = spec.id;
                  setHoveredId(spec.id);
                }}
                onMouseLeave={() => {
                  if (hoveredIdRef.current === spec.id) {
                    hoveredIdRef.current = null;
                    setHoveredId(null);
                  }
                }}
                onFocus={() => {
                  hoveredIdRef.current = spec.id;
                  setHoveredId(spec.id);
                }}
                onClick={() => triggerOpenPortal(spec.id)}
                style={{
                  left: `${pos.xPct}%`,
                  top: `${pos.yPct}%`,
                  width: `${Math.min(pos.widthPct * 1.12, 24)}%`,
                  minWidth: '132px',
                  maxWidth: '264px',
                }}
                className={`pointer-events-auto absolute -translate-x-1/2 translate-y-2 rounded-xl px-2.5 py-2 text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600/60 ${
                  isDimmed ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <p className="font-display text-sm font-bold tracking-tight text-ink sm:text-[15px]">
                  {spec.label[lang]}
                </p>

                <p className="mt-0.5 font-mono text-[10px] font-medium tracking-[0.14em] text-ink/65 uppercase">
                  {spec.projectCount}{' '}
                  {isFr
                    ? spec.projectCount > 1
                      ? 'projets'
                      : 'projet'
                    : spec.projectCount > 1
                      ? 'projects'
                      : 'project'}
                </p>

                {previewList && (
                  <p
                    className={`mt-1 line-clamp-2 font-sans text-[11px] leading-snug text-ink/80 transition-all duration-300 ${
                      isHovered
                        ? 'max-h-12 translate-y-0 opacity-100'
                        : 'max-h-0 -translate-y-0.5 overflow-hidden opacity-0'
                    }`}
                  >
                    {previewList}
                  </p>
                )}

                <div
                  className={`mt-1.5 inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-paper uppercase transition-all duration-300 ${
                    isHovered
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-1 opacity-0'
                  }`}
                >
                  <span>{isFr ? 'Entrer' : 'Enter'}</span>
                  <ArrowRight className="h-3 w-3 text-sky-300" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Smooth Dark Threshold Veil Right as We Cross Into / Return From the Dark Showroom */}
      <div
        ref={veilRef}
        aria-hidden="true"
        style={{ opacity: exitingFromPortalId ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 z-40 bg-[#060910]"
      />
    </div>
  );
};

export default ShowroomDoorsHall;

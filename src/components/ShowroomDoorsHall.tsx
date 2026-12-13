import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight } from 'lucide-react';
import { buildHardwareUnit, type HardwareUnitHandle } from './HardwareModel3D';
import type { BilingualText, Model3dId } from '../types';

export interface DoorPortalSpec {
  id: string;
  rank: string;
  label: BilingualText;
  projectCount: number;
  coverModel: Model3dId;
  accentHex: string;
}

interface ShowroomDoorsHallProps {
  portals: DoorPortalSpec[];
  lang: 'en' | 'fr';
  onEnterPortal: (portalId: string) => void;
}

interface ProjectedPortal {
  id: string;
  xPct: number;
  yPct: number;
  widthPct: number;
  visible: boolean;
}

const MODEL_PREVIEW_SCALE: Record<Model3dId, { scale: number; yOffset: number; yaw: number }> = {
  moisture: { scale: 0.34, yOffset: 1.36, yaw: 0.28 },
  graves: { scale: 0.36, yOffset: 1.38, yaw: -0.32 },
  hand: { scale: 0.38, yOffset: 1.34, yaw: -0.2 },
  prospectia: { scale: 0.38, yOffset: 1.38, yaw: -0.22 },
  jrc: { scale: 0.36, yOffset: 1.36, yaw: -0.2 },
  hb9cv: { scale: 0.34, yOffset: 1.44, yaw: -0.4 },
  safe: { scale: 0.34, yOffset: 1.36, yaw: -0.2 },
  sumo: { scale: 0.36, yOffset: 1.34, yaw: -0.45 },
  hlweb: { scale: 0.36, yOffset: 1.36, yaw: -0.2 },
};

function createLightSpillTexture(hexColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const col = new THREE.Color(hexColor);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0.52)`);
  grad.addColorStop(0.22, `rgba(${r}, ${g}, ${b}, 0.22)`);
  grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, 0.05)`);
  grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0.0)`);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(54, 0);
  ctx.lineTo(202, 0);
  ctx.lineTo(256, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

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

  const grad = ctx.createRadialGradient(128, 250, 18, 128, 256, 230);
  grad.addColorStop(0.0, `rgba(${Math.min(255, r + 65)}, ${Math.min(255, g + 65)}, ${Math.min(255, b + 65)}, 0.58)`);
  grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.24)`);
  grad.addColorStop(1.0, 'rgba(6, 9, 16, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSmokedGlassTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Subtle architectural fluted/brushed vertical grain
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.5, '#090e1a');
  bg.addColorStop(1, '#060910');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 256);

  for (let x = 0; x < 128; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(148, 163, 184, 0.06)' : 'rgba(255, 255, 255, 0.02)';
    ctx.fillRect(x, 0, 1, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createLintelIndexTexture(rank: string, hexColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 64);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(22, 32);
  ctx.lineTo(86, 32);
  ctx.moveTo(170, 32);
  ctx.lineTo(234, 32);
  ctx.stroke();

  ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = hexColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(rank, 128, 33);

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

  // Subtle architectural gallery floor inlays
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.44, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.13)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.415, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const major = i % 8 === 0;
    const r0 = size * (major ? 0.415 : 0.428);
    const r1 = size * 0.44;
    ctx.strokeStyle = major ? 'rgba(125, 211, 252, 0.34)' : 'rgba(148, 163, 184, 0.14)';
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

interface PortalRig {
  spec: DoorPortalSpec;
  group: THREE.Group;
  leftDoor: THREE.Group;
  rightDoor: THREE.Group;
  leftLeafMat: THREE.MeshPhysicalMaterial;
  rightLeafMat: THREE.MeshPhysicalMaterial;
  rimMat: THREE.MeshBasicMaterial;
  seamMat: THREE.MeshBasicMaterial;
  spillMat: THREE.MeshBasicMaterial;
  chamberGlowMat: THREE.MeshBasicMaterial;
  chamberLight: THREE.PointLight;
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
}) => {
  const isFr = lang === 'fr';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const hoveredIdRef = useRef<string | null>(null);
  const openingIdRef = useRef<string | null>(null);
  const openingStartRef = useRef<number>(0);
  const enterTriggeredRef = useRef<boolean>(false);
  const onEnterPortalRef = useRef(onEnterPortal);
  onEnterPortalRef.current = onEnterPortal;

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [projected, setProjected] = useState<ProjectedPortal[]>([]);

  const triggerOpenPortal = (portalId: string) => {
    if (openingIdRef.current) return;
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
      if (openingIdRef.current) return;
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

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060910);
    scene.fog = new THREE.FogExp2(0x060910, 0.032);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 70);
    const computeBaseCameraZ = (aspect: number) =>
      aspect < 1.48 ? 8.6 * (1.48 / Math.max(aspect, 0.72)) : 8.6;

    const baseCameraPos = new THREE.Vector3(0, 1.84, computeBaseCameraZ(width / height));
    const baseLookTarget = new THREE.Vector3(0, 1.62, -1.6);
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
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Architectural gallery studio lighting — warm/cool museum grazing highlights so monoliths read crisply
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0b1220, 1.25));

    const overheadKey = new THREE.SpotLight(0xf8fafc, 4.6, 32, Math.PI / 2.2, 0.62, 0.9);
    overheadKey.position.set(0, 8.8, 5.2);
    overheadKey.target.position.set(0, 1.6, -1.6);
    overheadKey.castShadow = true;
    overheadKey.shadow.mapSize.set(1024, 1024);
    overheadKey.shadow.bias = -0.0004;
    scene.add(overheadKey);
    scene.add(overheadKey.target);

    const frontFill = new THREE.DirectionalLight(0xe2e8f0, 0.95);
    frontFill.position.set(0, 3.8, 9.5);
    scene.add(frontFill);

    const rimLeft = new THREE.DirectionalLight(0x38bdf8, 0.78);
    rimLeft.position.set(-9, 5.2, 4);
    scene.add(rimLeft);

    const rimRight = new THREE.DirectionalLight(0xa78bfa, 0.68);
    rimRight.position.set(9, 5.2, 4);
    scene.add(rimRight);

    // Architectural matte gallery floor
    const floorGeo = new THREE.CircleGeometry(28, 84);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0d1424,
      roughness: 0.74,
      metalness: 0.18,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle concentric floor threshold arc aligned with the 4 portals
    const arcRadius = 11.0;
    const arcCenterZ = 9.0;
    const floorArcTex = createFloorArcTexture();
    const floorArcPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(arcRadius * 2.38, arcRadius * 2.38),
      new THREE.MeshBasicMaterial({
        map: floorArcTex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    floorArcPlane.rotation.x = -Math.PI / 2;
    floorArcPlane.position.set(0, 0.008, arcCenterZ);
    scene.add(floorArcPlane);

    // Subtle dark architectural horizon backdrop ribs behind the portals
    const backdropCurveGeo = new THREE.CylinderGeometry(
      14.8,
      14.8,
      8.5,
      48,
      1,
      true,
      Math.PI * 0.68,
      Math.PI * 0.64
    );
    const backdropCurveMat = new THREE.MeshStandardMaterial({
      color: 0x09101d,
      roughness: 0.88,
      metalness: 0.12,
      side: THREE.BackSide,
    });
    const backdropWall = new THREE.Mesh(backdropCurveGeo, backdropCurveMat);
    backdropWall.position.set(0, 4.2, arcCenterZ);
    scene.add(backdropWall);

    // Shared architectural materials (brushed dark slate monoliths that catch gallery grazing light)
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.42,
      metalness: 0.56,
    });
    const outerTrimMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.35,
      metalness: 0.65,
    });
    const innerJambMat = new THREE.MeshStandardMaterial({
      color: 0x151f33,
      roughness: 0.52,
      metalness: 0.44,
    });
    const chamberWallMat = new THREE.MeshStandardMaterial({
      color: 0x070c16,
      roughness: 0.86,
      metalness: 0.12,
    });
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.22,
      metalness: 0.88,
    });
    const smokedGlassTex = createSmokedGlassTexture();

    // Portal architectural dimensions
    const outerW = 1.98;
    const outerH = 3.48;
    const frameDepth = 0.42;
    const jambThick = 0.16;
    const lintelThick = 0.34;
    const openingW = outerW - jambThick * 2; // 1.66
    const openingH = outerH - lintelThick; // 3.14
    const leafW = openingW / 2 - 0.012; // 0.818
    const leafH = openingH - 0.02;

    const count = portals.length;
    const arcStep = count === 4 ? 0.23 : 0.28;
    const portalRigs: PortalRig[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    const disposableTextures: THREE.Texture[] = [floorArcTex, smokedGlassTex];

    portals.forEach((spec, idx) => {
      const theta = (idx - (count - 1) / 2) * arcStep;
      const px = Math.sin(theta) * arcRadius;
      const pz = arcCenterZ - Math.cos(theta) * arcRadius;

      const group = new THREE.Group();
      group.position.set(px, 0, pz);
      group.rotation.y = -theta; // Faces gently inward toward the viewer
      scene.add(group);

      const accentColor = new THREE.Color(spec.accentHex);

      // 1. Monumental Outer Monolith Frame (Left jamb, Right jamb, Top lintel, Threshold sill)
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

      const topLintel = new THREE.Mesh(
        new THREE.BoxGeometry(outerW, lintelThick, frameDepth + 0.04),
        frameMat
      );
      topLintel.position.set(0, outerH - lintelThick / 2, 0.01);
      topLintel.castShadow = true;
      group.add(topLintel);

      // Crisp engraved index plaque on the lintel (01 / 02 / 03 / 04)
      const lintelTex = createLintelIndexTexture(spec.rank, spec.accentHex);
      disposableTextures.push(lintelTex);
      const lintelPlaque = new THREE.Mesh(
        new THREE.PlaneGeometry(1.02, 0.25),
        new THREE.MeshBasicMaterial({
          map: lintelTex,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
        })
      );
      lintelPlaque.position.set(0, outerH - lintelThick / 2, frameDepth / 2 + 0.032);
      group.add(lintelPlaque);

      // Crisp outer metallic cornice cap so every monolith arch stands out cleanly against the dark hall
      const topCornice = new THREE.Mesh(
        new THREE.BoxGeometry(outerW + 0.06, 0.032, frameDepth + 0.08),
        outerTrimMat
      );
      topCornice.position.set(0, outerH + 0.016, 0.01);
      group.add(topCornice);

      // Floor threshold plinth + glowing accent threshold strip
      const sill = new THREE.Mesh(
        new THREE.BoxGeometry(outerW + 0.16, 0.05, frameDepth + 0.22),
        frameMat
      );
      sill.position.set(0, 0.025, 0.05);
      sill.receiveShadow = true;
      group.add(sill);

      // 2. Hairline Architectural Perimeter LED Rim (Top + Left + Right + Floor Threshold inside the arch)
      const rimMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.38,
      });
      const rimThickness = 0.016;
      const rimZ = frameDepth / 2 - 0.01;

      const topRim = new THREE.Mesh(
        new THREE.BoxGeometry(openingW + 0.01, rimThickness, 0.018),
        rimMat
      );
      topRim.position.set(0, openingH + rimThickness / 2, rimZ);
      group.add(topRim);

      const leftRim = new THREE.Mesh(
        new THREE.BoxGeometry(rimThickness, openingH, 0.018),
        rimMat
      );
      leftRim.position.set(-(openingW / 2 + rimThickness / 2), openingH / 2, rimZ);
      group.add(leftRim);

      const rightRim = new THREE.Mesh(
        new THREE.BoxGeometry(rimThickness, openingH, 0.018),
        rimMat
      );
      rightRim.position.set(openingW / 2 + rimThickness / 2, openingH / 2, rimZ);
      group.add(rightRim);

      const bottomThresholdBar = new THREE.Mesh(
        new THREE.BoxGeometry(openingW, 0.014, 0.026),
        rimMat
      );
      bottomThresholdBar.position.set(0, 0.055, frameDepth / 2 + 0.08);
      group.add(bottomThresholdBar);

      // 3. Recessed Illuminated Showroom Chamber behind the doors
      const chamberDepth = 2.0;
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

      // Luminous back-wall halo inside the chamber
      const chamberGlowTex = createChamberGlowTexture(spec.accentHex);
      disposableTextures.push(chamberGlowTex);
      const chamberGlowMat = new THREE.MeshBasicMaterial({
        map: chamberGlowTex,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const chamberGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(openingW * 1.15, openingH * 1.05),
        chamberGlowMat
      );
      chamberGlow.position.set(0, openingH / 2, -chamberDepth + 0.06);
      group.add(chamberGlow);

      // Subtle glowing mini-pedestal ring inside the chamber
      const miniPedestalRing = new THREE.Mesh(
        new THREE.RingGeometry(0.36, 0.44, 48),
        new THREE.MeshBasicMaterial({
          color: accentColor,
          transparent: true,
          opacity: 0.34,
          side: THREE.DoubleSide,
        })
      );
      miniPedestalRing.rotation.x = -Math.PI / 2;
      miniPedestalRing.position.set(0, 0.08, -0.96);
      group.add(miniPedestalRing);

      // Chamber interior point light (illuminates the preview model & spills out when doors part)
      const chamberLight = new THREE.PointLight(accentColor, 1.85, 5.5, 1.35);
      chamberLight.position.set(0, 2.35, -0.78);
      group.add(chamberLight);

      // Soft neutral white miniature fill so hardware details gleam cleanly through the smoked glass
      const modelFillLight = new THREE.PointLight(0xf8fafc, 0.95, 3.8, 1.5);
      modelFillLight.position.set(0.35, 1.9, -0.45);
      group.add(modelFillLight);

      // Real flagship 3D miniature floating gently inside the doorway chamber
      const previewPivot = new THREE.Group();
      const previewCfg = MODEL_PREVIEW_SCALE[spec.coverModel] ?? {
        scale: 0.35,
        yOffset: 1.36,
        yaw: 0,
      };
      previewPivot.position.set(0, previewCfg.yOffset, -0.96);
      previewPivot.rotation.y = previewCfg.yaw;
      group.add(previewPivot);

      const previewModelGroup = new THREE.Group();
      previewModelGroup.scale.setScalar(previewCfg.scale);
      previewPivot.add(previewModelGroup);
      const previewHandle = buildHardwareUnit(spec.coverModel, previewModelGroup);

      // 4. Hinged Double Architectural Doors (swing inward into the chamber without clipping adjacent portals)
      const createDoorLeaf = (side: -1 | 1) => {
        const pivotGroup = new THREE.Group();
        // Hinge positioned cleanly on the left (-openingW/2) or right (+openingW/2) inner jamb
        pivotGroup.position.set(side * (openingW / 2), openingH / 2 + 0.02, 0.03);

        const leafMat = new THREE.MeshPhysicalMaterial({
          color: 0x0d1526,
          map: smokedGlassTex,
          roughness: 0.24,
          metalness: 0.34,
          transparent: true,
          opacity: 0.68,
          clearcoat: 0.55,
          clearcoatRoughness: 0.2,
        });

        const inwardX = -side * (leafW / 2 + 0.004);
        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(leafW, leafH, 0.055),
          leafMat
        );
        panel.position.set(inwardX, 0, 0);
        pivotGroup.add(panel);

        // Sleek brushed metallic vertical pull handle near the meeting seam
        const handle = new THREE.Mesh(
          new THREE.BoxGeometry(0.018, 0.56, 0.032),
          handleMat
        );
        handle.position.set(-side * (leafW - 0.095), -0.04, 0.042);
        pivotGroup.add(handle);

        // Inner meeting stile trim
        const edgeTrim = new THREE.Mesh(
          new THREE.BoxGeometry(0.014, leafH, 0.062),
          innerJambMat
        );
        edgeTrim.position.set(-side * (leafW - 0.004), 0, 0);
        pivotGroup.add(edgeTrim);

        group.add(pivotGroup);
        return { leafGroup: pivotGroup, leafMat };
      };

      const { leafGroup: leftDoor, leafMat: leftLeafMat } = createDoorLeaf(-1);
      const { leafGroup: rightDoor, leafMat: rightLeafMat } = createDoorLeaf(1);

      // Subtle central vertical seam glow between the two closed leaves
      const seamMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const centerSeam = new THREE.Mesh(
        new THREE.PlaneGeometry(0.016, leafH * 0.94),
        seamMat
      );
      centerSeam.position.set(0, openingH / 2 + 0.02, 0.064);
      group.add(centerSeam);

      // 5. Volumetric floor light spill trapezoid in front of each door
      const spillTex = createLightSpillTexture(spec.accentHex);
      disposableTextures.push(spillTex);
      const spillMat = new THREE.MeshBasicMaterial({
        map: spillTex,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spillPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(openingW * 1.38, 3.6),
        spillMat
      );
      spillPlane.rotation.x = -Math.PI / 2;
      spillPlane.position.set(0, 0.012, 1.88);
      group.add(spillPlane);

      // 6. Invisible raycast target covering the portal opening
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
        seamMat,
        spillMat,
        chamberGlowMat,
        chamberLight,
        previewPivot,
        previewHandle,
        hitMesh,
        worldCenter,
        worldForward,
        openProgress: 0,
        hoverAmount: 0,
      });
    });

    // Pointer hover + parallax + click raycasting
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const targetParallax = { x: 0, y: 0 };
    const currentParallax = { x: 0, y: 0 };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdc.set(nx, ny);
      targetParallax.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetParallax.y = THREE.MathUtils.clamp(ny, -1, 1);

      if (openingIdRef.current) return;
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
      targetParallax.x = 0;
      targetParallax.y = 0;
      if (!openingIdRef.current && hoveredIdRef.current !== null) {
        hoveredIdRef.current = null;
        setHoveredId(null);
        renderer.domElement.style.cursor = 'default';
      }
    };

    const onClick = (e: MouseEvent) => {
      if (openingIdRef.current) return;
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
    let capturedWalkStart = false;

    let rafId = 0;
    const clock = new THREE.Clock();
    let lastProjectionTime = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth mouse parallax in idle state
      currentParallax.x += (targetParallax.x - currentParallax.x) * Math.min(1, dt * 4.5);
      currentParallax.y += (targetParallax.y - currentParallax.y) * Math.min(1, dt * 4.5);

      const openingIdNow = openingIdRef.current;
      const openingRig = openingIdNow
        ? portalRigs.find((r) => r.spec.id === openingIdNow) ?? null
        : null;

      if (openingRig) {
        if (!capturedWalkStart) {
          camStartPos.copy(camera.position);
          camStartLook.copy(baseLookTarget);
          capturedWalkStart = true;
        }

        const totalMs = 820;
        const rawT = Math.min(1, (performance.now() - openingStartRef.current) / totalMs);
        // Smooth architectural ease-in-out
        const eased =
          rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

        // Target camera walks directly into and slightly through the open doorway
        const doorwayDest = openingRig.worldCenter
          .clone()
          .addScaledVector(openingRig.worldForward, -0.35);
        doorwayDest.y = 1.62;

        const lookDest = openingRig.worldCenter
          .clone()
          .addScaledVector(openingRig.worldForward, -2.4);
        lookDest.y = 1.56;

        camera.position.lerpVectors(camStartPos, doorwayDest, eased);
        const curLook = new THREE.Vector3().lerpVectors(camStartLook, lookDest, Math.min(1, eased * 1.15));
        camera.lookAt(curLook);

        // Smooth dark studio veil right as we cross the threshold (last 28% of walkthrough)
        const fadeT = THREE.MathUtils.clamp((rawT - 0.68) / 0.30, 0, 1);
        if (veilRef.current) {
          veilRef.current.style.opacity = String(fadeT);
        }

        if (rawT >= 1 && !enterTriggeredRef.current) {
          enterTriggeredRef.current = true;
          onEnterPortalRef.current(openingRig.spec.id);
        }
      } else {
        capturedWalkStart = false;
        const targetCamX = currentParallax.x * 0.62;
        const targetCamY = baseCameraPos.y + currentParallax.y * 0.18;
        camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 5);
        camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 5);
        camera.position.z += (baseCameraPos.z - camera.position.z) * Math.min(1, dt * 5);
        camera.lookAt(
          baseLookTarget.x + currentParallax.x * 0.25,
          baseLookTarget.y + currentParallax.y * 0.08,
          baseLookTarget.z
        );
      }

      // Animate every door rig (inward swing on hover, wide open on walkthrough, flagship 3D preview inside)
      const maxSwingRad = 1.46; // ~84 deg inward into the chamber
      portalRigs.forEach((rig, idx) => {
        const isHovered = hoveredIdRef.current === rig.spec.id;
        const isOpening = openingIdNow === rig.spec.id;

        const targetHover = isHovered || isOpening ? 1 : 0;
        rig.hoverAmount += (targetHover - rig.hoverAmount) * Math.min(1, dt * 7.5);

        const targetOpen = isOpening ? 1.0 : isHovered ? 0.24 : 0.0;
        const openSpeed = isOpening ? 7.8 : 6.0;
        rig.openProgress += (targetOpen - rig.openProgress) * Math.min(1, dt * openSpeed);

        const swingAngle = rig.openProgress * maxSwingRad;
        rig.leftDoor.rotation.y = swingAngle;
        rig.rightDoor.rotation.y = -swingAngle;

        // Slightly more translucent glass when hovered so the 3D silhouette gleams through
        const targetGlassOpacity = isOpening ? 0.32 : 0.68 - rig.hoverAmount * 0.24;
        rig.leftLeafMat.opacity += (targetGlassOpacity - rig.leftLeafMat.opacity) * Math.min(1, dt * 8);
        rig.rightLeafMat.opacity = rig.leftLeafMat.opacity;

        // Perimeter rim light, seam glow, floor light spill & interior chamber light
        rig.rimMat.opacity = 0.36 + rig.hoverAmount * 0.58 + (isOpening ? 0.06 : 0);
        rig.seamMat.opacity = Math.max(0, (0.34 + rig.hoverAmount * 0.42) * (1 - rig.openProgress * 2.2));
        rig.spillMat.opacity = 0.32 + rig.hoverAmount * 0.44 + rig.openProgress * 0.35;
        rig.chamberGlowMat.opacity = 0.48 + rig.hoverAmount * 0.34 + rig.openProgress * 0.34;
        rig.chamberLight.intensity = 1.85 + rig.hoverAmount * 1.75 + rig.openProgress * 2.4;

        // Gentle flagship 3D silhouette rotation & bob inside the chamber
        const cfg = MODEL_PREVIEW_SCALE[rig.spec.coverModel] ?? {
          scale: 0.35,
          yOffset: 1.36,
          yaw: 0,
        };
        rig.previewPivot.rotation.y += dt * (isHovered || isOpening ? 0.68 : 0.22);
        rig.previewPivot.position.y =
          cfg.yOffset + Math.sin(elapsed * 1.5 + idx * 1.4) * 0.035;
        rig.previewHandle.update(elapsed, dt);
      });

      renderer.render(scene, camera);

      // Update projected screen coordinates (% of viewport) so labels stay locked through any resize
      if (!openingIdNow && (forceProjectNext || elapsed - lastProjectionTime > 0.032)) {
        forceProjectNext = false;
        lastProjectionTime = elapsed;
        const nextProjected: ProjectedPortal[] = portalRigs.map((rig) => {
          rig.group.updateMatrixWorld();
          // Anchor label cleanly onto the illuminated floor threshold directly beneath each doorway
          projBottom.set(0, -0.08, frameDepth / 2 + 0.12).applyMatrix4(rig.group.matrixWorld).project(camera);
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
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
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
    <div className="relative h-full w-full select-none overflow-hidden bg-[#060910]">
      {/* 3D WebGL Gallery Doors Canvas */}
      <div ref={mountRef} className="h-full w-full" />

      {/* Crisp Editorial Labels Projected onto Each Door Threshold */}
      {!openingId && (
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {projected.map((pos) => {
            if (!pos.visible) return null;
            const spec = portals.find((p) => p.id === pos.id);
            if (!spec) return null;
            const isHovered = hoveredId === spec.id;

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
                  width: `${Math.min(pos.widthPct * 1.05, 22)}%`,
                  minWidth: '120px',
                  maxWidth: '240px',
                }}
                className="pointer-events-auto absolute -translate-x-1/2 translate-y-2 rounded-xl px-2.5 py-2 text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70"
              >
                <p className="font-display text-sm font-semibold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[15px]">
                  {spec.label[lang]}
                </p>

                <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-slate-300/80 uppercase">
                  {spec.projectCount}{' '}
                  {isFr
                    ? spec.projectCount > 1
                      ? 'projets'
                      : 'projet'
                    : spec.projectCount > 1
                      ? 'projects'
                      : 'project'}
                </p>

                <div
                  className={`mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wider uppercase transition-all duration-300 ${
                    isHovered
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-1 opacity-0'
                  }`}
                  style={{ color: spec.accentHex }}
                >
                  <span>{isFr ? 'Entrer' : 'Enter'}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Smooth Dark Threshold Veil During the Final Moments of Walkthrough */}
      <div
        ref={veilRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-40 bg-[#060910]"
      />
    </div>
  );
};

export default ShowroomDoorsHall;

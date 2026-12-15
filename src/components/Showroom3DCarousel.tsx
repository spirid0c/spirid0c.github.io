import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronLeft, ChevronRight, Move } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildHardwareUnit, type HardwareUnitHandle } from './HardwareModel3D';
import type { Model3dId } from '../types';

export type ShowroomRoomTheme = 'research-elec' | 'rf-telecom' | 'robotics' | 'personal';

export interface ShowroomCarouselItem {
  slug: string;
  rank: string;
  model3d: Model3dId;
  shortLabel: string;
}

interface Showroom3DCarouselProps {
  items: ShowroomCarouselItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  roomTheme?: ShowroomRoomTheme;
  showTelemetry?: boolean;
  showHint?: boolean;
  topRightSlot?: React.ReactNode;
}

interface ModelTuning {
  frontScale: number;
  backScale: number;
  initialYaw: number;
  yLift?: number;
}

const MODEL_TUNING: Record<Model3dId, ModelTuning> = {
  moisture: { frontScale: 0.64, backScale: 0.45, initialYaw: 0.28 },
  prospectia: { frontScale: 0.72, backScale: 0.50, initialYaw: -0.22 },
  graves: { frontScale: 0.72, backScale: 0.50, initialYaw: -0.32 },
  jrc: { frontScale: 0.70, backScale: 0.48, initialYaw: -0.18 },
  hb9cv: { frontScale: 0.64, backScale: 0.44, initialYaw: -0.45, yLift: 0.16 },
  safe: { frontScale: 0.62, backScale: 0.44, initialYaw: -0.18 },
  sumo: { frontScale: 0.66, backScale: 0.46, initialYaw: -0.52 },
  hand: { frontScale: 0.70, backScale: 0.48, initialYaw: -0.18 },
  hlweb: { frontScale: 0.68, backScale: 0.46, initialYaw: -0.2 },
};

function createBeamGradientTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, 'rgba(56, 189, 248, 0.0)');
  grad.addColorStop(0.2, 'rgba(56, 189, 248, 0.22)');
  grad.addColorStop(0.75, 'rgba(96, 165, 250, 0.14)');
  grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorGlowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const grad = ctx.createRadialGradient(cx, cx, size * 0.04, cx, cx, size * 0.5);
  grad.addColorStop(0.0, 'rgba(56, 189, 248, 0.34)');
  grad.addColorStop(0.38, 'rgba(37, 99, 235, 0.22)');
  grad.addColorStop(0.66, 'rgba(56, 189, 248, 0.26)');
  grad.addColorStop(0.74, 'rgba(29, 78, 216, 0.08)');
  grad.addColorStop(1.0, 'rgba(7, 11, 20, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTurntableDialTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Subtle concentric architectural rings
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.46, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.39, 0, Math.PI * 2);
  ctx.stroke();

  // Precision automotive turntable degree tick marks
  for (let i = 0; i < 48; i++) {
    const ang = (i / 48) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const r0 = size * (isMajor ? 0.415 : 0.435);
    const r1 = size * 0.46;
    ctx.strokeStyle = isMajor ? 'rgba(125, 211, 252, 0.55)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = isMajor ? 2.5 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoboticsCalibrationGridTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  // Subtle metric mechatronics test-bay calibration grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.lineWidth = 1;
  const step = 64;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Crisp amber/slate calibration crosshairs at major intersections
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.34)';
  ctx.lineWidth = 1.6;
  for (let x = 0; x <= size; x += 256) {
    for (let y = 0; y <= size; y += 256) {
      ctx.beginPath();
      ctx.moveTo(x - 10, y);
      ctx.lineTo(x + 10, y);
      ctx.moveTo(x, y - 10);
      ctx.lineTo(x, y + 10);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  return tex;
}

function buildThemedRoomArchitecture(
  scene: THREE.Scene,
  roomTheme: ShowroomRoomTheme,
  floorY: number,
  ringRadius: number,
  trackCenterZ: number,
  disposableTextures: THREE.Texture[]
): void {
  const archGroup = new THREE.Group();
  const wallRadius = ringRadius + 4.8;

  if (roomTheme === 'research-elec') {
    // 1. UTokyo / Architectural Design Lab Gallery: curved slate backdrop + vertical acoustic slats + overhead skylight bar
    const backWall = new THREE.Mesh(
      new THREE.CylinderGeometry(wallRadius, wallRadius, 9.2, 64, 1, true, Math.PI * 0.52, Math.PI * 0.96),
      new THREE.MeshStandardMaterial({
        color: 0x0c1324,
        roughness: 0.78,
        metalness: 0.16,
        side: THREE.BackSide,
      })
    );
    backWall.position.set(0, floorY + 4.6, trackCenterZ);
    archGroup.add(backWall);

    // 38 vertical architectural acoustic slats along the curved gallery arc (1 instanced draw call)
    const slatCount = 38;
    const slatGeo = new THREE.BoxGeometry(0.12, 8.6, 0.22);
    const slatMat = new THREE.MeshStandardMaterial({
      color: 0x17223a,
      roughness: 0.44,
      metalness: 0.46,
    });
    const slats = new THREE.InstancedMesh(slatGeo, slatMat, slatCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < slatCount; i++) {
      const t = i / (slatCount - 1);
      const ang = -Math.PI * 0.44 + t * Math.PI * 0.88;
      const r = wallRadius - 0.18;
      dummy.position.set(
        Math.sin(ang) * r,
        floorY + 4.3,
        trackCenterZ - Math.cos(ang) * r
      );
      dummy.rotation.set(0, -ang, 0);
      dummy.updateMatrix();
      slats.setMatrixAt(i, dummy.matrix);
    }
    slats.instanceMatrix.needsUpdate = true;
    archGroup.add(slats);

    // Crisp cool-white overhead architectural skylight diffuser bar
    const skylightFrame = new THREE.Mesh(
      new THREE.BoxGeometry(9.6, 0.14, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 })
    );
    skylightFrame.position.set(0, floorY + 7.2, -ringRadius * 0.65);
    archGroup.add(skylightFrame);

    const skylightLens = new THREE.Mesh(
      new THREE.PlaneGeometry(9.2, 1.05),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.88 })
    );
    skylightLens.rotation.x = Math.PI / 2;
    skylightLens.position.set(0, floorY + 7.12, -ringRadius * 0.65);
    archGroup.add(skylightLens);
  } else if (roomTheme === 'rf-telecom') {
    // 2. Minimalist RF Anechoic Chamber: curved rear wall clad with matte-graphite RF absorber pyramids (1 draw call!)
    const chamberWall = new THREE.Mesh(
      new THREE.CylinderGeometry(wallRadius + 0.15, wallRadius + 0.15, 9.2, 64, 1, true, Math.PI * 0.5, Math.PI * 1.0),
      new THREE.MeshStandardMaterial({
        color: 0x090d18,
        roughness: 0.92,
        metalness: 0.08,
        side: THREE.BackSide,
      })
    );
    chamberWall.position.set(0, floorY + 4.6, trackCenterZ);
    archGroup.add(chamberWall);

    const cols = 30;
    const rows = 6;
    const pyrGeo = new THREE.ConeGeometry(0.42, 0.78, 4);
    pyrGeo.rotateY(Math.PI / 4); // Align square pyramid bases neatly
    pyrGeo.rotateX(Math.PI / 2); // Point tip along +Z
    const pyrMat = new THREE.MeshStandardMaterial({
      color: 0x161d2e,
      roughness: 0.86,
      metalness: 0.14,
    });
    const pyramids = new THREE.InstancedMesh(pyrGeo, pyrMat, cols * rows);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      const py = floorY + 0.75 + r * 0.88;
      for (let c = 0; c < cols; c++) {
        const t = c / (cols - 1);
        const ang = -Math.PI * 0.44 + t * Math.PI * 0.88;
        const rad = wallRadius - 0.28;
        dummy.position.set(
          Math.sin(ang) * rad,
          py,
          trackCenterZ - Math.cos(ang) * rad
        );
        // Point each absorber pyramid cleanly inward toward chamber center
        dummy.lookAt(0, py, trackCenterZ);
        dummy.updateMatrix();
        pyramids.setMatrixAt(idx++, dummy.matrix);
      }
    }
    pyramids.instanceMatrix.needsUpdate = true;
    archGroup.add(pyramids);

    // Subtle RF far-field range calibration arc on outer floor
    const rfRangeRing = new THREE.Mesh(
      new THREE.RingGeometry(ringRadius + 2.6, ringRadius + 2.66, 96),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    rfRangeRing.rotation.x = -Math.PI / 2;
    rfRangeRing.position.set(0, floorY + 0.009, trackCenterZ);
    archGroup.add(rfRangeRing);
  } else if (roomTheme === 'robotics') {
    // 3. Mechatronics Test Bay / Dojo: brushed-steel gantry columns + metric floor calibration grid + warm amber rim accent
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.3,
      metalness: 0.82,
    });
    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x151d2c,
      roughness: 0.42,
      metalness: 0.65,
    });
    const amberStripMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.68,
    });

    const colAngles = [-0.66, -0.34, 0, 0.34, 0.66];
    const colRadius = ringRadius + 3.9;
    colAngles.forEach((ang) => {
      const colGroup = new THREE.Group();
      const cx = Math.sin(ang) * colRadius;
      const cz = trackCenterZ - Math.cos(ang) * colRadius;
      colGroup.position.set(cx, floorY, cz);
      colGroup.rotation.y = -ang;

      // Industrial vertical H-profile gantry column
      const web = new THREE.Mesh(new THREE.BoxGeometry(0.14, 7.6, 0.36), darkSteelMat);
      web.position.y = 3.8;
      colGroup.add(web);

      const frontFlange = new THREE.Mesh(new THREE.BoxGeometry(0.36, 7.6, 0.06), steelMat);
      frontFlange.position.set(0, 3.8, 0.18);
      colGroup.add(frontFlange);

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.58), steelMat);
      plinth.position.y = 0.08;
      colGroup.add(plinth);

      // Subtle amber telemetry calibration tick on each column
      const amberTick = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.02), amberStripMat);
      amberTick.position.set(0, 2.35, 0.22);
      colGroup.add(amberTick);

      archGroup.add(colGroup);
    });

    // Overhead curved gantry beam linking the steel piers
    const gantryArc = new THREE.Mesh(
      new THREE.TorusGeometry(colRadius, 0.14, 10, 48, Math.PI * 0.46),
      steelMat
    );
    gantryArc.rotation.x = Math.PI / 2;
    gantryArc.rotation.z = Math.PI * 1.27;
    gantryArc.position.set(0, floorY + 7.25, trackCenterZ);
    archGroup.add(gantryArc);

    // Etched metric calibration floor grid
    const gridTex = createRoboticsCalibrationGridTexture();
    disposableTextures.push(gridTex);
    const calGrid = new THREE.Mesh(
      new THREE.CircleGeometry(22, 64),
      new THREE.MeshBasicMaterial({
        map: gridTex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    calGrid.rotation.x = -Math.PI / 2;
    calGrid.position.set(0, floorY + 0.005, -2.5);
    archGroup.add(calGrid);

    // Subtle warm-amber industrial rim light paired with clean white key
    const amberRim = new THREE.DirectionalLight(0xf59e0b, 0.78);
    amberRim.position.set(6.5, 4.4, -4.2);
    archGroup.add(amberRim);
  } else if (roomTheme === 'personal') {
    // 4. Product & Venture Studio: smooth curved cyclorama cove + twin tall vertical luminous studio softboxes
    const cycMat = new THREE.MeshStandardMaterial({
      color: 0x10172c,
      roughness: 0.62,
      metalness: 0.22,
      side: THREE.BackSide,
    });
    const cyclorama = new THREE.Mesh(
      new THREE.CylinderGeometry(wallRadius, wallRadius, 9.6, 72, 1, true, Math.PI * 0.5, Math.PI * 1.0),
      cycMat
    );
    cyclorama.position.set(0, floorY + 4.8, trackCenterZ);
    archGroup.add(cyclorama);

    // Twin architectural studio softbox light towers flanking the rear arc
    const housingMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.35,
      metalness: 0.72,
    });
    const diffuserMat = new THREE.MeshBasicMaterial({
      color: 0xe0ecff,
      transparent: true,
      opacity: 0.82,
    });

    [-0.46, 0.46].forEach((ang) => {
      const boxGroup = new THREE.Group();
      const r = ringRadius + 3.5;
      boxGroup.position.set(
        Math.sin(ang) * r,
        floorY + 3.05,
        trackCenterZ - Math.cos(ang) * r
      );
      boxGroup.rotation.y = -ang;

      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 5.2, 0.16), housingMat);
      boxGroup.add(frame);

      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 4.96), diffuserMat);
      face.position.z = 0.086;
      boxGroup.add(face);

      // Subtle glowing base strip reflecting on the studio floor
      const baseGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(1.02, 0.08),
        new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.6 })
      );
      baseGlow.position.set(0, -2.68, 0.09);
      boxGroup.add(baseGlow);

      archGroup.add(boxGroup);
    });
  }

  scene.add(archGroup);
}

const ROOM_BG_GRADIENTS: Record<ShowroomRoomTheme, string> = {
  'research-elec':
    'bg-[radial-gradient(ellipse_at_top,_#14254a_0%,_#090f1d_58%,_#060910_100%)]',
  'rf-telecom':
    'bg-[radial-gradient(ellipse_at_top,_#121d38_0%,_#080c16_58%,_#05070e_100%)]',
  robotics:
    'bg-[radial-gradient(ellipse_at_top,_#1c2434_0%,_#0a0f18_58%,_#06080f_100%)]',
  personal:
    'bg-[radial-gradient(ellipse_at_top,_#1b234d_0%,_#0a0e1d_58%,_#060812_100%)]',
};

export const Showroom3DCarousel: React.FC<Showroom3DCarouselProps> = ({
  items,
  activeIndex,
  onSelectIndex,
  roomTheme = 'research-elec',
  showTelemetry = true,
  showHint = true,
  topRightSlot,
}) => {
  const { lang } = useLanguage();
  const isFr = lang === 'fr';

  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef<number>(activeIndex);
  const onSelectRef = useRef<(index: number) => void>(onSelectIndex);
  const targetAngleRef = useRef<number>(0);

  const count = items.length;
  const isPair = count === 2;
  const step = isPair ? 1.24 : count > 0 ? (Math.PI * 2) / count : Math.PI * 2;

  useEffect(() => {
    onSelectRef.current = onSelectIndex;
  }, [onSelectIndex]);

  // Compute smooth shortest-arc rotation target whenever activeIndex updates.
  // Moving forward (+1 via Right arrow) pulls the next item smoothly from
  // the RIGHT background into the foreground spotlight.
  useEffect(() => {
    activeIndexRef.current = activeIndex;
    if (isPair) {
      targetAngleRef.current = activeIndex * step;
      return;
    }
    const twoPi = Math.PI * 2;
    const desiredMod = ((activeIndex * step) % twoPi + twoPi) % twoPi;
    const currentMod = ((targetAngleRef.current % twoPi) + twoPi) % twoPi;
    let delta = desiredMod - currentMod;
    if (delta > Math.PI) delta -= twoPi;
    if (delta < -Math.PI) delta += twoPi;
    targetAngleRef.current += delta;
  }, [activeIndex, step, isPair]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || items.length === 0) return;

    const RING_RADIUS =
      count === 2 ? 5.15 : count === 3 ? 5.0 : count <= 5 ? 5.85 : 7.5;
    const FLOOR_Y = -1.36;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b14, count <= 3 ? 0.031 : 0.038);

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);

    const updateCameraFraming = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      // Gently step back on narrow/mobile screens so foreground turntable stays framed.
      // Aim near optical center so the entire glowing circle breathes above the slim pill.
      const extraZ = aspect < 1.5 ? (1.5 - aspect) * 2.2 : 0;
      camera.position.set(0, 2.48 + extraZ * 0.14, 6.85 + extraZ);
      camera.lookAt(0, -0.16, -0.85);
      camera.updateProjectionMatrix();
    };
    updateCameraFraming(width, height);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Photorealistic PBR studio reflections (PMREM + RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.78;

    // =========================================================================
    // ARCHITECTURAL SHOWROOM LIGHTING
    // =========================================================================
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 1.18);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(4.0, 8.2, 6.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.15);
    rimLight.position.set(-5.5, 4.2, -3.5);
    scene.add(rimLight);

    const frontFill = new THREE.DirectionalLight(0xe0f2fe, 0.48);
    frontFill.position.set(0, 2.5, 8.5);
    scene.add(frontFill);

    // Overhead studio spotlight dedicated to the foreground circle at (0, 0, 0)
    const heroSpot = new THREE.SpotLight(0xe0f2fe, 18.0, 20, Math.PI / 4.8, 0.72, 1.2);
    heroSpot.position.set(0, 6.8, 1.4);
    heroSpot.target.position.set(0, -0.35, 0);
    scene.add(heroSpot);
    scene.add(heroSpot.target);

    // =========================================================================
    // AUTOMOTIVE SHOWROOM FLOOR, TRACK CIRCLE & HERO TURNTABLE RING
    // =========================================================================
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x070b14,
      roughness: 0.36,
      metalness: 0.35,
    });
    const studioFloor = new THREE.Mesh(new THREE.CircleGeometry(42, 72), floorMat);
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.y = FLOOR_Y;
    studioFloor.receiveShadow = true;
    scene.add(studioFloor);

    // Distinct architectural room backdrop tailored to the entered gallery door
    const disposableRoomTextures: THREE.Texture[] = [];
    const trackCenterZ = -RING_RADIUS;
    buildThemedRoomArchitecture(
      scene,
      roomTheme,
      FLOOR_Y,
      RING_RADIUS,
      trackCenterZ,
      disposableRoomTextures
    );

    // Grand circular carousel track connecting all pedestals
    const makeFlatRing = (innerR: number, outerR: number, color: number, opacity: number, y: number, z: number) => {
      const mesh = new THREE.Mesh(
        new THREE.RingGeometry(innerR, outerR, 128),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(0, y, z);
      scene.add(mesh);
      return mesh;
    };

    makeFlatRing(RING_RADIUS - 0.035, RING_RADIUS + 0.035, 0x38bdf8, 0.28, FLOOR_Y + 0.008, trackCenterZ);
    makeFlatRing(RING_RADIUS - 1.15, RING_RADIUS - 1.12, 0x60a5fa, 0.14, FLOOR_Y + 0.007, trackCenterZ);
    makeFlatRing(RING_RADIUS + 1.12, RING_RADIUS + 1.15, 0x60a5fa, 0.14, FLOOR_Y + 0.007, trackCenterZ);

    // Hero foreground illuminated showroom circle at (0, FLOOR_Y, 0)
    const floorGlowTex = createFloorGlowTexture();
    const heroGlowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 64),
      new THREE.MeshBasicMaterial({
        map: floorGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    heroGlowDisc.rotation.x = -Math.PI / 2;
    heroGlowDisc.position.set(0, FLOOR_Y + 0.006, 0);
    scene.add(heroGlowDisc);

    // Crisp illuminated outer hero circle (exact visual anchor of the foreground podium)
    const heroRingMesh = makeFlatRing(2.38, 2.46, 0x38bdf8, 0.85, FLOOR_Y + 0.014, 0);

    // Precision architectural degree dial on the foreground circle
    const dialTex = createTurntableDialTexture();
    const dialDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.38, 64),
      new THREE.MeshBasicMaterial({
        map: dialTex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    dialDisc.rotation.x = -Math.PI / 2;
    dialDisc.position.set(0, FLOOR_Y + 0.012, 0);
    scene.add(dialDisc);

    // Soft diffused overhead studio light beam cone above the foreground circle
    const beamTex = createBeamGradientTexture();
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const beamCone = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.75, 6.4, 48, 1, true), beamMat);
    beamCone.position.set(0, FLOOR_Y + 3.2, 0);
    scene.add(beamCone);

    // =========================================================================
    // MOUNT ALL 7 REAL 3D MODELS ON INDIVIDUAL CIRCULAR PEDESTALS
    // =========================================================================
    interface SlotEntry {
      index: number;
      pedestalGroup: THREE.Group;
      spinGroup: THREE.Group;
      rimMat: THREE.MeshBasicMaterial;
      tuning: ModelTuning;
      handle: HardwareUnitHandle;
      userSpinOffset: number;
    }

    const pedestalBodyMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.28,
      metalness: 0.65,
    });
    const pedestalTopMat = new THREE.MeshStandardMaterial({
      color: 0x111a2e,
      roughness: 0.22,
      metalness: 0.45,
    });

    const slots: SlotEntry[] = items.map((item, idx) => {
      const pedestalGroup = new THREE.Group();
      pedestalGroup.userData.slotIndex = idx;

      // Machined dark circular plinth
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(1.94, 2.08, 0.14, 56),
        pedestalBodyMat
      );
      plinth.position.y = -0.07;
      plinth.receiveShadow = true;
      plinth.userData.slotIndex = idx;
      pedestalGroup.add(plinth);

      const topPlate = new THREE.Mesh(
        new THREE.CylinderGeometry(1.88, 1.88, 0.02, 56),
        pedestalTopMat
      );
      topPlate.position.y = 0.01;
      topPlate.receiveShadow = true;
      topPlate.userData.slotIndex = idx;
      pedestalGroup.add(topPlate);

      // Luminous circular rim around each pedestal
      const rimMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.35,
      });
      const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.022, 10, 64), rimMat);
      rimTorus.rotation.x = Math.PI / 2;
      rimTorus.position.y = 0.015;
      rimTorus.userData.slotIndex = idx;
      pedestalGroup.add(rimTorus);

      // Turntable spin group (user drags foreground project 360° smoothly)
      const spinGroup = new THREE.Group();
      spinGroup.userData.slotIndex = idx;
      pedestalGroup.add(spinGroup);

      // Build the real procedural hardware model inside rawGroup
      const rawGroup = new THREE.Group();
      const handle = buildHardwareUnit(item.model3d, rawGroup);
      // Run one initial tick so dynamic sub-parts initialize before Box3 grounding
      handle.update(0, 0.016);

      const box = new THREE.Box3().setFromObject(rawGroup);
      const minY = Number.isFinite(box.min.y) ? box.min.y : -1.0;

      const tuning = MODEL_TUNING[item.model3d];
      const modelWrapper = new THREE.Group();
      rawGroup.position.set(0, -minY + (tuning.yLift ?? 0.02), 0);
      modelWrapper.add(rawGroup);
      modelWrapper.rotation.y = tuning.initialYaw;
      spinGroup.add(modelWrapper);

      // Tag all descendants with slotIndex so clicking any part of a background model selects it
      pedestalGroup.traverse((obj) => {
        obj.userData.slotIndex = idx;
      });

      scene.add(pedestalGroup);

      return {
        index: idx,
        pedestalGroup,
        spinGroup,
        rimMat,
        tuning,
        handle,
        userSpinOffset: 0,
      };
    });

    // =========================================================================
    // POINTER INTERACTION: DRAG FOREGROUND 360° OR CLICK BACKGROUND TWIN
    // =========================================================================
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'pan-y';

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pedestalRoots = slots.map((s) => s.pedestalGroup);

    let dragging = false;
    let lastX = 0;
    let dragDist = 0;
    let hoveredSlot: number | null = null;
    let spinVelocity = 0;

    const pickSlotAt = (clientX: number, clientY: number): number | null => {
      const rect = dom.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pedestalRoots, true);
      if (hits.length === 0) return null;
      const hitIdx = hits[0].object.userData?.slotIndex;
      return typeof hitIdx === 'number' ? hitIdx : null;
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      dragDist = 0;
      spinVelocity = 0;
      dom.style.cursor = 'grabbing';
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        dragDist += Math.abs(dx);
        const activeSlot = slots[activeIndexRef.current];
        if (activeSlot) {
          const dYaw = dx * 0.01;
          activeSlot.userSpinOffset += dYaw;
          spinVelocity = dYaw * 18;
        }
        return;
      }

      const hit = pickSlotAt(e.clientX, e.clientY);
      hoveredSlot = hit;
      if (hit !== null && hit !== activeIndexRef.current) {
        dom.style.cursor = 'pointer';
      } else {
        dom.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      dom.style.cursor = hoveredSlot !== null && hoveredSlot !== activeIndexRef.current ? 'pointer' : 'grab';

      if (dragDist < 7) {
        const hit = pickSlotAt(e.clientX, e.clientY);
        if (hit !== null && hit !== activeIndexRef.current) {
          onSelectRef.current(hit);
        }
      }
    };

    const onPointerCancel = () => {
      dragging = false;
      dom.style.cursor = 'grab';
    };

    const onPointerLeave = () => {
      hoveredSlot = null;
      if (!dragging) dom.style.cursor = 'grab';
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerCancel);
    dom.addEventListener('pointerleave', onPointerLeave);

    // ResizeObserver & off-screen pause
    const ro = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      updateCameraFraming(w, h);
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    // =========================================================================
    // 60 FPS AUTOMOTIVE CAROUSEL ANIMATION LOOP
    // =========================================================================
    const activeRimColor = new THREE.Color(0x38bdf8);
    const hoverRimColor = new THREE.Color(0x7dd3fc);
    const backRimColor = new THREE.Color(0x1e3a8a);
    const tmpColor = new THREE.Color();

    let carouselAngle = activeIndexRef.current * step;
    targetAngleRef.current = carouselAngle;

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

      // Smooth damped automotive turntable rotation
      const ease = 1 - Math.exp(-dt * 5.6);
      carouselAngle += (targetAngleRef.current - carouselAngle) * ease;

      // Gentle momentum decay on active pedestal spin
      if (!dragging && Math.abs(spinVelocity) > 0.001) {
        const activeSlot = slots[activeIndexRef.current];
        if (activeSlot) {
          activeSlot.userSpinOffset += spinVelocity * dt;
        }
        spinVelocity *= Math.exp(-dt * 5.0);
      }

      // Subtle breathing on foreground spotlight ring + dial spin sync
      const heroRingMat = heroRingMesh.material as THREE.MeshBasicMaterial;
      heroRingMat.opacity = 0.78 + Math.sin(elapsed * 2.2) * 0.1;
      const currentActiveSlot = slots[activeIndexRef.current];
      dialDisc.rotation.z = -(currentActiveSlot ? currentActiveSlot.userSpinOffset : 0) - elapsed * 0.06;

      for (const slot of slots) {
        // relAngle = 0 at foreground center; positive -> right background; negative -> left background
        const relAngle = slot.index * step - carouselAngle;
        const cosA = Math.cos(relAngle);
        const sinA = Math.sin(relAngle);

        // Foreground focus weight: 1.0 dead-center, drops smoothly into background
        const frontFocus = Math.pow(Math.max(0, (cosA + 1) * 0.5), 3.4);
        const isHovered = hoveredSlot === slot.index && slot.index !== activeIndexRef.current;

        // Place pedestal on the showroom circle
        const px = sinA * RING_RADIUS;
        const pz = cosA * RING_RADIUS - RING_RADIUS;
        const py = FLOOR_Y + 0.15 + frontFocus * 0.08;
        slot.pedestalGroup.position.set(px, py, pz);

        // Smooth scale expansion when gliding onto the hero foreground circle
        const targetScale =
          slot.tuning.backScale + (slot.tuning.frontScale - slot.tuning.backScale) * frontFocus;
        // Scale pedestal slightly too so foreground plinth feels monumental
        const pedestalScale = 0.80 + 0.24 * frontFocus;
        slot.pedestalGroup.scale.setScalar(pedestalScale);
        slot.spinGroup.scale.setScalar(targetScale / pedestalScale);

        // Gentle showcase hero sway on foreground (keeps front face toward viewer!) + full 360° user drag
        if (slot.index === activeIndexRef.current) {
          const gentleSway = dragging ? 0 : Math.sin(elapsed * 0.55) * 0.22;
          slot.spinGroup.rotation.y = slot.userSpinOffset + gentleSway;
        } else {
          // Background models gently reset toward their clean front-angled presentation pose
          slot.userSpinOffset *= Math.exp(-dt * 2.5);
          slot.spinGroup.rotation.y =
            slot.userSpinOffset - sinA * 0.32 + Math.sin(elapsed * 0.4 + slot.index) * 0.14;
        }

        // Pedestal rim glow responds to foreground focus & hover
        tmpColor.copy(backRimColor).lerp(isHovered ? hoverRimColor : activeRimColor, isHovered ? 0.85 : frontFocus);
        slot.rimMat.color.copy(tmpColor);
        slot.rimMat.opacity = isHovered ? 0.92 : 0.22 + frontFocus * 0.72;

        // Animate foreground & visible neighbor digital twins live
        if (cosA > -0.65 || count <= 3) {
          slot.handle.update(elapsed, dt);
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerCancel);
      dom.removeEventListener('pointerleave', onPointerLeave);
      slots.forEach((s) => s.handle.dispose());
      floorGlowTex.dispose();
      dialTex.dispose();
      beamTex.dispose();
      disposableRoomTextures.forEach((tex) => tex.dispose());
      envRT.dispose();
      pmremGenerator.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [items, step, roomTheme]);

  const activeItem = items[activeIndex] ?? items[0];
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;
  const prevItem = items[prevIndex];
  const nextItem = items[nextIndex];

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${ROOM_BG_GRADIENTS[roomTheme]}`}
    >
      <div ref={mountRef} className="h-full w-full" />

      {/* Top-Left Minimal Live Showroom Telemetry Pill */}
      {showTelemetry && activeItem && (
        <div className="pointer-events-none absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-md bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-md ring-1 ring-white/15">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span>
            SHOWROOM 3D · {activeItem.rank} / 0{count} · {activeItem.shortLabel}
          </span>
        </div>
      )}

      {/* Top-Right Slot (optional) */}
      {topRightSlot && <div className="absolute right-4 top-4 z-20">{topRightSlot}</div>}

      {/* Left Carousel Arrow — Previous Project */}
      <div className="absolute left-3 top-1/2 z-20 -translate-y-1/2 sm:left-6">
        <button
          type="button"
          onClick={() => onSelectIndex(prevIndex)}
          aria-label={isFr ? 'Projet précédent' : 'Previous project'}
          title={prevItem ? `${prevItem.rank} · ${prevItem.shortLabel}` : undefined}
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-ink/75 text-white shadow-xl backdrop-blur-md ring-1 ring-white/15 transition-all hover:scale-105 hover:bg-cobalt-600 hover:ring-sky-300/60 active:scale-95"
        >
          <ChevronLeft
            className="h-5 w-5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Right Carousel Arrow — Next Project (pulls next project from right background!) */}
      <div className="absolute right-3 top-1/2 z-20 -translate-y-1/2 sm:right-6">
        <button
          type="button"
          onClick={() => onSelectIndex(nextIndex)}
          aria-label={isFr ? 'Projet suivant' : 'Next project'}
          title={nextItem ? `${nextItem.rank} · ${nextItem.shortLabel}` : undefined}
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-ink/75 text-white shadow-xl backdrop-blur-md ring-1 ring-white/15 transition-all hover:scale-105 hover:bg-cobalt-600 hover:ring-sky-300/60 active:scale-95"
        >
          <ChevronRight
            className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Bottom-Center Quiet Turntable Interaction Hint */}
      {showHint && (
        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md ring-1 ring-white/10">
            <Move className="h-3 w-3 text-sky-400" aria-hidden="true" />
            <span>
              {isFr
                ? 'Glisser pour pivoter à 360° · Flèches ou cliquez un projet au second plan'
                : 'Drag to spin 360° · Use arrows or click a background project'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Showroom3DCarousel;

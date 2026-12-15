import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface ProjectedBranchTip {
  x: number;
  y: number;
  depth: number;
}

interface HeroMomiji3DProps {
  emitTipsRef: React.MutableRefObject<ProjectedBranchTip[]>;
  socleBoundsRef?: React.MutableRefObject<{ left: number; right: number; y: number } | null>;
  pageContainerRef: React.RefObject<HTMLDivElement>;
}

function createRng(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function createTaperedTubeGeometry(
  curve: THREE.CatmullRomCurve3,
  radiusStart: number,
  radiusEnd: number,
  tubularSegments: number,
  radialSegments: number,
  flareBase = false
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    curve.getPointAt(u, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);

    let r = radiusStart * Math.pow(Math.max(radiusEnd / radiusStart, 0.05), Math.pow(u, 0.88));
    if (flareBase && u < 0.22) {
      r += Math.pow(1 - u / 0.22, 2.3) * radiusStart * 0.58;
    }

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);
      const flute =
        flareBase && u < 0.22 ? 1 + 0.1 * Math.sin(v * 5 + 0.6) * (1 - u / 0.22) : 1;

      const nx = cos * N.x + sin * B.x;
      const ny = cos * N.y + sin * B.y;
      const nz = cos * N.z + sin * B.z;

      vertex.set(P.x + r * flute * nx, P.y + r * flute * ny, P.z + r * flute * nz);
      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(nx, ny, nz);
      uvs.push(j / radialSegments, u);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Slender, sculptural 5-lobe Japanese Red Maple (Acer palmatum) leaf geometry.
 */
function createMomijiLeafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const s = 0.0052;
  shape.moveTo(0, -4.4 * s);
  shape.lineTo(-4.8 * s, -7.8 * s);
  shape.lineTo(-9.8 * s, -4.6 * s);
  shape.lineTo(-5.8 * s, -1.4 * s);
  shape.lineTo(-14.2 * s, 0.4 * s);
  shape.lineTo(-11.2 * s, 5.2 * s);
  shape.lineTo(-4.6 * s, 3.2 * s);
  shape.lineTo(-5.4 * s, 9.6 * s);
  shape.lineTo(0, 17.2 * s);
  shape.lineTo(5.4 * s, 9.6 * s);
  shape.lineTo(4.6 * s, 3.2 * s);
  shape.lineTo(11.2 * s, 5.2 * s);
  shape.lineTo(14.2 * s, 0.4 * s);
  shape.lineTo(5.8 * s, -1.4 * s);
  shape.lineTo(9.8 * s, -4.6 * s);
  shape.lineTo(4.8 * s, -7.8 * s);
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 1);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const dist = Math.hypot(x, z);
    pos.setY(i, Math.abs(x) * 0.14 - dist * dist * 1.4);
  }
  geo.computeVertexNormals();
  return geo;
}

function createConcreteTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = createRng(4049);

  ctx.fillStyle = '#b4bbc4';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 16; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 24 + rand() * 54;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    const dark = rand() > 0.5;
    grad.addColorStop(0, dark ? 'rgba(54, 62, 74, 0.07)' : 'rgba(248, 250, 253, 0.08)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  for (let i = 0; i < 1400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 0.6 + rand() * 1.3;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(28, 34, 44, 0.09)' : 'rgba(248, 250, 253, 0.08)';
    ctx.fillRect(x, y, w, w);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createGravelTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = createRng(9127);

  ctx.fillStyle = '#2d333c';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(18, 22, 28, 0.3)';
  ctx.lineWidth = 2.2;
  for (let y = 8; y < size; y += 11) {
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const wave = Math.sin((x / size) * Math.PI * 2) * 2.2;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  for (let i = 0; i < 2000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 0.8 + rand() * 1.6;
    const tone = rand();
    ctx.fillStyle =
      tone < 0.35
        ? 'rgba(16, 20, 25, 0.45)'
        : tone < 0.72
          ? 'rgba(78, 86, 98, 0.32)'
          : 'rgba(150, 158, 170, 0.16)';
    ctx.fillRect(x, y, s, s);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBarkTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = createRng(2026);

  ctx.fillStyle = '#3f3936';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 260; i++) {
    const x = rand() * size;
    const w = 0.8 + rand() * 2.2;
    ctx.fillStyle = rand() > 0.45 ? 'rgba(22, 18, 17, 0.32)' : 'rgba(128, 122, 116, 0.16)';
    ctx.fillRect(x, 0, w, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 6);
  return tex;
}

interface CanopyLeafData {
  basePos: THREE.Vector3;
  baseQuat: THREE.Quaternion;
  scale: number;
  phase: number;
  tierWeight: number;
  color: THREE.Color;
}

// Rich Kyoto Momiji gradation from deep inner shadow burgundy to sunlit crimson-vermilion
const INNER_COLORS = ['#5A1418', '#6B191D', '#7A1E21'];
const MID_COLORS = ['#8E2325', '#9E2A2B', '#AE3230'];
const SUN_COLORS = ['#BC3935', '#CA4640', '#D15442'];

const HeroMomiji3D: React.FC<HeroMomiji3DProps> = ({
  emitTipsRef,
  socleBoundsRef,
  pageContainerRef,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const rand = createRng(5521);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.4;

    // Generous architectural camera framing: ZERO top clipping, full head-to-toe elegance
    const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 50);
    const baseCamPos = new THREE.Vector3(0.0, 2.08, 8.75);
    const camTarget = new THREE.Vector3(0.0, 1.82, 0);
    camera.position.copy(baseCamPos);
    camera.lookAt(camTarget);

    // -----------------------------------------------------------------------
    // SOFT MUSEUM SKYLIGHTING & SHADOW-CATCHER GROUND
    // -----------------------------------------------------------------------
    const hemi = new THREE.HemisphereLight('#f5f7fb', '#9aa2ae', 0.96);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fff8f2', 2.0);
    keyLight.position.set(5.4, 7.6, 4.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1.5;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -6.0;
    keyLight.shadow.camera.right = 6.0;
    keyLight.shadow.camera.top = 5.5;
    keyLight.shadow.camera.bottom = -2.0;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 4.5;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#dde9ff', 0.84);
    rimLight.position.set(-5.2, 4.2, -3.5);
    scene.add(rimLight);

    const bounceLight = new THREE.DirectionalLight('#e8c4ba', 0.34);
    bounceLight.position.set(1.2, -2.5, 2.4);
    scene.add(bounceLight);

    const shadowPlaneGeo = new THREE.PlaneGeometry(26, 16);
    shadowPlaneGeo.rotateX(-Math.PI / 2);
    const shadowPlaneMat = new THREE.ShadowMaterial({
      color: 0x161c26,
      opacity: 0.13,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const concreteTex = createConcreteTexture();
    const gravelTex = createGravelTexture();
    const barkTex = createBarkTexture();

    const concreteMat = new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.82,
      metalness: 0.04,
    });
    const aluminumMat = new THREE.MeshStandardMaterial({
      color: '#c2cad4',
      roughness: 0.26,
      metalness: 0.85,
    });
    const gravelMat = new THREE.MeshStandardMaterial({
      map: gravelTex,
      roughness: 0.94,
      metalness: 0.02,
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#3a404a',
      roughness: 0.78,
      metalness: 0.05,
    });
    const barkMat = new THREE.MeshStandardMaterial({
      map: barkTex,
      roughness: 0.88,
      metalness: 0.02,
    });

    const createdGeometries: THREE.BufferGeometry[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      createdGeometries.push(g);
      return g;
    };

    // -----------------------------------------------------------------------
    // MINIMALIST CONCRETE & ALUMINUM SOCLE (Clean gallery design, no cartoonish blobs)
    // -----------------------------------------------------------------------
    const planterW = 2.16;
    const planterH = 0.19;
    const planterD = 1.04;

    // Subtle floating shadow reveal under plinth
    const revealMesh = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(planterW - 0.14, 0.028, planterD - 0.14)),
      new THREE.MeshStandardMaterial({ color: '#262b33', roughness: 0.9 })
    );
    revealMesh.position.y = 0.014;
    revealMesh.castShadow = true;
    revealMesh.receiveShadow = true;
    stageGroup.add(revealMesh);

    const basinMesh = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(planterW, planterH, planterD)),
      concreteMat
    );
    basinMesh.position.y = 0.028 + planterH / 2;
    basinMesh.castShadow = true;
    basinMesh.receiveShadow = true;
    stageGroup.add(basinMesh);

    // Hairline brushed aluminum top bevel rails
    const rimY = 0.028 + planterH + 0.007;
    const rimT = 0.014;
    const rimW = 0.038;
    const frontRimGeo = trackGeo(new THREE.BoxGeometry(planterW + 0.006, rimT, rimW));
    const sideRimGeo = trackGeo(new THREE.BoxGeometry(rimW, rimT, planterD - rimW * 2 + 0.006));

    const frontRim = new THREE.Mesh(frontRimGeo, aluminumMat);
    frontRim.position.set(0, rimY, planterD / 2 - rimW / 2 + 0.002);
    const backRim = new THREE.Mesh(frontRimGeo, aluminumMat);
    backRim.position.set(0, rimY, -frontRim.position.z);
    const leftRim = new THREE.Mesh(sideRimGeo, aluminumMat);
    leftRim.position.set(-planterW / 2 + rimW / 2 - 0.002, rimY, 0);
    const rightRim = new THREE.Mesh(sideRimGeo, aluminumMat);
    rightRim.position.set(-leftRim.position.x, rimY, 0);

    [frontRim, backRim, leftRim, rightRim].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      stageGroup.add(m);
    });

    const gravelY = 0.028 + planterH + 0.002;
    const gravelMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(planterW - rimW * 2 - 0.01, planterD - rimW * 2 - 0.01)),
      gravelMat
    );
    gravelMesh.rotation.x = -Math.PI / 2;
    gravelMesh.position.y = gravelY;
    gravelMesh.receiveShadow = true;
    stageGroup.add(gravelMesh);

    // Two quiet minimalist Kyoto basalt river stones resting in raked dark gravel
    const stone1 = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.14, 1)), stoneMat);
    stone1.scale.set(1.55, 0.42, 1.05);
    stone1.position.set(-0.62, gravelY + 0.032, 0.14);
    stone1.rotation.set(0.1, 0.52, -0.05);
    stone1.castShadow = true;
    stone1.receiveShadow = true;
    stageGroup.add(stone1);

    const stone2 = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.095, 1)), stoneMat);
    stone2.scale.set(1.3, 0.38, 0.92);
    stone2.position.set(0.64, gravelY + 0.022, -0.1);
    stone2.rotation.set(-0.08, 1.3, 0.08);
    stone2.castShadow = true;
    stone2.receiveShadow = true;
    stageGroup.add(stone2);

    // -----------------------------------------------------------------------
    // ELEGANT ORGANIC ACER PALMATUM (Curved Arching Multi-Fork Canopy)
    // Max world height ≈ 3.45 (well below camera top frustum ~4.20 -> ZERO clipping!)
    // -----------------------------------------------------------------------
    const treeGroup = new THREE.Group();
    treeGroup.position.set(0.12, gravelY, 0.0);
    stageGroup.add(treeGroup);

    const localEmitTips: THREE.Vector3[] = [];
    const foliageClouds: {
      center: THREE.Vector3;
      rx: number;
      ry: number;
      rz: number;
      count: number;
      tierWeight: number;
      droop: number;
    }[] = [];

    const addBranch = (
      pts: [number, number, number][],
      r0: number,
      r1: number,
      tubularSegs: number,
      radialSegs: number,
      flare = false
    ) => {
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
      const geo = trackGeo(createTaperedTubeGeometry(curve, r0, r1, tubularSegs, radialSegs, flare));
      const mesh = new THREE.Mesh(geo, barkMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      treeGroup.add(mesh);
      return curve;
    };

    // Subtle organic nebari roots gripping the dark Kyoto gravel
    addBranch([[0.0, 0.08, 0.0], [-0.15, 0.02, 0.08], [-0.28, -0.015, 0.14]], 0.036, 0.008, 10, 6);
    addBranch([[0.0, 0.08, 0.0], [0.16, 0.02, 0.07], [0.29, -0.015, 0.11]], 0.034, 0.008, 10, 6);
    addBranch([[0.0, 0.07, 0.0], [-0.06, 0.02, -0.14], [-0.15, -0.015, -0.22]], 0.03, 0.008, 10, 6);

    // Lower sculpted curving base trunk splitting organically at y ≈ 0.92 into graceful boughs
    addBranch(
      [
        [0.0, 0.0, 0.0],
        [-0.06, 0.34, 0.04],
        [-0.14, 0.72, 0.01],
        [-0.08, 1.12, -0.02],
      ],
      0.088,
      0.056,
      24,
      10,
      true
    );

    // --- BOUGH 1: Graceful Left-Arching Main Bough (curves upward then softly outward-left) ---
    const boughLeft = addBranch(
      [
        [-0.12, 0.86, 0.01],
        [-0.44, 1.24, 0.1],
        [-0.86, 1.54, 0.14],
        [-1.34, 1.66, 0.08],
        [-1.62, 1.62, 0.04],
      ],
      0.046,
      0.011,
      24,
      8
    );
    // Left Bough secondary forks
    const boughLeftUp = addBranch(
      [
        [-0.64, 1.4, 0.12],
        [-0.94, 1.78, -0.06],
        [-1.28, 2.02, -0.12],
        [-1.56, 2.06, -0.08],
      ],
      0.028,
      0.008,
      18,
      7
    );
    const boughLeftFront = addBranch(
      [
        [-0.96, 1.58, 0.13],
        [-1.22, 1.72, 0.38],
        [-1.46, 1.74, 0.48],
      ],
      0.02,
      0.006,
      14,
      6
    );

    // --- BOUGH 2: Central Sinuous Crown Leader (harmonious domed umbrella apex) ---
    const boughCenter = addBranch(
      [
        [-0.09, 1.04, -0.01],
        [0.02, 1.56, 0.02],
        [-0.08, 2.12, -0.03],
        [-0.16, 2.58, 0.02],
        [-0.36, 2.86, 0.04],
      ],
      0.05,
      0.012,
      28,
      8
    );
    const crownLeftHigh = addBranch(
      [
        [-0.04, 1.92, -0.01],
        [-0.46, 2.3, 0.1],
        [-0.92, 2.52, 0.12],
        [-1.24, 2.54, 0.06],
      ],
      0.03,
      0.008,
      18,
      7
    );
    const crownRightHigh = addBranch(
      [
        [-0.06, 2.08, -0.02],
        [0.34, 2.42, -0.08],
        [0.78, 2.6, -0.04],
        [1.06, 2.58, 0.04],
      ],
      0.029,
      0.008,
      18,
      7
    );
    const crownApexRight = addBranch(
      [
        [-0.12, 2.46, 0.0],
        [0.14, 2.78, 0.08],
        [0.46, 2.9, 0.04],
      ],
      0.02,
      0.007,
      14,
      6
    );
    const crownBackMid = addBranch(
      [
        [-0.02, 1.72, -0.01],
        [-0.3, 2.08, -0.34],
        [-0.64, 2.26, -0.46],
      ],
      0.024,
      0.007,
      14,
      6
    );

    // --- BOUGH 3: Right-Sweeping Balancing Architectural Bough ---
    const boughRight = addBranch(
      [
        [-0.06, 1.16, -0.01],
        [0.36, 1.46, -0.08],
        [0.82, 1.66, -0.04],
        [1.24, 1.72, 0.06],
        [1.46, 1.66, 0.1],
      ],
      0.042,
      0.01,
      24,
      8
    );
    const boughRightUp = addBranch(
      [
        [0.52, 1.54, -0.06],
        [0.82, 1.92, 0.14],
        [1.14, 2.12, 0.18],
        [1.36, 2.12, 0.14],
      ],
      0.026,
      0.007,
      18,
      7
    );
    const boughRightBack = addBranch(
      [
        [0.72, 1.63, -0.05],
        [0.98, 1.82, -0.32],
        [1.24, 1.88, -0.42],
      ],
      0.02,
      0.006,
      14,
      6
    );

    // Register natural, overlapping, cascading crescent foliage clouds along all graceful limbs
    const registerCloud = (
      curve: THREE.CatmullRomCurve3,
      u: number,
      rx: number,
      ry: number,
      rz: number,
      count: number,
      tierWeight: number,
      droop = 0.06
    ) => {
      const pt = curve.getPointAt(u);
      foliageClouds.push({ center: pt, rx, ry, rz, count, tierWeight, droop });
      localEmitTips.push(pt.clone());
    };

    // Lower-left sweeping crescent
    registerCloud(boughLeft, 0.78, 0.56, 0.22, 0.42, 130, 0.62, 0.08);
    registerCloud(boughLeft, 0.98, 0.46, 0.19, 0.36, 110, 0.68, 0.09);
    registerCloud(boughLeftFront, 0.92, 0.44, 0.19, 0.34, 95, 0.72, 0.07);
    registerCloud(boughLeftUp, 0.85, 0.54, 0.22, 0.42, 125, 0.82, 0.06);

    // Upper-left & crown bridge (creates cohesive, airy umbrella harmony!)
    registerCloud(crownLeftHigh, 0.74, 0.56, 0.24, 0.44, 135, 0.9, 0.06);
    registerCloud(crownLeftHigh, 0.98, 0.46, 0.2, 0.38, 105, 0.94, 0.07);
    registerCloud(crownBackMid, 0.9, 0.52, 0.23, 0.38, 110, 0.84, 0.05);

    // Poised serene apex dome (max height y ≈ 2.90 + 0.26 + 0.22 = 3.38 -> well below 4.20 top!)
    registerCloud(boughCenter, 0.88, 0.62, 0.24, 0.46, 150, 1.0, 0.05);
    registerCloud(boughCenter, 1.0, 0.54, 0.21, 0.42, 125, 1.0, 0.06);
    registerCloud(crownApexRight, 0.92, 0.56, 0.22, 0.42, 130, 1.0, 0.06);

    // Upper-right & mid-right balancing canopy
    registerCloud(crownRightHigh, 0.78, 0.54, 0.22, 0.42, 125, 0.92, 0.06);
    registerCloud(crownRightHigh, 0.98, 0.46, 0.2, 0.36, 100, 0.95, 0.07);
    registerCloud(boughRightUp, 0.88, 0.52, 0.22, 0.4, 120, 0.84, 0.06);
    registerCloud(boughRight, 0.8, 0.52, 0.21, 0.38, 115, 0.68, 0.08);
    registerCloud(boughRight, 0.98, 0.44, 0.18, 0.34, 95, 0.72, 0.09);
    registerCloud(boughRightBack, 0.92, 0.44, 0.19, 0.34, 85, 0.75, 0.06);

    // -----------------------------------------------------------------------
    // LUSH AIRY INSTANCED CANOPY (~1,850 finely graded 5-lobe Momiji leaves)
    // -----------------------------------------------------------------------
    const leafGeo = trackGeo(createMomijiLeafGeometry());
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.52,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    const canopyLeaves: CanopyLeafData[] = [];
    const dummyEuler = new THREE.Euler();

    foliageClouds.forEach((cloud) => {
      for (let i = 0; i < cloud.count; i++) {
        // Gentle crescent dome: fuller at top-center, tapering & softly weeping at outer rim
        const theta = rand() * Math.PI * 2;
        const r = Math.pow(rand(), 0.56);
        const rimDrop = -r * r * cloud.droop * 1.4;
        const yLocal = (rand() - 0.38) * 1.6 * cloud.ry * (1 - r * 0.45) + rimDrop;

        const pos = new THREE.Vector3(
          cloud.center.x + Math.cos(theta) * r * cloud.rx,
          cloud.center.y + yLocal,
          cloud.center.z + Math.sin(theta) * r * cloud.rz
        );

        // Graceful outward-facing fan orientation
        dummyEuler.set(
          (rand() - 0.5) * 0.75 + 0.18,
          rand() * Math.PI * 2,
          (rand() - 0.5) * 0.75
        );
        const quat = new THREE.Quaternion().setFromEuler(dummyEuler);

        // Volumetric shading: deep burgundy inside/underneath, sunlit scarlet on upper/outer tips
        const heightNorm = (yLocal + cloud.ry) / (cloud.ry * 2.2);
        const palette =
          heightNorm < 0.35
            ? INNER_COLORS
            : heightNorm < 0.74
              ? MID_COLORS
              : SUN_COLORS;
        const color = new THREE.Color(palette[Math.floor(rand() * palette.length)]);
        color.offsetHSL((rand() - 0.5) * 0.014, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.035);

        canopyLeaves.push({
          basePos: pos,
          baseQuat: quat,
          scale: 0.76 + rand() * 0.54,
          phase: rand() * Math.PI * 2,
          tierWeight: cloud.tierWeight,
          color,
        });
      }
    });

    const canopyMesh = new THREE.InstancedMesh(leafGeo, leafMat, canopyLeaves.length);
    canopyMesh.castShadow = true;
    canopyMesh.receiveShadow = true;

    const dummy = new THREE.Object3D();
    canopyLeaves.forEach((leaf, idx) => {
      dummy.position.copy(leaf.basePos);
      dummy.quaternion.copy(leaf.baseQuat);
      dummy.scale.setScalar(leaf.scale);
      dummy.updateMatrix();
      canopyMesh.setMatrixAt(idx, dummy.matrix);
      canopyMesh.setColorAt(idx, leaf.color);
    });
    canopyMesh.instanceMatrix.needsUpdate = true;
    if (canopyMesh.instanceColor) canopyMesh.instanceColor.needsUpdate = true;
    treeGroup.add(canopyMesh);

    // -----------------------------------------------------------------------
    // RESPONSIVE FRAMING & LIVE PROJECTION OF BRANCH TIPS TO PAGE PIXELS
    // -----------------------------------------------------------------------
    const projVec = new THREE.Vector3();

    const projectTipsToPage = () => {
      const hostRect = host.getBoundingClientRect();
      const pageRect = pageContainerRef.current?.getBoundingClientRect();
      if (hostRect.width === 0 || hostRect.height === 0) return;

      const offsetX = pageRect ? hostRect.left - pageRect.left : 0;
      const offsetY = pageRect ? hostRect.top - pageRect.top : 0;

      treeGroup.updateWorldMatrix(true, false);
      const projected: ProjectedBranchTip[] = [];

      for (let i = 0; i < localEmitTips.length; i++) {
        projVec.copy(localEmitTips[i]).applyMatrix4(treeGroup.matrixWorld);
        const worldZ = projVec.z;
        projVec.project(camera);

        const px = offsetX + (projVec.x * 0.5 + 0.5) * hostRect.width;
        const py = offsetY + (-projVec.y * 0.5 + 0.5) * hostRect.height;
        const depth = THREE.MathUtils.clamp((worldZ + 0.8) / 1.6, 0.2, 1);

        if (px >= -20 && px <= hostRect.width + 20 && py >= 0 && py <= hostRect.height + 20) {
          projected.push({ x: px, y: py, depth });
        }
      }

      emitTipsRef.current = projected;

      if (socleBoundsRef) {
        stageGroup.updateWorldMatrix(true, false);
        const leftPt = new THREE.Vector3(-planterW * 0.56, 0.02, 0.42)
          .applyMatrix4(stageGroup.matrixWorld)
          .project(camera);
        const rightPt = new THREE.Vector3(planterW * 0.56, 0.02, 0.42)
          .applyMatrix4(stageGroup.matrixWorld)
          .project(camera);

        socleBoundsRef.current = {
          left: offsetX + (leftPt.x * 0.5 + 0.5) * hostRect.width,
          right: offsetX + (rightPt.x * 0.5 + 0.5) * hostRect.width,
          y: offsetY + (-leftPt.y * 0.5 + 0.5) * hostRect.height,
        };
      }
    };

    const updateSize = () => {
      const w = host.clientWidth || 1280;
      const h = host.clientHeight || 580;
      const aspect = w / h;
      camera.aspect = aspect;

      if (w >= 1024) {
        const zDist = 8.65;
        baseCamPos.set(0.0, 2.02, zDist);
        camTarget.set(0.0, 1.72, 0);
        const vFovRad = THREE.MathUtils.degToRad(camera.fov);
        const halfH = Math.tan(vFovRad / 2) * zDist;
        const halfW = halfH * aspect;
        // Clean right-side museum placement: zero overlap with left H1, generous headroom above crown
        const xAnchor = THREE.MathUtils.clamp(halfW * 0.49, 2.05, 2.85);
        stageGroup.position.set(xAnchor, 0, 0);
        stageGroup.scale.setScalar(w >= 1280 ? 1.02 : 0.94);
      } else if (w >= 640) {
        const zDist = 9.0;
        baseCamPos.set(0.0, 2.02, zDist);
        camTarget.set(0.0, 1.72, 0);
        stageGroup.position.set(1.55, 0, 0);
        stageGroup.scale.setScalar(0.88);
      } else {
        const zDist = 9.2 * (1.05 / Math.max(aspect, 0.82));
        baseCamPos.set(0.0, 1.98, Math.min(zDist, 11.2));
        camTarget.set(0.0, 1.72, 0);
        stageGroup.position.set(0.0, 0, 0);
        stageGroup.scale.setScalar(0.92);
      }

      camera.position.copy(baseCamPos);
      camera.lookAt(camTarget);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      projectTipsToPage();
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(host);

    const smoothPointer = new THREE.Vector2(0, 0);
    const camOffset = new THREE.Vector2(0, 0);
    const handlePointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      smoothPointer.x = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      smoothPointer.y = THREE.MathUtils.clamp(-(((e.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let projTimer = 0;
    const tmpQuat = new THREE.Quaternion();
    const swayQuat = new THREE.Quaternion();
    const swayAxis = new THREE.Vector3(0, 0, 1);

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        elapsed += dt;

        // Calm zen wind respiration of branches
        treeGroup.rotation.z = Math.sin(elapsed * 0.55) * 0.016;
        treeGroup.rotation.x = Math.cos(elapsed * 0.4) * 0.008;

        // Gentle museum parallax on pointer move
        camOffset.x += (smoothPointer.x * 0.22 - camOffset.x) * Math.min(1, dt * 2.8);
        camOffset.y += (smoothPointer.y * 0.08 - camOffset.y) * Math.min(1, dt * 2.8);
        camera.position.x = baseCamPos.x + camOffset.x;
        camera.position.y = baseCamPos.y + camOffset.y;
        camera.lookAt(camTarget);

        // Delicate leaf flutter across the canopy
        const windWave = Math.sin(elapsed * 0.85);
        for (let i = 0; i < canopyLeaves.length; i++) {
          const leaf = canopyLeaves[i];
          const flutter =
            Math.sin(elapsed * 1.65 + leaf.phase) * 0.06 * leaf.tierWeight +
            windWave * 0.028 * leaf.tierWeight;
          dummy.position.set(
            leaf.basePos.x + flutter * 0.14,
            leaf.basePos.y + Math.cos(elapsed * 1.3 + leaf.phase) * 0.007,
            leaf.basePos.z
          );
          swayQuat.setFromAxisAngle(swayAxis, flutter);
          tmpQuat.copy(leaf.baseQuat).multiply(swayQuat);
          dummy.quaternion.copy(tmpQuat);
          dummy.scale.setScalar(leaf.scale);
          dummy.updateMatrix();
          canopyMesh.setMatrixAt(i, dummy.matrix);
        }
        canopyMesh.instanceMatrix.needsUpdate = true;

        projTimer += dt;
        if (projTimer >= 0.25) {
          projTimer = 0;
          projectTipsToPage();
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);

      createdGeometries.forEach((g) => g.dispose());
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      concreteTex.dispose();
      gravelTex.dispose();
      barkTex.dispose();
      concreteMat.dispose();
      aluminumMat.dispose();
      gravelMat.dispose();
      stoneMat.dispose();
      barkMat.dispose();
      leafMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [emitTipsRef, socleBoundsRef, pageContainerRef]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full select-none"
    />
  );
};

export default HeroMomiji3D;

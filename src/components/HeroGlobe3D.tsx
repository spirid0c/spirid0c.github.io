import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Image as ImageIcon, Move } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CityNode {
  id: 'bordeaux' | 'tokyo' | 'hangzhou';
  code: string;
  name: { en: string; fr: string };
  coords: string;
  lat: number;
  lon: number;
  summary: { en: string; fr: string };
  linkLabel: { en: string; fr: string };
  slug: string;
  accent: string;
}

const CITIES: CityNode[] = [
  {
    id: 'tokyo',
    code: 'TYO',
    name: { en: 'Tokyo · Japan', fr: 'Tokyo · Japon' },
    coords: '35.68°N 139.69°E',
    lat: 35.68,
    lon: 139.69,
    summary: {
      en: 'UTokyo IIS · DLX Design Lab — Built Moisture Commons (Three.js + ATmega328P HMI).',
      fr: 'UTokyo IIS · DLX Design Lab — Conception de Moisture Commons (Three.js + IHM ATmega328P).',
    },
    linkLabel: { en: 'Open Moisture Commons', fr: 'Voir Moisture Commons' },
    slug: 'moisture-commons',
    accent: '#38BDF8',
  },
  {
    id: 'hangzhou',
    code: 'HGH',
    name: { en: 'Hangzhou · China', fr: 'Hangzhou · Chine' },
    coords: '30.27°N 120.15°E',
    lat: 30.27,
    lon: 120.15,
    summary: {
      en: 'ACM VINCI 2026 Art & Media Gallery — 1st Author exhibited work (16 / 65 accepted).',
      fr: 'ACM VINCI 2026 Art & Media Gallery — Œuvre exposée en 1er auteur (16 / 65 retenues).',
    },
    linkLabel: { en: 'See Exhibition Details', fr: "Voir l'exposition" },
    slug: 'moisture-commons',
    accent: '#F59E0B',
  },
  {
    id: 'bordeaux',
    code: 'BDX',
    name: { en: 'Bordeaux · France', fr: 'Bordeaux · France' },
    coords: '44.84°N 0.58°W',
    lat: 44.84,
    lon: -0.58,
    summary: {
      en: "IUT GEII · Univ. of Bordeaux · AeroDIODE (2027) · Prospect'iA SaaS & RF/SDR Labs.",
      fr: "IUT GEII · Univ. de Bordeaux · AeroDIODE (2027) · SaaS Prospect'iA & Projets RF/SDR.",
    },
    linkLabel: { en: "Explore Prospect'iA", fr: "Voir Prospect'iA" },
    slug: 'prospectia-solvia',
    accent: '#60A5FA',
  },
];

// Simplified real-world landmass polygons [lon, lat] for crisp dot-matrix Earth
const LAND_POLYGONS: [number, number][][] = [
  // Europe (incl. France, UK, Scandinavia, Iberia, Italy, Balkans)
  [
    [-10, 36], [-9, 43], [-2, 43], [-5, 48], [2, 51], [8, 54], [10, 58], [5, 61],
    [15, 69], [28, 70], [42, 66], [48, 56], [40, 46], [28, 41], [23, 37], [15, 38],
    [12, 44], [6, 43], [0, 39], [-5, 36],
  ],
  // UK & Ireland
  [[-10, 51], [-6, 55], [-2, 58], [2, 53], [1, 50], [-6, 50]],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [25, 32], [33, 31], [43, 12],
    [51, 12], [41, -3], [40, -15], [33, -26], [20, -35], [14, -22], [9, -2],
    [2, 6], [-8, 5], [-16, 11],
  ],
  // Eurasia / Asia (Russia, Middle East, India, China, SE Asia, Korea)
  [
    [28, 41], [40, 46], [48, 56], [42, 66], [68, 72], [105, 74], [140, 72],
    [172, 66], [162, 58], [142, 54], [135, 44], [129, 35], [122, 40], [122, 31],
    [118, 24], [109, 20], [109, 12], [102, 10], [100, 14], [95, 18], [88, 22],
    [80, 8], [72, 20], [66, 25], [56, 26], [52, 24], [44, 13], [35, 29], [36, 37],
  ],
  // Japan Archipelago
  [[130, 31], [133, 34], [139, 35], [141, 39], [145, 44], [141, 45], [139, 41], [136, 37], [131, 34]],
  // Indonesia / Philippines
  [[96, 5], [106, -6], [118, -8], [126, -6], [116, 2], [104, 1]],
  [[120, 14], [125, 18], [126, 8], [121, 7]],
  // Australia & New Zealand
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [143, -11], [153, -26],
    [150, -37], [138, -35], [128, -32], [115, -34], [113, -26],
  ],
  [[167, -46], [174, -41], [178, -37], [173, -35], [170, -43]],
  // North America
  [
    [-166, 65], [-140, 70], [-95, 70], [-65, 62], [-55, 51], [-66, 44],
    [-75, 35], [-81, 25], [-90, 29], [-97, 26], [-97, 18], [-87, 14],
    [-78, 8], [-86, 11], [-105, 19], [-115, 31], [-124, 41], [-125, 50],
    [-138, 59], [-155, 58],
  ],
  // Greenland
  [[-52, 60], [-42, 65], [-20, 75], [-25, 82], [-56, 81], [-60, 72]],
  // South America
  [
    [-78, 9], [-62, 11], [-50, 1], [-35, -6], [-39, -18], [-48, -26],
    [-58, -38], [-68, -54], [-74, -50], [-72, -35], [-71, -18], [-81, -5],
  ],
];

function pointInPolygon(lon: number, lat: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lon: number, lat: number): boolean {
  for (let i = 0; i < LAND_POLYGONS.length; i++) {
    if (pointInPolygon(lon, lat, LAND_POLYGONS[i])) return true;
  }
  return false;
}

function latLonToVec3(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  return [cosLat * Math.sin(lon), Math.sin(lat), cosLat * Math.cos(lon)];
}

function rotatePoint(
  v: [number, number, number],
  rotY: number,
  rotX: number
): [number, number, number] {
  // Rotate around Y (longitude)
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const x1 = v[0] * cy - v[2] * sy;
  const z1 = v[0] * sy + v[2] * cy;
  const y1 = v[1];

  // Rotate around X (latitude tilt)
  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const y2 = y1 * cx - z1 * sx;
  const z2 = y1 * sx + z1 * cx;

  return [x1, y2, z2];
}

function buildArcPoints(
  a: [number, number, number],
  b: [number, number, number],
  segments = 44,
  lift = 0.24
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const sinO = Math.sin(omega) || 1;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const s0 = Math.sin((1 - t) * omega) / sinO;
    const s1 = Math.sin(t * omega) / sinO;
    const altitude = 1 + Math.sin(t * Math.PI) * lift;
    pts.push([
      (a[0] * s0 + b[0] * s1) * altitude,
      (a[1] * s0 + b[1] * s1) * altitude,
      (a[2] * s0 + b[2] * s1) * altitude,
    ]);
  }
  return pts;
}

// Precompute Fibonacci-sphere Earth dots once at module load (< 2ms)
const EARTH_DOTS: { v: [number, number, number]; land: boolean }[] = (() => {
  const dots: { v: [number, number, number]; land: boolean }[] = [];
  const N = 1650;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = (Math.atan2(x, z) * 180) / Math.PI;
    const land = isLand(lon, lat);
    if (land || i % 4 === 0) {
      dots.push({ v: [x, y, z], land });
    }
  }
  return dots;
})();

const CITY_VECS = CITIES.map((c) => ({
  city: c,
  v: latLonToVec3(c.lat, c.lon),
}));

const ARCS = [
  {
    pts: buildArcPoints(
      latLonToVec3(44.84, -0.58),
      latLonToVec3(35.68, 139.69),
      52,
      0.27
    ),
    color: '#38BDF8',
    speed: 0.22,
    offset: 0,
  },
  {
    pts: buildArcPoints(
      latLonToVec3(35.68, 139.69),
      latLonToVec3(30.27, 120.15),
      28,
      0.13
    ),
    color: '#F59E0B',
    speed: 0.34,
    offset: 0.35,
  },
  {
    pts: buildArcPoints(
      latLonToVec3(44.84, -0.58),
      latLonToVec3(30.27, 120.15),
      48,
      0.21
    ),
    color: '#818CF8',
    speed: 0.18,
    offset: 0.65,
  },
];

// Subtle atmospheric IsoGSM-inspired moisture wisps orbiting the globe
const MOISTURE_STREAMS = Array.from({ length: 18 }, (_, i) => ({
  lat: -32 + ((i * 37) % 72),
  lonOffset: (i * 49) % 360,
  speed: 0.12 + (i % 4) * 0.04,
  len: 16 + (i % 3) * 8,
}));

export const HeroGlobe3D: React.FC = () => {
  const { lang, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [viewMode, setViewMode] = useState<'globe' | 'photo'>('globe');
  const [selectedCityId, setSelectedCityId] = useState<CityNode['id']>('tokyo');

  // Mutable animation state inside ref for zero-re-render 60 FPS loop
  const stateRef = useRef({
    // Center around Eurasia (lon ~65°E, lat ~34°N) so Bordeaux, Hangzhou & Tokyo are visible right away
    rotY: (-65 * Math.PI) / 180,
    rotX: (32 * Math.PI) / 180,
    targetRotY: null as number | null,
    targetRotX: null as number | null,
    velY: 0.0022,
    dragging: false,
    lastX: 0,
    lastY: 0,
    dragDistance: 0,
    projectedCities: [] as { id: CityNode['id']; x: number; y: number; visible: boolean }[],
    hoveredCityId: null as CityNode['id'] | null,
  });

  const selectedCity = CITIES.find((c) => c.id === selectedCityId) ?? CITIES[0];

  const focusCity = (city: CityNode) => {
    setSelectedCityId(city.id);
    // Target rotation brings (lat, lon) right in front of the viewer
    stateRef.current.targetRotY = (-city.lon * Math.PI) / 180;
    stateRef.current.targetRotX = (city.lat * 0.85 * Math.PI) / 180;
    stateRef.current.velY = 0;
  };

  useEffect(() => {
    if (viewMode !== 'globe') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const st = stateRef.current;

      // Update rotation (target SLERP or gentle idle spin + inertia)
      if (st.targetRotY !== null && st.targetRotX !== null && !st.dragging) {
        // Shortest angular diff on Y
        let diffY = st.targetRotY - st.rotY;
        while (diffY > Math.PI) diffY -= Math.PI * 2;
        while (diffY < -Math.PI) diffY += Math.PI * 2;
        const diffX = st.targetRotX - st.rotX;
        st.rotY += diffY * 0.085;
        st.rotX += diffX * 0.085;
        if (Math.abs(diffY) < 0.004 && Math.abs(diffX) < 0.004) {
          st.targetRotY = null;
          st.targetRotX = null;
        }
      } else if (!st.dragging) {
        st.rotY += st.velY;
        // Blend inertia smoothly back into natural west-to-east Earth rotation
        st.velY += (-0.0018 - st.velY) * 0.03;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.51;
      const R = Math.min(w, h) * 0.4;

      // 1. Subtle deep-space radial atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.38);
      glow.addColorStop(0, 'rgba(37, 99, 235, 0.22)');
      glow.addColorStop(0.55, 'rgba(29, 78, 216, 0.09)');
      glow.addColorStop(1, 'rgba(9, 13, 22, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // 2. Globe body sphere shading
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.3,
        cy - R * 0.32,
        R * 0.08,
        cx,
        cy,
        R
      );
      sphereGrad.addColorStop(0, '#172554');
      sphereGrad.addColorStop(0.6, '#0E172A');
      sphereGrad.addColorStop(1, '#070B14');
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Thin crisp atmosphere rim
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.32)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // 3. Engineering Lat/Lon Graticule
      ctx.lineWidth = 0.7;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 8) {
          const p = rotatePoint(latLonToVec3(lat, lon), st.rotY, st.rotX);
          if (p[2] > 0) {
            const sx = cx + p[0] * R;
            const sy = cy - p[1] * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = lat === 0 ? 'rgba(96, 165, 250, 0.18)' : 'rgba(148, 163, 184, 0.1)';
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 8) {
          const p = rotatePoint(latLonToVec3(lat, lon), st.rotY, st.rotX);
          if (p[2] > 0) {
            const sx = cx + p[0] * R;
            const sy = cy - p[1] * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
        ctx.stroke();
      }

      // 4. Dotted World Continents
      for (let i = 0; i < EARTH_DOTS.length; i++) {
        const d = EARTH_DOTS[i];
        const p = rotatePoint(d.v, st.rotY, st.rotX);
        if (p[2] <= -0.05) continue;
        const depth = Math.max(0, Math.min(1, (p[2] + 0.05) / 1.05));
        const sx = cx + p[0] * R;
        const sy = cy - p[1] * R;
        if (d.land) {
          ctx.fillStyle = `rgba(191, 219, 254, ${0.22 + depth * 0.68})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.05 + depth * 0.75, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(96, 165, 250, ${0.06 + depth * 0.12})`;
          ctx.fillRect(sx, sy, 1, 1);
        }
      }

      // 5. Atmospheric Moisture Streams (Moisture Commons homage)
      for (let i = 0; i < MOISTURE_STREAMS.length; i++) {
        const m = MOISTURE_STREAMS[i];
        const baseLon = ((m.lonOffset + elapsed * m.speed * 42) % 360) - 180;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 6; s++) {
          const lon = baseLon + (s / 6) * m.len;
          const lat = m.lat + Math.sin((lon * Math.PI) / 90) * 5;
          const v = latLonToVec3(lat, lon);
          const p = rotatePoint([v[0] * 1.03, v[1] * 1.03, v[2] * 1.03], st.rotY, st.rotX);
          if (p[2] > 0.08) {
            const sx = cx + p[0] * R;
            const sy = cy - p[1] * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 6. Great-Circle Geodesic Arcs (Bordeaux <-> Tokyo <-> Hangzhou) + Traveling Signal Pulses
      for (let aIdx = 0; aIdx < ARCS.length; aIdx++) {
        const arc = ARCS[aIdx];
        ctx.beginPath();
        let started = false;
        for (let i = 0; i < arc.pts.length; i++) {
          const p = rotatePoint(arc.pts[i], st.rotY, st.rotX);
          if (p[2] > -0.15) {
            const sx = cx + p[0] * R;
            const sy = cy - p[1] * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = arc.color;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Traveling glowing packet along the arc
        const tPulse = (elapsed * arc.speed + arc.offset) % 1;
        const pIdx = Math.min(arc.pts.length - 1, Math.floor(tPulse * (arc.pts.length - 1)));
        const pp = rotatePoint(arc.pts[pIdx], st.rotY, st.rotX);
        if (pp[2] > -0.1) {
          const px = cx + pp[0] * R;
          const py = cy - pp[1] * R;
          const pGlow = ctx.createRadialGradient(px, py, 0, px, py, 9);
          pGlow.addColorStop(0, '#FFFFFF');
          pGlow.addColorStop(0.35, arc.color);
          pGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = pGlow;
          ctx.beginPath();
          ctx.arc(px, py, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 7. Interactive City Pins (Bordeaux, Tokyo, Hangzhou)
      const projected: { id: CityNode['id']; x: number; y: number; visible: boolean }[] = [];
      for (let i = 0; i < CITY_VECS.length; i++) {
        const { city, v } = CITY_VECS[i];
        const p = rotatePoint(v, st.rotY, st.rotX);
        const sx = cx + p[0] * R;
        const sy = cy - p[1] * R;
        const visible = p[2] > 0.05;
        projected.push({ id: city.id, x: sx, y: sy, visible });
        if (!visible) continue;

        const isSelected = city.id === selectedCityId;
        const isHovered = city.id === st.hoveredCityId;

        // Pulsing radar ring
        const pulse = (elapsed * 0.9 + i * 0.33) % 1;
        ctx.beginPath();
        ctx.arc(sx, sy, 4 + pulse * (isSelected ? 15 : 10), 0, Math.PI * 2);
        ctx.strokeStyle = city.accent;
        ctx.globalAlpha = (1 - pulse) * (isSelected ? 0.85 : 0.45);
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Core dot
        ctx.beginPath();
        ctx.arc(sx, sy, isSelected || isHovered ? 4.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = city.accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Clean mono tag label
        const label = city.code;
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        const tw = ctx.measureText(label).width;
        const lx = sx + 8;
        const ly = sy - 11;
        ctx.fillStyle = isSelected ? 'rgba(29, 78, 216, 0.92)' : 'rgba(11, 15, 25, 0.82)';
        ctx.strokeStyle = isSelected ? 'rgba(147, 197, 253, 0.9)' : 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(lx, ly, tw + 10, 17, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.fillText(label, lx + 5, ly + 12);
      }
      st.projectedCities = projected;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [viewMode, selectedCityId]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = stateRef.current;
    st.dragging = true;
    st.targetRotY = null;
    st.targetRotX = null;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.dragDistance = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = stateRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (st.dragging) {
      const dx = e.clientX - st.lastX;
      const dy = e.clientY - st.lastY;
      st.lastX = e.clientX;
      st.lastY = e.clientY;
      st.dragDistance += Math.abs(dx) + Math.abs(dy);
      st.rotY -= dx * 0.0085;
      st.rotX = Math.max(-1.05, Math.min(1.05, st.rotX + dy * 0.0085));
      st.velY = -dx * 0.003;
      return;
    }

    // Hit-test city pins for hover feedback
    let found: CityNode['id'] | null = null;
    for (const pc of st.projectedCities) {
      if (pc.visible && Math.hypot(mx - pc.x, my - pc.y) < 18) {
        found = pc.id;
        break;
      }
    }
    st.hoveredCityId = found;
    e.currentTarget.style.cursor = found ? 'pointer' : 'grab';
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = stateRef.current;
    st.dragging = false;
    if (st.dragDistance < 6) {
      const rect = e.currentTarget.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (const pc of st.projectedCities) {
        if (pc.visible && Math.hypot(mx - pc.x, my - pc.y) < 22) {
          const city = CITIES.find((c) => c.id === pc.id);
          if (city) focusCity(city);
          break;
        }
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-surface shadow-sm">
      {/* Top Interactive Viewport (3D Globe or VINCI Exhibition Photo) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090D16] sm:aspect-[16/11]">
        {viewMode === 'globe' ? (
          <>
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={() => {
                stateRef.current.dragging = false;
                stateRef.current.hoveredCityId = null;
              }}
              className="h-full w-full touch-none select-none"
              aria-label={
                lang === 'en'
                  ? 'Interactive 3D Earth showing international trajectory connecting Bordeaux, Tokyo, and Hangzhou'
                  : 'Globe 3D interactif reliant Bordeaux, Tokyo et Hangzhou'
              }
            />

            {/* Top-left telemetry pill */}
            <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-2 rounded bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-sky-300 backdrop-blur-sm ring-1 ring-white/10">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{selectedCity.coords}</span>
            </div>

            {/* Bottom-left drag hint */}
            <div className="pointer-events-none absolute bottom-3 left-3.5 hidden items-center gap-1.5 rounded bg-ink/70 px-2 py-0.5 font-mono text-[10px] text-slate-300/90 backdrop-blur-sm sm:inline-flex">
              <Move className="h-3 w-3 text-sky-400" aria-hidden="true" />
              <span>{lang === 'en' ? 'Drag to orbit · Click pins' : 'Glisser pour tourner · Cliquer un point'}</span>
            </div>
          </>
        ) : (
          <Link to="/projects/moisture-commons" className="group block h-full w-full">
            <img
              src="/images/moisture-vinci-hangzhou.webp"
              alt={
                lang === 'en'
                  ? "Raindrop's Journey Across the Globe (#182) exhibited at VINCI 2026 Art & Media Gallery in Hangzhou"
                  : "Exposition Raindrop's Journey Across the Globe (#182) à VINCI 2026 Art & Media Gallery à Hangzhou"
              }
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute left-3.5 top-3.5 rounded bg-ink/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-paper backdrop-blur-sm">
              ACM VINCI 2026 · HANGZHOU
            </span>
          </Link>
        )}

        {/* Top-Right Clean Mode Switch: 3D Globe | VINCI Photo */}
        <div className="absolute right-3 top-3 inline-flex items-center rounded-md bg-ink/85 p-0.5 font-mono text-[10px] backdrop-blur-md ring-1 ring-white/15">
          <button
            type="button"
            onClick={() => setViewMode('globe')}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 font-medium transition-colors ${
              viewMode === 'globe'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Globe2 className="h-3 w-3" aria-hidden="true" />
            <span>3D</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('photo')}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 font-medium transition-colors ${
              viewMode === 'photo'
                ? 'bg-cobalt-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3 w-3" aria-hidden="true" />
            <span>VINCI</span>
          </button>
        </div>
      </div>

      {/* Interactive City Selector + Dynamic Project Summary */}
      <div className="border-t border-hairline p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {CITIES.map((city) => {
            const active = city.id === selectedCityId;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  setViewMode('globe');
                  focusCity(city);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                  active
                    ? 'bg-ink text-paper'
                    : 'border border-hairline bg-paper text-muted hover:border-ink/40 hover:text-ink'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: city.accent }}
                />
                <span>{t(city.name)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs leading-relaxed text-muted">{t(selectedCity.summary)}</p>
          <Link
            to={`/projects/${selectedCity.slug}`}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold text-cobalt-700 hover:underline"
          >
            <span>{t(selectedCity.linkLabel)}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

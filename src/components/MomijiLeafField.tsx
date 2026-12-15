import React, { useEffect, useRef } from 'react';
import type { ProjectedBranchTip } from './HeroMomiji3D';

interface MomijiLeafFieldProps {
  pageContainerRef: React.RefObject<HTMLDivElement>;
  emitTipsRef: React.MutableRefObject<ProjectedBranchTip[]>;
  socleBoundsRef: React.MutableRefObject<{ left: number; right: number; y: number } | null>;
}

type LedgeKind = 'paragraph' | 'cta' | 'hero-floor' | 'socle' | 'logos-line' | 'toc-row';

interface Ledge {
  id: string;
  kind: LedgeKind;
  left: number;
  right: number;
  y: number;
  maxStack: number;
  catchChance: number;
  /** Visual Z-depth spread in screen pixels (front-to-back horizontal shelf thickness) */
  depthSpreadPx: number;
  buckets: number[];
}

interface Leaf {
  state: 'falling' | 'settled' | 'swept';
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetDriftVx: number;
  size: number;
  rot: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  swayPhase: number;
  swayFreq: number;
  swayAmp: number;
  color: string;
  undersideColor: string;
  veinColor: string;
  alpha: number;
  age: number;
  fadingOut: boolean;
  noCatchTimer: number;
  ledgeId: string | null;
  bucketIdx: number;
  /** Depth layer -1 (back of horizontal pile) .. +1 (front edge of horizontal pile) */
  depthZ: number;
  /** Natural mound slope lean angle when resting against neighboring leaves */
  pileSlope: number;
  /** Smooth 0 -> 1 transition as leaf lays down horizontally into the Z-plane */
  settleProgress: number;
  /** Stack tier index inside the pile (for painter's order sorting) */
  stackTier: number;
}

const LEAF_PALETTE: { fill: string; underside: string; vein: string }[] = [
  { fill: '#7A1E21', underside: '#4D1114', vein: 'rgba(255, 224, 216, 0.22)' },
  { fill: '#9E2A2B', underside: '#631719', vein: 'rgba(255, 232, 224, 0.24)' },
  { fill: '#B53835', underside: '#731E1D', vein: 'rgba(255, 236, 228, 0.26)' },
  { fill: '#CA4640', underside: '#822622', vein: 'rgba(255, 240, 232, 0.28)' },
  { fill: '#6B191D', underside: '#420E11', vein: 'rgba(255, 220, 214, 0.20)' },
  { fill: '#C45B3E', underside: '#7D3421', vein: 'rgba(255, 238, 226, 0.24)' },
];

const BUCKET_PX = 20;
const MAX_TOTAL_LEAVES = 110;
const MAX_SETTLED_LEAVES = 92;
// Calm, contemplative zen rhythm (~1 leaf every 1.7 to 2.8 seconds)
const SPAWN_INTERVAL_MIN = 1.65;
const SPAWN_INTERVAL_MAX = 2.8;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function traceMomijiPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, 5.2 * s);
  ctx.lineTo(-5.2 * s, 9.2 * s);
  ctx.lineTo(-10.5 * s, 5.8 * s);
  ctx.lineTo(-6.1 * s, 2.0 * s);
  ctx.lineTo(-14.6 * s, 0.3 * s);
  ctx.lineTo(-11.6 * s, -4.8 * s);
  ctx.lineTo(-5.0 * s, -2.9 * s);
  ctx.lineTo(-5.8 * s, -9.4 * s);
  ctx.lineTo(0, -17.0 * s);
  ctx.lineTo(5.8 * s, -9.4 * s);
  ctx.lineTo(5.0 * s, -2.9 * s);
  ctx.lineTo(11.6 * s, -4.8 * s);
  ctx.lineTo(14.6 * s, 0.3 * s);
  ctx.lineTo(6.1 * s, 2.0 * s);
  ctx.lineTo(10.5 * s, 5.8 * s);
  ctx.lineTo(5.2 * s, 9.2 * s);
  ctx.closePath();
}

/**
 * Draws a crisp 5-lobe Kyoto Momiji leaf:
 * - Airborne ('falling' | 'swept'): full 3D tumbling flutter.
 * - Settled ('settled'): true foreshortened horizontal XZ plane projection receding in Z-depth
 *   (scale(1, ~0.35) applied BEFORE yaw rotate(rot)) so leaves rest flat on horizontal ledges
 *   and build realistic 3D mounds rather than looking pasted flat against the vertical screen.
 */
function drawMomijiLeaf(ctx: CanvasRenderingContext2D, leaf: Leaf) {
  const s = leaf.size / 26;

  ctx.save();
  ctx.translate(leaf.x, leaf.y);
  ctx.globalAlpha = leaf.alpha;

  if (leaf.state === 'settled') {
    const p = leaf.settleProgress;
    // Perspective foreshortening of horizontal XZ plane (~21° elevation matching the 3D concrete socle)
    const zScale = 0.88 + (leaf.depthZ * 0.5 + 0.5) * 0.22; // back leaves slightly smaller, front slightly closer
    const flatPitch = 0.32 + (leaf.depthZ * 0.5 + 0.5) * 0.1; // ~0.32..0.42 vertical squash for true horizontal lie
    const currentPitch = 0.72 * (1 - p) + flatPitch * p;

    // 1) Soft tight contact shadow resting directly beneath the leaf on the horizontal shelf
    ctx.save();
    ctx.translate(1.2, 1.8);
    ctx.rotate(leaf.pileSlope * p);
    ctx.scale(zScale, zScale * currentPitch);
    ctx.rotate(leaf.rot);
    ctx.fillStyle = `rgba(18, 22, 30, ${(0.22 * p).toFixed(3)})`;
    traceMomijiPath(ctx, s);
    ctx.fill();
    ctx.restore();

    // 2) Subtle paper-thin curled rim underside (adds crisp 3D depth to stacked horizontal leaves)
    ctx.save();
    ctx.translate(0, 1.05 * p);
    ctx.rotate(leaf.pileSlope * p);
    ctx.scale(zScale, zScale * currentPitch);
    ctx.rotate(leaf.rot);
    ctx.fillStyle = leaf.undersideColor;
    traceMomijiPath(ctx, s);
    ctx.fill();
    ctx.restore();

    // 3) Top horizontal sunlit leaf face (foreshortened in Z first, then rotated in horizontal XZ plane)
    ctx.rotate(leaf.pileSlope * p);
    ctx.scale(zScale, zScale * currentPitch);
    ctx.rotate(leaf.rot);
    ctx.fillStyle = leaf.color;
    traceMomijiPath(ctx, s);
    ctx.fill();

    // Delicate veins along horizontal plane
    ctx.strokeStyle = leaf.veinColor;
    ctx.lineWidth = Math.max(0.55, 0.8 * s);
    ctx.beginPath();
    ctx.moveTo(0, 4 * s);
    ctx.lineTo(0, -12.5 * s);
    ctx.moveTo(0, 3 * s);
    ctx.lineTo(-10.5 * s, -2.2 * s);
    ctx.moveTo(0, 3 * s);
    ctx.lineTo(10.5 * s, -2.2 * s);
    ctx.stroke();

    // Slender stem
    ctx.strokeStyle = leaf.undersideColor;
    ctx.lineWidth = Math.max(0.75, 1.05 * s);
    ctx.beginPath();
    ctx.moveTo(0, 4.8 * s);
    ctx.quadraticCurveTo(1.4 * s, 9.5 * s, 0.6 * s, 13.0 * s);
    ctx.stroke();

    ctx.restore();
    return;
  }

  // Airborne tumbling / gliding leaf
  const tiltScale = 0.25 + 0.75 * Math.abs(Math.cos(leaf.tilt));
  ctx.shadowColor = 'rgba(18, 22, 30, 0.12)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 3.5;
  ctx.shadowOffsetY = 6.5;

  ctx.rotate(leaf.rot);
  ctx.scale(1, tiltScale);
  ctx.fillStyle = Math.cos(leaf.tilt) >= 0 ? leaf.color : leaf.undersideColor;
  traceMomijiPath(ctx, s);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  ctx.strokeStyle = leaf.veinColor;
  ctx.lineWidth = Math.max(0.6, 0.82 * s);
  ctx.beginPath();
  ctx.moveTo(0, 4 * s);
  ctx.lineTo(0, -12.5 * s);
  ctx.moveTo(0, 3 * s);
  ctx.lineTo(-10.5 * s, -2.2 * s);
  ctx.moveTo(0, 3 * s);
  ctx.lineTo(10.5 * s, -2.2 * s);
  ctx.stroke();

  ctx.strokeStyle = leaf.color;
  ctx.lineWidth = Math.max(0.8, 1.1 * s);
  ctx.beginPath();
  ctx.moveTo(0, 4.8 * s);
  ctx.quadraticCurveTo(1.4 * s, 9.5 * s, 0.6 * s, 13.4 * s);
  ctx.stroke();

  ctx.restore();
}

export const MomijiLeafField: React.FC<MomijiLeafFieldProps> = ({
  pageContainerRef,
  emitTipsRef,
  socleBoundsRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = pageContainerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || window.innerWidth;
    let height = Math.max(container.scrollHeight, container.clientHeight, window.innerHeight);
    let ledges: Ledge[] = [];
    const leaves: Leaf[] = [];

    const ledgeConfig = (
      kind: LedgeKind
    ): { maxStack: number; catchChance: number; depthSpreadPx: number } => {
      switch (kind) {
        case 'paragraph':
          return { maxStack: 4, catchChance: 0.36, depthSpreadPx: 6.5 };
        case 'cta':
          return { maxStack: 3, catchChance: 0.34, depthSpreadPx: 5.5 };
        case 'socle':
          return { maxStack: 8, catchChance: 0.58, depthSpreadPx: 18 };
        case 'hero-floor':
          return { maxStack: 7, catchChance: 0.54, depthSpreadPx: 14 };
        case 'logos-line':
          return { maxStack: 4, catchChance: 0.36, depthSpreadPx: 9 };
        case 'toc-row':
          return { maxStack: 4, catchChance: 0.38, depthSpreadPx: 8 };
      }
    };

    const measureLedges = () => {
      const cRect = container.getBoundingClientRect();
      const prevBucketsMap = new Map<string, number[]>();
      ledges.forEach((l) => prevBucketsMap.set(l.id, l.buckets));

      const nextLedges: Ledge[] = [];

      const socle = socleBoundsRef.current;
      if (socle && socle.right > socle.left) {
        const padLeft = Math.max(0, socle.left - 80);
        const padRight = Math.min(width, socle.right + 80);
        const bucketCount = Math.max(1, Math.ceil((padRight - padLeft) / BUCKET_PX));
        const cfg = ledgeConfig('socle');
        const old = prevBucketsMap.get('socle-base');
        const buckets = Array.from({ length: bucketCount }, (_, i) => (old && old[i] ? old[i] : 0));
        nextLedges.push({
          id: 'socle-base',
          kind: 'socle',
          left: padLeft,
          right: padRight,
          y: socle.y,
          maxStack: cfg.maxStack,
          catchChance: cfg.catchChance,
          depthSpreadPx: cfg.depthSpreadPx,
          buckets,
        });
      }

      const nodes = container.querySelectorAll<HTMLElement>('[data-leaf-ledge]');
      nodes.forEach((el, idx) => {
        const kind = (el.dataset.leafLedge as LedgeKind) || 'toc-row';
        const r = el.getBoundingClientRect();
        if (r.width < 20 || r.height === 0) return;

        const id = `${kind}-${idx}`;
        const left = Math.max(0, r.left - cRect.left + (kind === 'paragraph' ? 4 : 0));
        const right = Math.min(width, r.right - cRect.left - (kind === 'paragraph' ? 4 : 0));
        const y = r.top - cRect.top - (kind === 'paragraph' ? 2 : 1);
        const bucketCount = Math.max(1, Math.ceil((right - left) / BUCKET_PX));
        const cfg = ledgeConfig(kind);
        const old = prevBucketsMap.get(id);
        const buckets = Array.from({ length: bucketCount }, (_, i) => (old && old[i] ? old[i] : 0));

        nextLedges.push({
          id,
          kind,
          left,
          right,
          y,
          maxStack: cfg.maxStack,
          catchChance: cfg.catchChance,
          depthSpreadPx: cfg.depthSpreadPx,
          buckets,
        });
      });

      nextLedges.sort((a, b) => a.y - b.y);
      ledges = nextLedges;
    };

    const updateCanvasSize = () => {
      width = container.clientWidth || window.innerWidth;
      height = Math.max(container.scrollHeight, container.clientHeight, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureLedges();
    };

    updateCanvasSize();

    const releaseFromLedge = (leaf: Leaf) => {
      if (!leaf.ledgeId) return;
      const ledge = ledges.find((l) => l.id === leaf.ledgeId);
      if (ledge && leaf.bucketIdx >= 0 && leaf.bucketIdx < ledge.buckets.length) {
        ledge.buckets[leaf.bucketIdx] = Math.max(0, ledge.buckets[leaf.bucketIdx] - 1);
      }
      leaf.ledgeId = null;
      leaf.bucketIdx = -1;
    };

    const pickPalette = () => LEAF_PALETTE[Math.floor(Math.random() * LEAF_PALETTE.length)];

    // Starts with ZERO leaves on paragraphs or floor — leaves fall calmly one by one
    const spawnLeaf = () => {
      if (leaves.length >= MAX_TOTAL_LEAVES) {
        let oldest: Leaf | null = null;
        for (const l of leaves) {
          if (l.state === 'settled' && !l.fadingOut && (!oldest || l.age > oldest.age)) {
            oldest = l;
          }
        }
        if (oldest) oldest.fadingOut = true;
        return;
      }

      const tips = emitTipsRef.current;
      let startX: number;
      let startY: number;
      let depthHint = Math.random();

      if (tips.length > 0) {
        const tip = tips[Math.floor(Math.random() * tips.length)];
        startX = tip.x + (Math.random() - 0.5) * 40;
        startY = tip.y + (Math.random() - 0.5) * 20;
        depthHint = tip.depth;
      } else {
        startX = width * (0.58 + Math.random() * 0.28);
        startY = 95 + Math.random() * 140;
      }

      const pal = pickPalette();
      const carriesLeft = Math.random() < 0.54;
      const targetDriftVx = carriesLeft
        ? -(28 + Math.random() * 42)
        : (Math.random() - 0.56) * 24;
      const scaleDepth = 0.88 + depthHint * 0.3;

      leaves.push({
        state: 'falling',
        x: startX,
        y: startY,
        vx: targetDriftVx,
        vy: 30 + Math.random() * 20, // calm slow autumn glide
        targetDriftVx,
        size: (14.5 + Math.random() * 6.5) * scaleDepth,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.15,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 1.25 + Math.random() * 1.25,
        swayPhase: Math.random() * Math.PI * 2,
        swayFreq: 1.15 + Math.random() * 0.8,
        swayAmp: 22 + Math.random() * 22,
        color: pal.fill,
        undersideColor: pal.underside,
        veinColor: pal.vein,
        alpha: 0.95,
        age: 0,
        fadingOut: false,
        noCatchTimer: 0.3,
        ledgeId: null,
        bucketIdx: -1,
        depthZ: (Math.random() - 0.5) * 2, // -1 (back) .. +1 (front)
        pileSlope: 0,
        settleProgress: 0,
        stackTier: 0,
      });
    };

    // -----------------------------------------------------------------------
    // RESPONSIVE MOUSE SWEEP & SCROLL GUST
    // -----------------------------------------------------------------------
    let prevPointerX = -9999;
    let prevPointerY = -9999;
    let prevPointerT = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const cRect = container.getBoundingClientRect();
      const mx = e.clientX - cRect.left;
      const my = e.clientY - cRect.top;
      const now = performance.now();
      const dt = Math.max((now - prevPointerT) / 1000, 0.008);

      if (prevPointerX > -9000) {
        const dx = mx - prevPointerX;
        const dy = my - prevPointerY;
        const rawVx = clamp(dx / dt, -1600, 1600);
        const rawVy = clamp(dy / dt, -1600, 1600);
        const speed = Math.hypot(rawVx, rawVy);

        if (speed > 18) {
          const sweepRadius = 94;
          for (let i = 0; i < leaves.length; i++) {
            const leaf = leaves[i];
            if (leaf.fadingOut) continue;

            const dist = Math.hypot(leaf.x - mx, leaf.y - my);
            if (dist > sweepRadius) continue;

            const influence = Math.pow(1 - dist / sweepRadius, 1.25);

            if (leaf.state === 'settled') {
              if (speed > 75 || influence > 0.38) {
                releaseFromLedge(leaf);
                leaf.state = 'swept';
                leaf.settleProgress = 0;
                leaf.noCatchTimer = 0.48;
                const boost = Math.min(speed / 360, 1.55);
                leaf.vx =
                  rawVx * 0.36 * influence +
                  (Math.random() - 0.5) * 90 * boost;
                leaf.vy =
                  -(82 + Math.random() * 115) * (0.55 + influence * 0.75) +
                  Math.min(0, rawVy * 0.18);
                leaf.vRot = Math.sign(rawVx || 1) * (2.5 + Math.random() * 4.0) * influence;
                leaf.vTilt = 3.2 + Math.random() * 3.4;
              } else {
                leaf.x += dx * 0.22 * influence;
                leaf.rot += dx * 0.012 * influence;
              }
            } else {
              leaf.vx += rawVx * 0.085 * influence;
              leaf.vy += rawVy * 0.045 * influence - 15 * influence;
              leaf.vRot += (rawVx >= 0 ? 1 : -1) * 0.5 * influence;
            }
          }
        }
      }

      prevPointerX = mx;
      prevPointerY = my;
      prevPointerT = now;
    };

    let lastScrollY = window.scrollY;
    let scrollGustCooldown = 0;
    const handleScroll = () => {
      if (scrollGustCooldown > 0) return;
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      if (delta > 55 && window.scrollY < 700) {
        spawnLeaf();
        scrollGustCooldown = 2.4;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const ro = new ResizeObserver(updateCanvasSize);
    ro.observe(container);

    // -----------------------------------------------------------------------
    // 60 FPS ANIMATION, Z-DEPTH MOUND PHYSICS & PAINTER'S SORT RENDER LOOP
    // -----------------------------------------------------------------------
    let rafId = 0;
    let lastTime = performance.now();
    let spawnTimer = 0;
    // First leaf detaches gently 0.75s after arrival from a completely clean page
    let nextSpawnDelay = 0.75;
    let remeasureTimer = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        if (scrollGustCooldown > 0) scrollGustCooldown = Math.max(0, scrollGustCooldown - dt);

        remeasureTimer += dt;
        if (remeasureTimer > 1.2) {
          remeasureTimer = 0;
          measureLedges();
        }

        spawnTimer += dt;
        if (spawnTimer >= nextSpawnDelay) {
          spawnTimer = 0;
          nextSpawnDelay =
            SPAWN_INTERVAL_MIN + Math.random() * (SPAWN_INTERVAL_MAX - SPAWN_INTERVAL_MIN);
          spawnLeaf();
        }

        ctx.clearRect(0, 0, width, height);

        let settledCount = 0;
        for (let i = 0; i < leaves.length; i++) {
          if (leaves[i].state === 'settled') settledCount++;
        }

        if (settledCount > MAX_SETTLED_LEAVES) {
          let oldest: Leaf | null = null;
          for (const l of leaves) {
            if (l.state === 'settled' && !l.fadingOut && (!oldest || l.age > oldest.age)) {
              oldest = l;
            }
          }
          if (oldest) oldest.fadingOut = true;
        }

        const settledList: Leaf[] = [];
        const airborneList: Leaf[] = [];

        for (let i = leaves.length - 1; i >= 0; i--) {
          const leaf = leaves[i];
          leaf.age += dt;

          if (leaf.fadingOut) {
            leaf.alpha -= dt * 0.35;
            if (leaf.alpha <= 0.01) {
              releaseFromLedge(leaf);
              leaves.splice(i, 1);
              continue;
            }
          }

          if (leaf.noCatchTimer > 0) {
            leaf.noCatchTimer = Math.max(0, leaf.noCatchTimer - dt);
          }

          if (leaf.state === 'settled') {
            if (leaf.settleProgress < 1) {
              leaf.settleProgress = Math.min(1, leaf.settleProgress + dt * 4.2);
            }
            settledList.push(leaf);
          } else if (leaf.state === 'swept') {
            const drag = Math.pow(0.18, dt);
            leaf.vx *= drag;
            leaf.vy += 260 * dt;
            leaf.vy *= Math.pow(0.46, dt);

            leaf.x += leaf.vx * dt;
            leaf.y += leaf.vy * dt;
            leaf.rot += leaf.vRot * dt;
            leaf.tilt += leaf.vTilt * dt;
            leaf.vRot *= Math.pow(0.28, dt);

            if (leaf.vy > 28 && leaf.noCatchTimer <= 0.14) {
              leaf.state = 'falling';
              leaf.vy = 32 + Math.random() * 18;
              leaf.vx = leaf.vx * 0.4;
              leaf.targetDriftVx = (Math.random() - 0.55) * 24;
            }
            airborneList.push(leaf);
          } else {
            const prevY = leaf.y;
            leaf.swayPhase += leaf.swayFreq * dt;
            const swayVx = Math.cos(leaf.swayPhase) * leaf.swayAmp;
            const glideLift = Math.abs(Math.sin(leaf.swayPhase)) * 10;

            leaf.vx += (leaf.targetDriftVx - leaf.vx) * Math.min(1, dt * 1.3);

            leaf.x += (leaf.vx + swayVx) * dt;
            leaf.y += Math.max(16, leaf.vy - glideLift) * dt;
            leaf.rot += (leaf.vRot + Math.cos(leaf.swayPhase) * 0.6) * dt;
            leaf.tilt += leaf.vTilt * dt;

            if (leaf.noCatchTimer <= 0) {
              for (let j = 0; j < ledges.length; j++) {
                const ledge = ledges[j];
                if (leaf.x < ledge.left || leaf.x > ledge.right) continue;

                const bIdx = Math.min(
                  ledge.buckets.length - 1,
                  Math.max(0, Math.floor((leaf.x - ledge.left) / BUCKET_PX))
                );
                const currentStack = ledge.buckets[bIdx];
                // Compute true 3D mound target Y combining Z-depth shelf offset + pile mound height
                const zDepthOffset = leaf.depthZ * (ledge.depthSpreadPx * 0.5);
                const moundLift = currentStack * 2.6;
                const landingY = ledge.y + zDepthOffset - moundLift;

                if (prevY <= landingY + 3 && leaf.y >= landingY - 2) {
                  if (currentStack < ledge.maxStack && Math.random() < ledge.catchChance) {
                    leaf.state = 'settled';
                    leaf.y = landingY - Math.random() * 1.4;
                    leaf.vx = 0;
                    leaf.vy = 0;
                    leaf.vRot = 0;
                    leaf.vTilt = 0;
                    leaf.settleProgress = 0.08;
                    leaf.stackTier = currentStack;
                    // Natural gentle mound tilt based on neighboring bucket heights
                    const leftH = bIdx > 0 ? ledge.buckets[bIdx - 1] : 0;
                    const rightH =
                      bIdx < ledge.buckets.length - 1 ? ledge.buckets[bIdx + 1] : 0;
                    leaf.pileSlope =
                      clamp((leftH - rightH) * 0.045, -0.16, 0.16) +
                      (Math.random() - 0.5) * 0.14;
                    leaf.ledgeId = ledge.id;
                    leaf.bucketIdx = bIdx;
                    ledge.buckets[bIdx] += 1;
                    break;
                  } else {
                    leaf.noCatchTimer = 0.24;
                  }
                }
              }
            }

            if (leaf.state === 'settled') settledList.push(leaf);
            else airborneList.push(leaf);
          }

          if (leaf.y > height + 40 || leaf.x < -60 || leaf.x > width + 60) {
            releaseFromLedge(leaf);
            leaves.splice(i, 1);
          }
        }

        // Painter's order for settled piles: back-to-front in Z depth, bottom-to-top in mound tier
        settledList.sort((a, b) => {
          const zDiff = a.depthZ - b.depthZ;
          if (Math.abs(zDiff) > 0.15) return zDiff;
          return a.stackTier - b.stackTier;
        });

        for (let i = 0; i < settledList.length; i++) {
          drawMomijiLeaf(ctx, settledList[i]);
        }
        for (let i = 0; i < airborneList.length; i++) {
          drawMomijiLeaf(ctx, airborneList[i]);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pageContainerRef, emitTipsRef, socleBoundsRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 select-none"
    />
  );
};

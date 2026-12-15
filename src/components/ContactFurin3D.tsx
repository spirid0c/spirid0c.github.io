import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Generates a refined Japanese handmade washi paper texture for the hanging tanzaku strip,
 * echoing the portfolio's mineral concrete + Momiji crimson aesthetic.
 */
function createWashiTanzakuTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Mineral warm-grey handmade washi base
  ctx.fillStyle = '#f3f2ef';
  ctx.fillRect(0, 0, w, h);

  // Delicate organic washi fibers
  let seed = 4173;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 650; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 8 + rand() * 26;
    const angle = (rand() - 0.5) * Math.PI;
    ctx.strokeStyle =
      rand() > 0.5 ? 'rgba(170, 166, 158, 0.22)' : 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 0.7 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }

  // Subtle architectural border inset
  ctx.strokeStyle = 'rgba(17, 20, 25, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, w - 32, h - 32);

  // Momiji crimson top architectural accent bar
  ctx.fillStyle = '#9E2A2B';
  ctx.fillRect(16, 16, w - 32, 16);

  // Delicate minimalist vertical calligraphy / studio motif ("風鈴" - Furin)
  ctx.fillStyle = 'rgba(17, 20, 25, 0.74)';
  ctx.font = '500 44px "Noto Serif JP", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('風', w / 2, 240);
  ctx.fillText('鈴', w / 2, 315);

  // Minimal hairline divider
  ctx.strokeStyle = 'rgba(17, 20, 25, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 22, 392);
  ctx.lineTo(w / 2 + 22, 392);
  ctx.stroke();

  // Tiny Tokyo/Bordeaux architectural subtitle
  ctx.fillStyle = 'rgba(71, 80, 94, 0.78)';
  ctx.font = '600 15px "IBM Plex Mono", monospace';
  ctx.fillText('TOKYO · BDX', w / 2, 442);

  // Traditional minimalist crimson hanko square seal near bottom
  const sealSize = 36;
  const sealX = w / 2 - sealSize / 2;
  const sealY = h - 132;
  ctx.strokeStyle = '#9E2A2B';
  ctx.lineWidth = 3;
  ctx.strokeRect(sealX, sealY, sealSize, sealSize);
  ctx.fillStyle = '#9E2A2B';
  ctx.font = '700 14px "IBM Plex Mono", monospace';
  ctx.fillText('LP', w / 2, sealY + sealSize / 2 + 1);

  // Thin bottom crimson hem
  ctx.fillStyle = '#9E2A2B';
  ctx.fillRect(16, h - 26, w - 32, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a refined contemporary Edo Furin bell profile (LatheGeometry).
 */
function createFurinBellGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  // Inner lip -> outer lip -> curved bell wall -> rounded dome shoulder -> small top aperture
  const profile: [number, number][] = [
    [0.055, 0.0], // top hole
    [0.14, -0.015],
    [0.24, -0.06],
    [0.34, -0.14],
    [0.42, -0.26],
    [0.46, -0.4],
    [0.465, -0.53],
    [0.445, -0.66],
    [0.435, -0.74],
    [0.455, -0.79], // delicate contemporary flared lower rim
    [0.43, -0.8], // rounded bottom edge
    [0.415, -0.74],
    [0.425, -0.65],
    [0.442, -0.52],
    [0.436, -0.4],
    [0.395, -0.27],
    [0.315, -0.155],
    [0.22, -0.08],
    [0.12, -0.036],
    [0.055, -0.022],
  ];

  profile.forEach(([r, y]) => pts.push(new THREE.Vector2(r, y)));
  return new THREE.LatheGeometry(pts, 48);
}

const ContactFurin3D: React.FC = () => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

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
    renderer.toneMappingExposure = 1.08;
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
    scene.environmentIntensity = 0.85;

    // Crisp telephoto vertical framing showing top aluminum mount -> bell -> full tanzaku ribbon
    const camera = new THREE.PerspectiveCamera(28, 0.6, 0.1, 30);
    const baseCamPos = new THREE.Vector3(0.0, -1.65, 7.6);
    const camTarget = new THREE.Vector3(0.0, -1.78, 0.0);
    camera.position.copy(baseCamPos);
    camera.lookAt(camTarget);

    // -----------------------------------------------------------------------
    // GALLERY LIGHTING & VERTICAL CONCRETE WALL SHADOW CATCHER
    // -----------------------------------------------------------------------
    const hemi = new THREE.HemisphereLight('#f6f8fc', '#9aa3b0', 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fff9f4', 1.85);
    keyLight.position.set(3.4, 2.2, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -4.8;
    keyLight.shadow.camera.right = 4.8;
    keyLight.shadow.camera.top = 2.0;
    keyLight.shadow.camera.bottom = -5.2;
    keyLight.shadow.bias = -0.0006;
    keyLight.shadow.radius = 5;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#d8e6ff', 1.05);
    rimLight.position.set(-3.6, 0.4, 2.4);
    scene.add(rimLight);

    // Wide shadow-catcher wall behind the hanging Furin so shadow never clips on wide swings
    const wallShadowGeo = new THREE.PlaneGeometry(18, 14);
    const wallShadowMat = new THREE.ShadowMaterial({
      color: 0x161c26,
      opacity: 0.12,
    });
    const wallShadow = new THREE.Mesh(wallShadowGeo, wallShadowMat);
    wallShadow.position.set(0, -1.8, -0.95);
    wallShadow.receiveShadow = true;
    scene.add(wallShadow);

    // -----------------------------------------------------------------------
    // MATERIALS (Brushed Aluminum, Smoked Architectural Glass, Silk, Washi)
    // -----------------------------------------------------------------------
    const aluminumMat = new THREE.MeshStandardMaterial({
      color: '#c4ccd6',
      metalness: 0.88,
      roughness: 0.24,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: '#252a33',
      metalness: 0.65,
      roughness: 0.36,
    });
    const cordMat = new THREE.MeshStandardMaterial({
      color: '#2d333d',
      roughness: 0.9,
      metalness: 0.05,
    });
    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      color: '#9E2A2B',
      roughness: 0.35,
      metalness: 0.2,
    });
    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#c8d2de',
      metalness: 0.04,
      roughness: 0.07,
      transmission: 0.72,
      transparent: true,
      opacity: 0.86,
      ior: 1.48,
      thickness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      side: THREE.DoubleSide,
    });

    const washiTex = createWashiTanzakuTexture();
    const tanzakuMat = new THREE.MeshStandardMaterial({
      map: washiTex,
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    const createdGeometries: THREE.BufferGeometry[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      createdGeometries.push(g);
      return g;
    };

    // -----------------------------------------------------------------------
    // 1. FIXED ARCHITECTURAL MOUNT AT TOP (y = 0)
    // -----------------------------------------------------------------------
    const mountGroup = new THREE.Group();
    mountGroup.position.set(0, 0.02, 0);
    scene.add(mountGroup);

    // Thin brushed-aluminum architectural lintel bar & mounting pin
    const lintelBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.35, 0.026, 0.04)),
      aluminumMat
    );
    lintelBar.castShadow = true;
    mountGroup.add(lintelBar);

    const pinCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.06, 20)),
      darkMetalMat
    );
    pinCap.position.y = -0.03;
    pinCap.castShadow = true;
    mountGroup.add(pinCap);

    // -----------------------------------------------------------------------
    // 2. COUPLED PENDULUM 1: UPPER SILK CORD + SMOKED GLASS BELL
    // -----------------------------------------------------------------------
    const bellPivot = new THREE.Group();
    bellPivot.position.set(0, -0.04, 0);
    scene.add(bellPivot);

    const upperCordLen = 0.56;
    const upperCord = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.006, 0.006, upperCordLen, 8)),
      cordMat
    );
    upperCord.position.y = -upperCordLen / 2;
    upperCord.castShadow = true;
    bellPivot.add(upperCord);

    // Brushed aluminum crown collar on top of glass bell
    const bellTopY = -upperCordLen;
    const crownCollar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.072, 0.088, 0.045, 24)),
      aluminumMat
    );
    crownCollar.position.y = bellTopY + 0.005;
    crownCollar.castShadow = true;
    bellPivot.add(crownCollar);

    // Subtle crimson accent ring around collar
    const accentRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.082, 0.009, 12, 28)),
      crimsonAccentMat
    );
    accentRing.rotation.x = Math.PI / 2;
    accentRing.position.y = bellTopY - 0.015;
    bellPivot.add(accentRing);

    // Smoked glass bell body
    const bellGeo = trackGeo(createFurinBellGeometry());
    const bellMesh = new THREE.Mesh(bellGeo, smokedGlassMat);
    bellMesh.position.y = bellTopY;
    bellMesh.castShadow = true;
    bellPivot.add(bellMesh);

    // Hairline metallic rim highlight at the bottom lip of the smoked glass bell
    const lowerRimHighlight = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.442, 0.006, 10, 48)),
      aluminumMat
    );
    lowerRimHighlight.rotation.x = Math.PI / 2;
    lowerRimHighlight.position.y = bellTopY - 0.785;
    bellPivot.add(lowerRimHighlight);

    // -----------------------------------------------------------------------
    // 3. COUPLED PENDULUM 2: INTERNAL BRUSHED-ALUMINUM STRIKER (ZETSU)
    // -----------------------------------------------------------------------
    const clapperPivot = new THREE.Group();
    clapperPivot.position.set(0, bellTopY - 0.04, 0);
    bellPivot.add(clapperPivot);

    const clapperCordLen = 0.62;
    const clapperCord = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.005, 0.005, clapperCordLen, 8)),
      cordMat
    );
    clapperCord.position.y = -clapperCordLen / 2;
    clapperPivot.add(clapperCord);

    // Machined brushed-aluminum striker cylinder
    const striker = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.14, 20)),
      aluminumMat
    );
    striker.position.y = -clapperCordLen - 0.05;
    striker.castShadow = true;
    clapperPivot.add(striker);

    // -----------------------------------------------------------------------
    // 4. COUPLED PENDULUM 3: LOWER CORD + FLEXIBLE WASHI TANZAKU PAPER STRIP
    // -----------------------------------------------------------------------
    const tanzakuPivot = new THREE.Group();
    tanzakuPivot.position.set(0, -clapperCordLen - 0.12, 0);
    clapperPivot.add(tanzakuPivot);

    const lowerCordLen = 0.34;
    const lowerCord = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.005, 0.005, lowerCordLen, 8)),
      cordMat
    );
    lowerCord.position.y = -lowerCordLen / 2;
    lowerCord.castShadow = true;
    tanzakuPivot.add(lowerCord);

    // Small dark graphite clasp bead above paper ribbon
    const claspBead = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.024, 14, 14)),
      darkMetalMat
    );
    claspBead.position.y = -lowerCordLen;
    claspBead.castShadow = true;
    tanzakuPivot.add(claspBead);

    // Subdivided flexible washi tanzaku strip (deforms smoothly in real time!)
    const ribbonW = 0.36;
    const ribbonH = 1.24;
    const ribbonSegsX = 4;
    const ribbonSegsY = 24;
    const ribbonGeo = trackGeo(new THREE.PlaneGeometry(ribbonW, ribbonH, ribbonSegsX, ribbonSegsY));
    // Shift geometry so top edge sits at local y = 0 (clean natural hinge)
    ribbonGeo.translate(0, -ribbonH / 2, 0);

    // Store rest positions for organic traveling paper wave deformation
    const ribbonPosAttr = ribbonGeo.attributes.position as THREE.BufferAttribute;
    const restRibbonPos = new Float32Array(ribbonPosAttr.array.length);
    restRibbonPos.set(ribbonPosAttr.array);

    const ribbonMesh = new THREE.Mesh(ribbonGeo, tanzakuMat);
    ribbonMesh.position.y = -lowerCordLen - 0.012;
    ribbonMesh.castShadow = true;
    ribbonMesh.receiveShadow = true;
    tanzakuPivot.add(ribbonMesh);

    // -----------------------------------------------------------------------
    // COUPLED PENDULUM STATE & SILKY MOUSE BREEZE INTERACTION
    // -----------------------------------------------------------------------
    let bellAngleZ = 0.02;
    let bellVelZ = 0;
    let bellAngleX = 0;
    let bellVelX = 0;

    let clapperAngleZ = 0.03;
    let clapperVelZ = 0;
    let clapperAngleX = 0;
    let clapperVelX = 0;

    let ribbonAngleZ = 0.04;
    let ribbonVelZ = 0;
    let ribbonAngleX = 0.02;
    let ribbonVelX = 0;
    let ribbonYaw = 0.14;
    let ribbonYawVel = 0;

    let gustForceX = 0;
    let gustForceZ = 0;

    let prevPx = -9999;
    let prevPy = -9999;
    let prevPt = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const now = performance.now();
      const dt = Math.max((now - prevPt) / 1000, 0.008);
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      // Expand breeze sensitivity slightly outside the Furin canvas so nearby cursor passes wake it gently
      const margin = 120;
      const near =
        px >= -margin &&
        px <= rect.width + margin &&
        py >= -margin &&
        py <= rect.height + margin;

      if (near && prevPx > -9000) {
        const dx = px - prevPx;
        const dy = py - prevPy;
        const vx = THREE.MathUtils.clamp(dx / dt, -1400, 1400);
        const vy = THREE.MathUtils.clamp(dy / dt, -1400, 1400);

        const cx = rect.width * 0.5;
        const cy = rect.height * 0.58;
        const dist = Math.hypot(px - cx, py - cy);
        const maxDist = Math.max(rect.width, rect.height) * 0.85;
        const prox = Math.max(0, 1 - dist / maxDist);

        if (prox > 0.05 && Math.hypot(vx, vy) > 20) {
          const impulse = (vx / 820) * prox;
          gustForceX = THREE.MathUtils.clamp(gustForceX + impulse * 0.95, -2.0, 2.0);
          gustForceZ = THREE.MathUtils.clamp(gustForceZ + (vy / 1400) * prox * 0.45, -1.0, 1.0);
          ribbonYawVel = THREE.MathUtils.clamp(ribbonYawVel + impulse * 2.8, -3.8, 3.8);
          bellVelZ += impulse * 0.36;
          clapperVelZ += impulse * 0.72;
        }
      }

      prevPx = px;
      prevPy = py;
      prevPt = now;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const updateSize = () => {
      const w = host.clientWidth || 520;
      const h = host.clientHeight || 470;
      camera.aspect = w / h;
      // Keep constant vertical scale regardless of wide horizontal swing space
      camera.position.z = w < 260 ? 8.2 : 7.45;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(host);

    // -----------------------------------------------------------------------
    // 60 FPS COUPLED PENDULUM & WASHI PAPER WAVE SIMULATION
    // -----------------------------------------------------------------------
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      if (!document.hidden) {
        elapsed += dt;

        // Soft, multi-harmonic serene room breeze (same calm tempo as HomePage maple)
        const ambientWindX =
          Math.sin(elapsed * 0.62) * 0.28 +
          Math.sin(elapsed * 1.37 + 1.1) * 0.14 +
          Math.cos(elapsed * 0.29) * 0.12;
        const ambientWindZ =
          Math.cos(elapsed * 0.51 + 0.6) * 0.14 + Math.sin(elapsed * 1.08) * 0.08;

        // Smooth decay of interactive cursor gust
        const gustDecay = Math.pow(0.18, dt);
        gustForceX *= gustDecay;
        gustForceZ *= gustDecay;

        const totalWindX = ambientWindX + gustForceX;
        const totalWindZ = ambientWindZ + gustForceZ;

        // 1) Glass bell pendulum (free generous swing with zero artificial clipping wall)
        const bellAccZ = -5.6 * bellAngleZ - 0.78 * bellVelZ + totalWindX * 0.34;
        const bellAccX = -5.6 * bellAngleX - 0.78 * bellVelX + totalWindZ * 0.24;
        bellVelZ += bellAccZ * dt;
        bellAngleZ = THREE.MathUtils.clamp(bellAngleZ + bellVelZ * dt, -0.42, 0.42);
        bellVelX += bellAccX * dt;
        bellAngleX = THREE.MathUtils.clamp(bellAngleX + bellVelX * dt, -0.28, 0.28);

        bellPivot.rotation.z = bellAngleZ;
        bellPivot.rotation.x = bellAngleX;

        // 2) Internal aluminum striker (coupled + slightly livelier)
        const clapperAccZ =
          -10.2 * clapperAngleZ - 1.1 * clapperVelZ - bellAccZ * 0.38 + totalWindX * 0.62;
        const clapperAccX =
          -10.2 * clapperAngleX - 1.1 * clapperVelX - bellAccX * 0.38 + totalWindZ * 0.45;
        clapperVelZ += clapperAccZ * dt;
        clapperAngleZ = THREE.MathUtils.clamp(clapperAngleZ + clapperVelZ * dt, -0.45, 0.45);
        clapperVelX += clapperAccX * dt;
        clapperAngleX = THREE.MathUtils.clamp(clapperAngleX + clapperVelX * dt, -0.32, 0.32);

        clapperPivot.rotation.z = clapperAngleZ;
        clapperPivot.rotation.x = clapperAngleX;

        // 3) Washi paper tanzaku ribbon (free flowing expressive arc over the dark card if pushed)
        const ribAccZ =
          -7.2 * ribbonAngleZ - 1.35 * ribbonVelZ + totalWindX * 1.65 - clapperAccZ * 0.25;
        const ribAccX =
          -7.2 * ribbonAngleX - 1.35 * ribbonVelX + totalWindZ * 1.15;
        ribbonVelZ += ribAccZ * dt;
        ribbonAngleZ = THREE.MathUtils.clamp(ribbonAngleZ + ribbonVelZ * dt, -0.88, 0.88);
        ribbonVelX += ribAccX * dt;
        ribbonAngleX = THREE.MathUtils.clamp(ribbonAngleX + ribbonVelX * dt, -0.58, 0.58);

        // Gentle yaw twist of the paper strip in air currents
        const yawTarget = Math.sin(elapsed * 0.48) * 0.28 + totalWindX * 0.35;
        const yawAcc = -3.4 * (ribbonYaw - yawTarget) - 1.35 * ribbonYawVel;
        ribbonYawVel += yawAcc * dt;
        ribbonYaw += ribbonYawVel * dt;

        tanzakuPivot.rotation.z = ribbonAngleZ;
        tanzakuPivot.rotation.x = ribbonAngleX;
        tanzakuPivot.rotation.y = ribbonYaw;

        // 4) Real-time subtle traveling paper bend wave along the 24 vertical segments of the tanzaku
        const waveAmp = 0.032 + Math.min(Math.abs(totalWindX) * 0.042, 0.085);
        for (let i = 0; i < ribbonPosAttr.count; i++) {
          const rx = restRibbonPos[i * 3];
          const ry = restRibbonPos[i * 3 + 1]; // 0 at top -> -ribbonH at bottom
          const tNorm = Math.min(1, Math.max(0, -ry / ribbonH));
          // Flex increases smoothly from fixed top hinge (0) to free lower tail (tNorm^1.7)
          const flex = Math.pow(tNorm, 1.7);
          const bendZ =
            Math.sin(elapsed * 2.1 - tNorm * 3.1) * waveAmp * flex +
            totalWindZ * 0.09 * flex;
          const bendX =
            Math.cos(elapsed * 1.7 - tNorm * 2.4) * waveAmp * 0.55 * flex +
            totalWindX * 0.08 * flex;
          // Delicate horizontal paper cup curl across width
          const edgeCurl = (rx * rx) * 0.16 * flex;

          ribbonPosAttr.setXYZ(i, rx + bendX, ry, bendZ + edgeCurl);
        }
        ribbonPosAttr.needsUpdate = true;
        ribbonGeo.computeVertexNormals();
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
      wallShadowGeo.dispose();
      wallShadowMat.dispose();
      washiTex.dispose();
      aluminumMat.dispose();
      darkMetalMat.dispose();
      cordMat.dispose();
      crimsonAccentMat.dispose();
      smokedGlassMat.dispose();
      tanzakuMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none h-[340px] w-full select-none sm:h-[420px] lg:h-[470px]"
    />
  );
};

export default ContactFurin3D;

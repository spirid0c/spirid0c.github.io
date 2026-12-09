import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Radio } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RfRadarSimProps {
  mode: 'graves-pdoa' | 'hb9cv-cardioid';
}

const LAMBDA_GRAVES = 299.792458 / 143.05; // ~2.0957 m
const UCA_RADIUS = 0.52; // m (~lambda/4 circular array radius)

export const RfRadarSim: React.FC<RfRadarSimProps> = ({ mode }) => {
  const { lang } = useLanguage();
  const isFr = lang === 'fr';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [angleDeg, setAngleDeg] = useState<number>(mode === 'graves-pdoa' ? 38 : 25);
  const [autoSweep, setAutoSweep] = useState<boolean>(true);
  const draggingRef = useRef<boolean>(false);

  // Smooth auto-sweep animation
  useEffect(() => {
    if (!autoSweep) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!draggingRef.current) {
        setAngleDeg((prev) => (prev + dt * 22) % 360);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoSweep]);

  const thetaRad = (angleDeg * Math.PI) / 180;

  // Compute live physical antenna phases (5-element circular KrakenSDR array)
  const ucaPhasesDeg = Array.from({ length: 5 }, (_, k) => {
    const alpha = (k * 2 * Math.PI) / 5;
    const phaseRad = ((2 * Math.PI * UCA_RADIUS) / LAMBDA_GRAVES) * Math.cos(thetaRad - alpha);
    const deg = (((phaseRad * 180) / Math.PI + 540) % 360) - 180;
    return deg;
  });

  // Compute HB9CV relative gain at current target bearing (antenna boresight = 0 deg North/Top)
  const hb9cvGainLinear = (() => {
    // 2-element phased array: d = lambda/8 (45 deg), phase shift = -135 deg -> cardioid peak at 0 deg, null at 180 deg
    const psi = (Math.PI / 4) * Math.cos(thetaRad) - (3 * Math.PI) / 4;
    // Normalized amplitude |1 + e^(j*psi)| / max
    const re = 1 + Math.cos(psi);
    const im = Math.sin(psi);
    const mag = Math.hypot(re, im);
    // Max at theta=0: psi = -pi/2 -> mag = sqrt(2)
    return Math.max(0.06, Math.min(1, mag / Math.SQRT2));
  })();
  const hb9cvRelDb = 20 * Math.log10(hb9cvGainLinear);

  // Draw live HiDPI Polar Radar / Pattern Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 250;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.41;

    ctx.clearRect(0, 0, size, size);

    // Dark lab oscilloscope polar background
    ctx.beginPath();
    ctx.arc(cx, cy, R + 8, 0, Math.PI * 2);
    ctx.fillStyle = '#0A0F1A';
    ctx.fill();
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Concentric range rings
    [0.33, 0.66, 1].forEach((f) => {
      ctx.beginPath();
      ctx.arc(cx, cy, R * f, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    });

    // Crosshairs
    for (let deg = 0; deg < 360; deg += 45) {
      const a = ((deg - 90) * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // Polar Pattern Curve
    ctx.beginPath();
    for (let d = 0; d <= 360; d += 2) {
      const phi = (d * Math.PI) / 180;
      let mag = 0;
      if (mode === 'graves-pdoa') {
        // Coherent 5-element UCA beamformer steered toward thetaRad
        let re = 0;
        let im = 0;
        for (let k = 0; k < 5; k++) {
          const alpha = (k * 2 * Math.PI) / 5;
          const phaseDiff =
            ((2 * Math.PI * UCA_RADIUS) / LAMBDA_GRAVES) *
            (Math.cos(phi - alpha) - Math.cos(thetaRad - alpha));
          re += Math.cos(phaseDiff);
          im += Math.sin(phaseDiff);
        }
        mag = Math.hypot(re, im) / 5;
      } else {
        // HB9CV Cardioid pattern pointing North (0 deg)
        const psi = (Math.PI / 4) * Math.cos(phi) - (3 * Math.PI) / 4;
        mag = Math.min(1, Math.hypot(1 + Math.cos(psi), Math.sin(psi)) / Math.SQRT2);
      }
      const rad = R * (0.1 + 0.88 * mag);
      const px = cx + Math.sin(phi) * rad;
      const py = cy - Math.cos(phi) * rad;
      if (d === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = mode === 'graves-pdoa' ? 'rgba(56, 189, 248, 0.18)' : 'rgba(52, 211, 153, 0.18)';
    ctx.fill();
    ctx.strokeStyle = mode === 'graves-pdoa' ? '#38BDF8' : '#34D399';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Draw 5 UCA elements or HB9CV dipole bars at center
    if (mode === 'graves-pdoa') {
      for (let k = 0; k < 5; k++) {
        const alpha = (k * 2 * Math.PI) / 5;
        const ex = cx + Math.sin(alpha) * 16;
        const ey = cy - Math.cos(alpha) * 16;
        ctx.beginPath();
        ctx.arc(ex, ey, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#93C5FD';
        ctx.fill();
      }
    } else {
      // HB9CV driven + director bars
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy + 5);
      ctx.lineTo(cx + 14, cy + 5);
      ctx.moveTo(cx - 11, cy - 6);
      ctx.lineTo(cx + 11, cy - 6);
      ctx.moveTo(cx, cy + 5);
      ctx.lineTo(cx, cy - 6);
      ctx.stroke();
    }

    // Target bearing ray + interactive target blip
    const tx = cx + Math.sin(thetaRad) * (R * 0.92);
    const ty = cy - Math.cos(thetaRad) * (R * 0.92);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.75)';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(tx, ty, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Cardinal labels
    ctx.font = '600 9.5px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#94A3B8';
    ctx.textAlign = 'center';
    ctx.fillText('0°', cx, cy - R + 12);
    ctx.fillText('180°', cx, cy + R - 5);
    ctx.textAlign = 'left';
    ctx.fillText('90°', cx + R - 20, cy + 3);
    ctx.textAlign = 'right';
    ctx.fillText('270°', cx - R + 24, cy + 3);
  }, [angleDeg, mode, thetaRad]);

  const updateAngleFromPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const deg = ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
    setAngleDeg(deg);
  };

  return (
    <div className="my-8 rounded-xl border border-hairline bg-surface p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
        <div className="flex items-center gap-2">
          <Radio className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt-700">
            {mode === 'graves-pdoa'
              ? isFr
                ? 'SIMULATEUR INTERACTIF · RADIOGONIOMÉTRIE 5 ANTENNES (143,05 MHZ)'
                : 'INTERACTIVE DEMO · 5-ANTENNA PDOA BEAMFORMER (143.05 MHZ)'
              : isFr
                ? 'SIMULATEUR INTERACTIF · DIAGRAMME CARDIOÏDE HB9CV (144 MHZ)'
                : 'INTERACTIVE DEMO · HB9CV CARDIOID RADIATION PATTERN (144 MHZ)'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAutoSweep((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-[10.5px] font-medium text-ink transition-colors hover:border-cobalt-700"
        >
          {autoSweep ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{autoSweep ? (isFr ? 'Pause balayage' : 'Pause sweep') : isFr ? 'Auto-balayage' : 'Auto-sweep'}</span>
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        {/* Polar Canvas */}
        <div className="flex flex-col items-center md:col-span-5">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              setAutoSweep(false);
              e.currentTarget.setPointerCapture(e.pointerId);
              updateAngleFromPointer(e);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) updateAngleFromPointer(e);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            className="h-[250px] w-[250px] cursor-crosshair touch-none rounded-full"
            aria-label={isFr ? 'Radar polaire interactif' : 'Interactive polar RF radar'}
          />
          <p className="mt-2 font-mono text-[10.5px] text-muted">
            {isFr ? 'Cliquez ou glissez la cible orange sur 360°' : 'Click or drag the amber target across 360°'}
          </p>
        </div>

        {/* Live Telemetry & Controls */}
        <div className="space-y-4 md:col-span-7">
          <div>
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-muted">
                {isFr ? 'Azimut cible (Θ)' : 'Target Bearing (Θ)'}
              </span>
              <span className="font-bold text-ink tabular-nums">{Math.round(angleDeg)}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={Math.round(angleDeg)}
              onChange={(e) => {
                setAutoSweep(false);
                setAngleDeg(Number(e.target.value));
              }}
              aria-label="Target azimuth angle"
              className="mt-1.5 w-full accent-cobalt-700"
            />
          </div>

          {mode === 'graves-pdoa' ? (
            <>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-lg border border-hairline bg-paper p-2.5">
                  <div className="font-mono text-[10px] uppercase text-muted">λ (143.05 MHz)</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-ink tabular-nums">2.096 m</div>
                </div>
                <div className="rounded-lg border border-hairline bg-paper p-2.5">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {isFr ? 'Gain Cohérent' : 'Array Gain'}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-signal-700 tabular-nums">+7.0 dB</div>
                </div>
                <div className="rounded-lg border border-hairline bg-paper p-2.5">
                  <div className="font-mono text-[10px] uppercase text-muted">Max Δt</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-cobalt-700 tabular-nums">
                    {((2 * UCA_RADIUS) / 0.299792).toFixed(2)} ns
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
                  {isFr ? 'Déphasages relatifs Δφ par antenne (KrakenSDR)' : 'Per-Channel Relative Phase Δφ (KrakenSDR)'}
                </div>
                {ucaPhasesDeg.map((deg, idx) => {
                  const pct = ((deg + 180) / 360) * 100;
                  return (
                    <div key={idx} className="flex items-center gap-3 font-mono text-[11px]">
                      <span className="w-12 text-muted">CH {idx + 1}</span>
                      <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-subtle">
                        <div
                          className="absolute top-0 h-full w-2.5 -translate-x-1/2 rounded-full bg-cobalt-700 transition-all duration-75"
                          style={{ left: `${pct}%` }}
                        />
                      </div>
                      <span className="w-14 text-right font-semibold text-ink tabular-nums">
                        {deg >= 0 ? `+${deg.toFixed(0)}°` : `${deg.toFixed(0)}°`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-lg border border-hairline bg-paper p-2.5">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {isFr ? 'Gain Relatif' : 'Rel. Reception'}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-signal-700 tabular-nums">
                    {hb9cvRelDb.toFixed(1)} dB
                  </div>
                </div>
                <div className="rounded-lg border border-hairline bg-paper p-2.5">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {isFr ? 'Gain Max (0°)' : 'Peak Gain (0°)'}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-ink tabular-nums">+4.2 dBi</div>
                </div>
                <div className="rounded-lg border border-hairline bg-paper p-2.5">
                  <div className="font-mono text-[10px] uppercase text-muted">F/B Ratio</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-cobalt-700 tabular-nums">&gt; 15 dB</div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                {isFr
                  ? "Le couplage de phase (d = λ/8, déphasage 225°) crée un lobe principal prononcé vers 0° et un creux arrière marqué à 180°, permettant aux radiogoniomètres de l'ARGG de lever instantanément l'ambiguïté avant/arrière sur le terrain."
                  : 'Phased 2-element coupling (d = λ/8, 225° phase feed) creates a forward directional lobe at 0° and a sharp rear null at 180°, allowing ARGG radio-direction-finding operators to resolve front/back ambiguity instantly in the field.'}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

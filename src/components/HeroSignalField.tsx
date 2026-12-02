import { useEffect, useRef } from 'react';

export const SIGNAL_PALETTE = {
  canvas: '#0E1116',
  primary: '#E8A838',
  secondary: '#38B2AC',
  ink: '#F1F3F5',
} as const;

interface WaveLayer {
  amplitude: number;
  frequency: number;
  speed: number;
  phaseOffset: number;
  verticalOffset: number;
  stroke: string;
  lineWidth: number;
  role?: 'primary' | 'secondary';
}

const WAVE_LAYERS: WaveLayer[] = [
  {
    amplitude: 32,
    frequency: 0.0085,
    speed: 0.52,
    phaseOffset: 0.0,
    verticalOffset: -42,
    stroke: 'rgba(241, 243, 245, 0.08)',
    lineWidth: 1,
  },
  {
    amplitude: 44,
    frequency: 0.0068,
    speed: 0.42,
    phaseOffset: 1.3,
    verticalOffset: -18,
    stroke: 'rgba(241, 243, 245, 0.12)',
    lineWidth: 1,
  },
  {
    amplitude: 56,
    frequency: 0.0076,
    speed: 0.62,
    phaseOffset: 2.3,
    verticalOffset: -2,
    stroke: 'rgba(232, 168, 56, 0.88)',
    lineWidth: 1.5,
    role: 'primary',
  },
  {
    amplitude: 42,
    frequency: 0.0092,
    speed: -0.46,
    phaseOffset: 3.9,
    verticalOffset: 22,
    stroke: 'rgba(56, 178, 172, 0.68)',
    lineWidth: 1.25,
    role: 'secondary',
  },
  {
    amplitude: 26,
    frequency: 0.0112,
    speed: 0.34,
    phaseOffset: 5.2,
    verticalOffset: 46,
    stroke: 'rgba(241, 243, 245, 0.07)',
    lineWidth: 1,
  },
];

const PRIMARY_SAMPLE_RATIOS = [0.18, 0.38, 0.58, 0.78];
const SECONDARY_SAMPLE_RATIOS = [0.28, 0.5, 0.72];

export function HeroSignalField() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    if (
      typeof navigator !== 'undefined' &&
      /jsdom/i.test(navigator.userAgent)
    ) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || 460;
    let height = container.clientHeight || 360;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!container || !canvas) return;
      width = container.clientWidth || 460;
      height = container.clientHeight || 360;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const pointer = {
      targetX: 0.5,
      targetY: 0.5,
      x: 0.5,
      y: 0.5,
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.targetX = Math.max(
        0,
        Math.min(1, (event.clientX - rect.left) / rect.width)
      );
      pointer.targetY = Math.max(
        0,
        Math.min(1, (event.clientY - rect.top) / rect.height)
      );
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0.5;
      pointer.targetY = 0.5;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resize();
            if (prefersReducedMotion) {
              drawFrame(1800, true);
            }
          })
        : null;
    resizeObserver?.observe(container);

    const computeWaveY = (
      layer: WaveLayer,
      x: number,
      t: number,
      centerY: number
    ) => {
      const normalizedX = x / Math.max(width, 1);
      const edgeFade = Math.sin(Math.PI * normalizedX);
      const envelope = Math.pow(Math.max(0, edgeFade), 0.72);

      const distToPointer = Math.abs(normalizedX - pointer.x);
      const pointerGain =
        layer.role === 'primary' ? 28 : layer.role === 'secondary' ? -20 : 12;
      const pointerInfluence =
        Math.exp(-Math.pow(distToPointer / 0.24, 2)) *
        (pointer.y - 0.5) *
        pointerGain;

      const primaryHarmonic = Math.sin(
        x * layer.frequency + t * layer.speed + layer.phaseOffset
      );
      const secondaryHarmonic =
        0.36 *
        Math.sin(
          x * layer.frequency * 1.92 - t * layer.speed * 0.7 + layer.phaseOffset
        );

      return (
        centerY +
        layer.verticalOffset * envelope +
        ((primaryHarmonic + secondaryHarmonic) * layer.amplitude +
          pointerInfluence) *
          envelope
      );
    };

    const drawNode = (
      sx: number,
      sy: number,
      centerY: number,
      strokeColor: string,
      sweepProximity: number
    ) => {
      // Vertical hairline drop from node to reference baseline
      ctx.beginPath();
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = `rgba(241, 243, 245, ${(0.12 + sweepProximity * 0.16).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.moveTo(sx, centerY);
      ctx.lineTo(sx, sy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Baseline tick mark
      ctx.beginPath();
      ctx.strokeStyle = `rgba(241, 243, 245, ${(0.2 + sweepProximity * 0.25).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.moveTo(sx, centerY - 3);
      ctx.lineTo(sx, centerY + 3);
      ctx.stroke();

      // Crisp sampling node (outer ring expands subtly as scanline crosses)
      const ringRadius = 4.2 + sweepProximity * 2.3;
      ctx.beginPath();
      ctx.arc(sx, sy, ringRadius, 0, Math.PI * 2);
      ctx.fillStyle = SIGNAL_PALETTE.canvas;
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.25 + sweepProximity * 0.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = SIGNAL_PALETTE.ink;
      ctx.fill();
    };

    const drawFrame = (timeMs: number, isStatic = false) => {
      const t = timeMs * 0.001;
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const maxRadius = Math.hypot(width * 0.52, height * 0.52);

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle frameless dot matrix dissolving softly into #0E1116
      const gridSpacing = 24;
      const offsetX = (width % gridSpacing) / 2;
      const offsetY = (height % gridSpacing) / 2;

      for (let gx = offsetX; gx <= width; gx += gridSpacing) {
        for (let gy = offsetY; gy <= height; gy += gridSpacing) {
          const dist = Math.hypot(gx - centerX, gy - centerY);
          const falloff = Math.max(0, 1 - dist / maxRadius);
          if (falloff <= 0.04) continue;
          const alpha = 0.095 * falloff * falloff;
          ctx.fillStyle = `rgba(241, 243, 245, ${alpha.toFixed(3)})`;
          ctx.fillRect(gx - 0.5, gy - 0.5, 1.2, 1.2);
        }
      }

      // 2. Center reference baseline hairline
      const axisGradient = ctx.createLinearGradient(0, centerY, width, centerY);
      axisGradient.addColorStop(0, 'rgba(241, 243, 245, 0)');
      axisGradient.addColorStop(0.2, 'rgba(241, 243, 245, 0.08)');
      axisGradient.addColorStop(0.5, 'rgba(241, 243, 245, 0.14)');
      axisGradient.addColorStop(0.8, 'rgba(241, 243, 245, 0.08)');
      axisGradient.addColorStop(1, 'rgba(241, 243, 245, 0)');

      ctx.beginPath();
      ctx.strokeStyle = axisGradient;
      ctx.lineWidth = 1;
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      // 3. Crisp vertical oscilloscope scanline sweep (no blur/glow)
      const sweepX = isStatic ? -999 : ((t * 0.14) % 1) * width;
      if (!isStatic) {
        const sweepFade = Math.sin(Math.PI * (sweepX / Math.max(width, 1)));
        const sweepGrad = ctx.createLinearGradient(
          sweepX,
          height * 0.12,
          sweepX,
          height * 0.88
        );
        sweepGrad.addColorStop(0, 'rgba(56, 178, 172, 0)');
        sweepGrad.addColorStop(
          0.5,
          `rgba(56, 178, 172, ${(0.24 * sweepFade).toFixed(3)})`
        );
        sweepGrad.addColorStop(1, 'rgba(56, 178, 172, 0)');

        ctx.beginPath();
        ctx.strokeStyle = sweepGrad;
        ctx.lineWidth = 1;
        ctx.moveTo(sweepX, height * 0.12);
        ctx.lineTo(sweepX, height * 0.88);
        ctx.stroke();
      }

      // 4. Harmonic signal waveforms
      const step = 3;
      const primaryLayer =
        WAVE_LAYERS.find((l) => l.role === 'primary') ?? WAVE_LAYERS[2];
      const secondaryLayer =
        WAVE_LAYERS.find((l) => l.role === 'secondary') ?? WAVE_LAYERS[3];

      for (const layer of WAVE_LAYERS) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += step) {
          const y = computeWaveY(layer, x, t, centerY);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = layer.stroke;
        ctx.lineWidth = layer.lineWidth;
        ctx.stroke();
      }

      // 5. Dual-tone sampling nodes (amber on primary, mineral teal on secondary)
      for (const ratio of PRIMARY_SAMPLE_RATIOS) {
        const sx = width * ratio;
        const sy = computeWaveY(primaryLayer, sx, t, centerY);
        const proximity = isStatic
          ? 0
          : Math.max(0, 1 - Math.abs(sx - sweepX) / 52);
        drawNode(
          sx,
          sy,
          centerY,
          `rgba(232, 168, 56, ${(0.82 + proximity * 0.18).toFixed(3)})`,
          proximity
        );
      }

      for (const ratio of SECONDARY_SAMPLE_RATIOS) {
        const sx = width * ratio;
        const sy = computeWaveY(secondaryLayer, sx, t, centerY);
        const proximity = isStatic
          ? 0
          : Math.max(0, 1 - Math.abs(sx - sweepX) / 52);
        drawNode(
          sx,
          sy,
          centerY,
          `rgba(56, 178, 172, ${(0.72 + proximity * 0.28).toFixed(3)})`,
          proximity
        );
      }
    };

    if (prefersReducedMotion) {
      drawFrame(1800, true);
      return () => {
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
        resizeObserver?.disconnect();
      };
    }

    let rafId = 0;
    const loop = (now: number) => {
      drawFrame(now, false);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[220px] sm:h-[270px] lg:h-[380px] select-none"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

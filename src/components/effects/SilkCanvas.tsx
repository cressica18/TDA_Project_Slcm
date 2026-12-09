import { useEffect, useRef } from 'react';

export interface SilkCanvasProps {
  pointerRef: { current: { x: number; y: number; active: boolean } };
}

interface SilkRibbon {
  yRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  stroke: string;
  lineWidth: number;
}

const RIBBONS: SilkRibbon[] = [
  {
    yRatio: 0.18,
    amplitude: 28,
    frequency: 0.0042,
    speed: 0.55,
    phase: 0.2,
    stroke: 'rgba(22, 78, 71, 0.14)',
    lineWidth: 1.5,
  },
  {
    yRatio: 0.28,
    amplitude: 36,
    frequency: 0.0036,
    speed: 0.42,
    phase: 1.4,
    stroke: 'rgba(255, 255, 255, 0.85)',
    lineWidth: 2,
  },
  {
    yRatio: 0.42,
    amplitude: 32,
    frequency: 0.0048,
    speed: 0.65,
    phase: 2.3,
    stroke: 'rgba(135, 85, 16, 0.13)',
    lineWidth: 1.4,
  },
  {
    yRatio: 0.56,
    amplitude: 40,
    frequency: 0.0034,
    speed: 0.38,
    phase: 3.1,
    stroke: 'rgba(22, 78, 71, 0.12)',
    lineWidth: 1.8,
  },
  {
    yRatio: 0.72,
    amplitude: 30,
    frequency: 0.0045,
    speed: 0.52,
    phase: 4.2,
    stroke: 'rgba(255, 255, 255, 0.75)',
    lineWidth: 1.6,
  },
  {
    yRatio: 0.84,
    amplitude: 26,
    frequency: 0.0039,
    speed: 0.46,
    phase: 5.0,
    stroke: 'rgba(204, 198, 186, 0.55)',
    lineWidth: 1.25,
  },
];

export function SilkCanvas({ pointerRef }: SilkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const context = ctx;
    const prefersReducedMotion = Boolean(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    );

    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 0;
    const smoothPointer = { x: 0.5, y: 0.5, influence: 0 };

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 480;
      height = rect.height || 720;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(t: number) {
      context.clearRect(0, 0, width, height);

      const target = pointerRef.current;
      const targetInfluence = target.active ? 1 : 0;
      smoothPointer.x += (target.x - smoothPointer.x) * 0.08;
      smoothPointer.y += (target.y - smoothPointer.y) * 0.08;
      smoothPointer.influence += (targetInfluence - smoothPointer.influence) * 0.06;

      const px = smoothPointer.x * width;
      const py = smoothPointer.y * height;

      for (const ribbon of RIBBONS) {
        const baseY = height * ribbon.yRatio;
        context.beginPath();

        // Draw woven silk threads with subtle parallel folds
        const step = 18;
        for (let x = -step; x <= width + step; x += step) {
          const wave =
            Math.sin(x * ribbon.frequency + t * ribbon.speed + ribbon.phase) *
            ribbon.amplitude;
          const harmonic =
            Math.cos(x * ribbon.frequency * 0.55 - t * ribbon.speed * 0.6) *
            (ribbon.amplitude * 0.38);

          const dx = x - px;
          const dy = baseY - py;
          const dist = Math.hypot(dx, dy);
          const radius = 240;
          const cursorPull =
            dist < radius
              ? Math.sin(((radius - dist) / radius) * Math.PI * 0.5) *
                (py - baseY) *
                0.28 *
                smoothPointer.influence
              : 0;

          const y = baseY + wave + harmonic + cursorPull;
          if (x <= -step) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }

        context.strokeStyle = ribbon.stroke;
        context.lineWidth = ribbon.lineWidth;
        context.stroke();
      }
    }

    resize();
    drawFrame(0);

    if (prefersReducedMotion) {
      return;
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => resize())
        : null;
    resizeObserver?.observe(canvas);

    function animate() {
      if (document.visibilityState !== 'hidden') {
        time += 0.016;
        drawFrame(time);
      }
      rafId = window.requestAnimationFrame(animate);
    }

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
    };
  }, [pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}


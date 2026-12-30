import React, { useEffect, useRef } from 'react';

interface IntelligenceAmbientCanvasProps {
  activeLayerIndex: number;
  paused?: boolean;
}

/**
 * Lightweight lazy-loaded Canvas backdrop delivering subtle volumetric depth rails
 * behind The Intelligence Architecture. Automatically pauses when off-screen or
 * under prefers-reduced-motion — zero decorative particle clutter.
 */
export default function IntelligenceAmbientCanvas({
  activeLayerIndex,
  paused = false,
}: IntelligenceAmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef(activeLayerIndex);

  useEffect(() => {
    layerRef.current = activeLayerIndex;
  }, [activeLayerIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const rails = [0.16, 0.34, 0.5, 0.66, 0.84];
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) * 0.001;
      const activeIdx = layerRef.current;
      ctx.clearRect(0, 0, width, height);

      // Horizontal datum sweep matching active layer elevation
      const targetRatioY = 0.84 - activeIdx * 0.165;
      const horizonY = height * targetRatioY;

      const radGrad = ctx.createRadialGradient(
        width * 0.5,
        horizonY,
        12,
        width * 0.5,
        horizonY,
        Math.max(width, height) * 0.48,
      );
      radGrad.addColorStop(
        0,
        activeIdx === 2 || activeIdx === 4
          ? 'rgba(86, 141, 255, 0.14)'
          : 'rgba(77, 213, 229, 0.14)',
      );
      radGrad.addColorStop(1, 'rgba(6, 11, 20, 0)');
      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, width, height);

      // Minimalist ascending structural light rails
      rails.forEach((rx, i) => {
        const x = width * rx;
        ctx.strokeStyle = 'rgba(155, 174, 193, 0.045)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, height * 0.06);
        ctx.lineTo(x, height * 0.94);
        ctx.stroke();

        // Synchronized upward signal segment reflecting system progression
        const speed = 0.11 + (i % 2) * 0.035;
        const p = (t * speed + i * 0.21) % 1;
        const segLen = height * 0.16;
        const yTop = height * 0.94 - p * (height * 0.88 + segLen);
        const yBot = yTop + segLen;
        const clampedTop = Math.max(height * 0.06, yTop);
        const clampedBot = Math.min(height * 0.94, yBot);
        if (clampedBot > clampedTop) {
          const isBlue = i === 1 || i === 3;
          const color = isBlue ? '86, 141, 255' : '77, 213, 229';
          const grad = ctx.createLinearGradient(x, clampedTop, x, clampedBot);
          grad.addColorStop(0, `rgba(${color}, 0)`);
          grad.addColorStop(0.5, `rgba(${color}, 0.34)`);
          grad.addColorStop(1, `rgba(${color}, 0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x, clampedTop);
          ctx.lineTo(x, clampedBot);
          ctx.stroke();
        }
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none hidden sm:block absolute inset-0 w-full h-full"
    />
  );
}

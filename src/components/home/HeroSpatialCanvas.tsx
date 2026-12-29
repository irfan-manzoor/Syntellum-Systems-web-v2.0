import React, { useEffect, useRef } from 'react';

/**
 * Lightweight, precision architectural canvas behind the hero.
 * Draws structured perspective light rails and synchronized rising data pulses —
 * never random floating particle clutter. Automatically pauses under reduced motion.
 */
export function HeroSpatialCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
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

    // Structured vertical architectural conduits aligned toward the right visual focal area
    const rails = Array.from({ length: 9 }, (_, i) => ({
      ratioX: 0.44 + i * 0.068,
      speed: 0.12 + (i % 3) * 0.045,
      offset: (i * 0.37) % 1,
      length: 0.16 + (i % 2) * 0.08,
      cyan: i % 2 === 0,
    }));

    // Subtle horizontal signal sweeps across the horizon band
    const horizonPulses = [
      { ratioY: 0.78, speed: 0.085, offset: 0.1, cyan: true },
      { ratioY: 0.84, speed: 0.062, offset: 0.55, cyan: false },
    ];

    let start = performance.now();

    const draw = (now: number) => {
      const elapsed = (now - start) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Gentle radial vanishing perspective rays anchored behind the 3D stack
      const vx = width * 0.72;
      const vy = height * 0.48;
      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const angle = (-0.55 + i * 0.22) * Math.PI;
        const r = Math.max(width, height) * 0.62;
        const grad = ctx.createLinearGradient(vx, vy, vx + Math.cos(angle) * r, vy + Math.sin(angle) * r);
        grad.addColorStop(0, 'rgba(77, 213, 229, 0.11)');
        grad.addColorStop(0.55, 'rgba(86, 141, 255, 0.04)');
        grad.addColorStop(1, 'rgba(86, 141, 255, 0)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + Math.cos(angle) * r, vy + Math.sin(angle) * r);
        ctx.stroke();
      }
      ctx.restore();

      // Vertical precision rails with traveling luminous packets
      for (const rail of rails) {
        const x = width * rail.ratioX;
        const top = height * 0.08;
        const bottom = height * 0.96;
        const span = bottom - top;

        // Faint rail track
        ctx.strokeStyle = 'rgba(155, 174, 193, 0.045)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
        ctx.stroke();

        // Traveling signal segment moving upward
        const progress = (elapsed * rail.speed + rail.offset) % 1;
        const segBottom = bottom - progress * (span + span * rail.length);
        const segTop = segBottom + span * rail.length;
        const clampedTop = Math.max(top, segBottom);
        const clampedBot = Math.min(bottom, segTop);

        if (clampedBot > clampedTop) {
          const grad = ctx.createLinearGradient(x, clampedTop, x, clampedBot);
          const color = rail.cyan ? '77, 213, 229' : '86, 141, 255';
          grad.addColorStop(0, `rgba(${color}, 0)`);
          grad.addColorStop(0.4, `rgba(${color}, 0.55)`);
          grad.addColorStop(1, `rgba(${color}, 0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(x, clampedTop);
          ctx.lineTo(x, clampedBot);
          ctx.stroke();

          // Tiny crisp leading spark node
          ctx.fillStyle = `rgba(${color}, 0.85)`;
          ctx.beginPath();
          ctx.arc(x, clampedTop, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle horizon sweeps
      for (const hp of horizonPulses) {
        const y = height * hp.ratioY;
        const p = (elapsed * hp.speed + hp.offset) % 1;
        const headX = width * (p * 1.4 - 0.2);
        const tailX = headX - width * 0.28;
        const color = hp.cyan ? '77, 213, 229' : '86, 141, 255';
        const grad = ctx.createLinearGradient(tailX, y, headX, y);
        grad.addColorStop(0, `rgba(${color}, 0)`);
        grad.addColorStop(0.75, `rgba(${color}, 0.36)`);
        grad.addColorStop(1, `rgba(${color}, 0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(tailX, y);
        ctx.lineTo(headX, y);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none hidden sm:block absolute inset-0 w-full h-full opacity-90"
    />
  );
}

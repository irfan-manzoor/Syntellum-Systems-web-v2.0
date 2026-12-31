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
    let rafId = 0;
    let width = 0;
    let height = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let disposed = false;
    let elapsed = 0;
    let lastTimestamp = 0;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const getDpr = () => Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width <= 0 || height <= 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      const dpr = getDpr();
      const nextW = Math.max(1, Math.floor(width * dpr));
      const nextH = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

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

    const renderFrame = (timeSec: number) => {
      if (width <= 0 || height <= 0) return;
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
        const progress = (timeSec * rail.speed + rail.offset) % 1;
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
        const p = (timeSec * hp.speed + hp.offset) % 1;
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
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTimestamp = 0;
    };

    const canAnimate = () => !disposed && inView && pageVisible && !reducedMotion && width > 0 && height > 0;

    const tick = (now: number) => {
      if (!canAnimate()) {
        stopLoop();
        return;
      }
      if (lastTimestamp > 0) {
        elapsed += Math.min((now - lastTimestamp) * 0.001, 0.1);
      }
      lastTimestamp = now;
      renderFrame(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      if (reducedMotion) {
        stopLoop();
        if (width > 0 && height > 0) ctx.clearRect(0, 0, width, height);
        return;
      }
      if (canAnimate()) {
        if (!rafId) {
          lastTimestamp = 0;
          rafId = requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    resize();
    syncPlayback();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resize();
            if (canAnimate()) {
              renderFrame(elapsed);
            }
            syncPlayback();
          })
        : null;
    if (resizeObserver) {
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((entry) => entry.isIntersecting);
              syncPlayback();
            },
            { threshold: 0 },
          )
        : null;
    if (intersectionObserver) {
      intersectionObserver.observe(canvas);
    }

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      syncPlayback();
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      syncPlayback();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      disposed = true;
      stopLoop();
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener('resize', resize);
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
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

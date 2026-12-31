import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { INTELLIGENCE_STRATA, type StratumId } from '../architecture/IntelligenceArchitectureMotif.tsx';

interface HeroPlane {
  id: StratumId;
  label: string;
  accent: '#4DD5E5' | '#568DFF';
  baseY: number;
}

// High-level visual strata communicating one connected intelligent system —
// intentionally minimal so the detailed explanation lives in the Explorer below.
const HERO_PLANES: HeroPlane[] = [
  { id: '05', label: 'Outcomes', accent: '#568DFF', baseY: 54 },
  { id: '04', label: 'Integration', accent: '#4DD5E5', baseY: 130 },
  { id: '03', label: 'Orchestration', accent: '#568DFF', baseY: 206 },
  { id: '02', label: 'Intelligence', accent: '#4DD5E5', baseY: 282 },
  { id: '01', label: 'Information', accent: '#4DD5E5', baseY: 358 },
];

const PULSE_SEQUENCE: StratumId[] = ['01', '02', '03', '04', '05'];

/**
 * Cinematic, high-level hero composition representing Syntellum's unified
 * Intelligence Architecture as a single connected system.
 * Intentionally avoids duplicating the Explorer's layer-by-layer technical detail.
 */
export function HeroIntelligenceVisual() {
  const uid = useId().replace(/:/g, '');
  const titleId = `hero-arch-title-${uid}`;
  const descId = `hero-arch-desc-${uid}`;
  const gradCyanId = `hero-slab-cyan-${uid}`;
  const gradBlueId = `hero-slab-blue-${uid}`;
  const gradIdleId = `hero-slab-idle-${uid}`;
  const gradConduitId = `hero-conduit-${uid}`;
  const gradRimId = `hero-rim-${uid}`;
  const glowId = `hero-glow-${uid}`;

  const [activeId, setActiveId] = useState<StratumId>('02');
  const [autoPlay, setAutoPlay] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ rx: 0, ry: 0 });
  const currentRef = useRef({ rx: 0, ry: 0 });

  const activeIdx = PULSE_SEQUENCE.indexOf(activeId);

  // Track reduced motion preference dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Pause pulse cycle when hero leaves viewport or tab is hidden
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) return;

    let inViewport = true;
    const update = () => setIsVisible(inViewport && !document.hidden);

    const obs = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
        update();
      },
      { rootMargin: '80px 0px 80px 0px' },
    );
    obs.observe(el);
    document.addEventListener('visibilitychange', update);

    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  // Gentle bottom-up pulse communicating continuous connected flow
  useEffect(() => {
    if (!autoPlay || !isVisible || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = PULSE_SEQUENCE.indexOf(prev);
        return PULSE_SEQUENCE[(idx + 1) % PULSE_SEQUENCE.length];
      });
    }, 2800);

    return () => window.clearInterval(timer);
  }, [autoPlay, isVisible, prefersReduced]);

  // Subtle lerped pointer parallax via direct DOM transform (zero React re-renders, sleeps when idle)
  useEffect(() => {
    if (prefersReduced || !isVisible || window.matchMedia('(pointer: coarse)').matches) {
      if (tiltRef.current) {
        tiltRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
      }
      return;
    }

    let rafId = 0;

    const tick = () => {
      const curr = currentRef.current;
      const targ = targetRef.current;
      const dx = targ.rx - curr.rx;
      const dy = targ.ry - curr.ry;
      curr.rx += dx * 0.09;
      curr.ry += dy * 0.09;

      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateX(${curr.rx.toFixed(2)}deg) rotateY(${curr.ry.toFixed(2)}deg)`;
      }

      if (Math.abs(dx) > 0.02 || Math.abs(dy) > 0.02) {
        rafId = requestAnimationFrame(tick);
      } else {
        curr.rx = targ.rx;
        curr.ry = targ.ry;
        if (tiltRef.current) {
          tiltRef.current.style.transform = `rotateX(${curr.rx.toFixed(2)}deg) rotateY(${curr.ry.toFixed(2)}deg)`;
        }
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const handleMove = (e: MouseEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      targetRef.current = {
        rx: Math.max(-1, Math.min(1, -ny)) * 3.6,
        ry: Math.max(-1, Math.min(1, nx)) * 5.2,
      };
      scheduleTick();
    };

    const handleLeave = () => {
      targetRef.current = { rx: 0, ry: 0 };
      scheduleTick();
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced, isVisible]);

  return (
    <div
      ref={stageRef}
      className={`relative w-full flex flex-col items-center ${!isVisible ? 'ia-paused' : ''}`}
    >
      {/* Volumetric ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-6 bottom-12 bg-[radial-gradient(ellipse_62%_56%_at_52%_50%,rgba(77,213,229,0.20),rgba(86,141,255,0.10)_46%,transparent_72%)] blur-3xl volumetric-beam"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-12 h-28 overflow-hidden opacity-50 hidden sm:block"
      >
        <div className="perspective-floor w-full h-48" />
      </div>

      {/* Unified Cinematic 3D System Composition */}
      <div className="relative w-full max-w-[640px]" style={{ perspective: '1280px' }}>
        <div
          ref={tiltRef}
          className="relative will-change-transform"
          style={{
            transform: 'rotateX(0deg) rotateY(0deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <svg
            viewBox="0 0 640 448"
            className="w-full h-auto block select-none overflow-visible"
            role="img"
            aria-labelledby={`${titleId} ${descId}`}
          >
            <title id={titleId}>Syntellum Intelligence Architecture Overview</title>
            <desc id={descId}>
              Cinematic spatial visual showing five connected planes—Information, Intelligence, Orchestration, Integration, and Outcomes—linked by continuous vertical conduits inside a single enterprise system.
            </desc>

            <defs>
              <linearGradient id={gradCyanId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D4A68" stopOpacity="0.88" />
                <stop offset="55%" stopColor="#102C44" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#0C2134" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id={gradBlueId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E3D72" stopOpacity="0.88" />
                <stop offset="55%" stopColor="#102448" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#0C1C38" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id={gradIdleId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#12243B" stopOpacity="0.56" />
                <stop offset="100%" stopColor="#091322" stopOpacity="0.68" />
              </linearGradient>
              <linearGradient id={gradConduitId} x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#4DD5E5" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#568DFF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#4DD5E5" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id={gradRimId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4DD5E5" stopOpacity="0" />
                <stop offset="50%" stopColor="#4DD5E5" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#568DFF" stopOpacity="0" />
              </linearGradient>
              <filter id={glowId} x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer architectural envelope ring */}
            <ellipse
              cx="320"
              cy="228"
              rx="286"
              ry="164"
              fill="none"
              stroke="#4DD5E5"
              strokeOpacity="0.18"
              strokeWidth="0.9"
              strokeDasharray="6 10"
            />

            {/* Side unifying architectural rails binding all 5 layers into one system */}
            <path
              d="M 548 80 C 608 80, 610 386, 548 386"
              fill="none"
              stroke="#568DFF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M 548 80 C 608 80, 610 386, 548 386"
              fill="none"
              stroke="#4DD5E5"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-line"
            />
            <path
              d="M 92 386 C 32 386, 30 80, 92 80"
              fill="none"
              stroke="#568DFF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M 92 386 C 32 386, 30 80, 92 80"
              fill="none"
              stroke="#568DFF"
              strokeWidth="1.9"
              strokeLinecap="round"
              className="signal-line signal-line-delay-2"
            />

            {/* Five continuous vertical structural pillars unifying the stack */}
            {[160, 240, 320, 400, 480].map((cx, i) => (
              <g key={cx}>
                <line
                  x1={cx}
                  y1="414"
                  x2={cx}
                  y2="46"
                  stroke={`url(#${gradConduitId})`}
                  strokeWidth={i === 2 ? '2' : '0.9'}
                  strokeOpacity={i === 2 ? '0.46' : '0.16'}
                />
                {(i === 0 || i === 2 || i === 4) && (
                  <line
                    x1={cx}
                    y1="414"
                    x2={cx}
                    y2="46"
                    stroke={i === 2 ? '#4DD5E5' : '#568DFF'}
                    strokeWidth={i === 2 ? '2.4' : '1.5'}
                    strokeLinecap="round"
                    filter={i === 2 ? `url(#${glowId})` : undefined}
                    className={`signal-line ${i === 2 ? 'signal-line-delay-1' : i === 4 ? 'signal-line-delay-2' : ''}`}
                  />
                )}
              </g>
            ))}

            {/* Five unified translucent planes — clean names only, no dense copy */}
            {[...HERO_PLANES].reverse().map((plane) => {
              const seqIdx = PULSE_SEQUENCE.indexOf(plane.id);
              const isActive = plane.id === activeId;
              const isEnergized = seqIdx <= activeIdx;
              const y = plane.baseY - (isActive ? 5 : 0);
              const depth = 10;

              const topLeft = [118, y];
              const topRight = [522, y];
              const botRight = [562, y + 48];
              const botLeft = [78, y + 48];

              return (
                <g
                  key={plane.id}
                  style={{
                    transition: 'opacity 420ms ease',
                    opacity: isActive ? 1 : isEnergized ? 0.9 : 0.72,
                  }}
                >
                  {/* Contact drop shadow */}
                  <polygon
                    points={`${botLeft[0] + 10},${botLeft[1] + 20} ${botRight[0] - 10},${botRight[1] + 20} ${topRight[0]},${topRight[1] + 22} ${topLeft[0]},${topLeft[1] + 22}`}
                    fill="#02050B"
                    opacity={isActive ? 0.52 : 0.24}
                  />

                  {/* Slab elevation thickness */}
                  <polygon
                    points={`${botLeft[0]},${botLeft[1]} ${botRight[0]},${botRight[1]} ${botRight[0]},${botRight[1] + depth} ${botLeft[0]},${botLeft[1] + depth}`}
                    fill={isActive ? plane.accent : isEnergized ? '#224160' : '#152538'}
                    fillOpacity={isActive ? 0.42 : 0.34}
                    stroke={isActive ? plane.accent : isEnergized ? '#4DD5E5' : '#9BAEC1'}
                    strokeOpacity={isActive ? 0.78 : isEnergized ? 0.32 : 0.16}
                    strokeWidth="0.9"
                  />

                  {/* Glass plane surface */}
                  <polygon
                    points={`${topLeft[0]},${topLeft[1]} ${topRight[0]},${topRight[1]} ${botRight[0]},${botRight[1]} ${botLeft[0]},${botLeft[1]}`}
                    fill={
                      isActive
                        ? plane.accent === '#4DD5E5'
                          ? `url(#${gradCyanId})`
                          : `url(#${gradBlueId})`
                        : `url(#${gradIdleId})`
                    }
                    stroke={isActive ? plane.accent : isEnergized ? '#4DD5E5' : '#9BAEC1'}
                    strokeOpacity={isActive ? 0.94 : isEnergized ? 0.42 : 0.24}
                    strokeWidth={isActive ? 1.5 : 0.95}
                    filter={isActive ? `url(#${glowId})` : undefined}
                  />

                  {/* Subtle architectural structural lines inside slab */}
                  <g opacity={isActive ? 0.3 : 0.11}>
                    <line x1="202" y1={y} x2="184" y2={y + 48} stroke={plane.accent} strokeWidth="0.7" />
                    <line x1="320" y1={y} x2="320" y2={y + 48} stroke={plane.accent} strokeWidth="0.7" />
                    <line x1="438" y1={y} x2="456" y2={y + 48} stroke={plane.accent} strokeWidth="0.7" />
                  </g>

                  {isActive && (
                    <line
                      x1={botLeft[0] + 12}
                      y1={botLeft[1]}
                      x2={botRight[0] - 12}
                      y2={botRight[1]}
                      stroke={`url(#${gradRimId})`}
                      strokeWidth="2.2"
                    />
                  )}

                  {/* Minimal system annotation: index + name only */}
                  <text
                    x="130"
                    y={y + 24}
                    fill={isActive ? plane.accent : isEnergized ? '#4DD5E5' : '#7C92A8'}
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="500"
                    dominantBaseline="central"
                  >
                    {plane.id}
                  </text>
                  <text
                    x="162"
                    y={y + 24}
                    fill={isActive ? '#F1F4F7' : isEnergized ? '#DCE6F0' : '#9BAEC1'}
                    fontSize="15"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="600"
                    dominantBaseline="central"
                    letterSpacing="-0.01em"
                  >
                    {plane.label}
                  </text>

                  {/* Minimal optical status nodes on right edge */}
                  {[478, 502, 526].map((nx, ni) => (
                    <circle
                      key={nx}
                      cx={nx}
                      cy={y + 24}
                      r={isActive ? 3.8 : isEnergized ? 2.8 : 2.1}
                      fill={isActive ? plane.accent : isEnergized ? '#4DD5E5' : '#2C435D'}
                      className={
                        isActive
                          ? `node-pulse ${ni === 1 ? 'node-pulse-delay-1' : ni === 2 ? 'node-pulse-delay-2' : ''}`
                          : ''
                      }
                    />
                  ))}

                  {/* Central connector pin anchoring the spine */}
                  <circle
                    cx="320"
                    cy={y + 48}
                    r={isActive ? 3.2 : 2}
                    fill={isActive ? '#F1F4F7' : isEnergized ? '#4DD5E5' : '#2C435D'}
                  />
                </g>
              );
            })}

            {/* Horizon foundation line */}
            <line x1="60" y1="418" x2="580" y2="418" stroke={`url(#${gradRimId})`} strokeWidth="1.4" opacity="0.62" />
          </svg>
        </div>
      </div>

      {/* Minimal, non-duplicative footer strip linking directly to the detailed Explorer */}
      <div className="relative z-10 w-full max-w-[580px] mt-1 flex flex-wrap items-center justify-between gap-3 px-2 text-[11px] font-mono text-[#8AA0B8]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#4DD5E5] shrink-0"
            style={{ boxShadow: '0 0 8px rgba(77,213,229,0.75)' }}
          />
          <span className="truncate">
            Unified system ·{' '}
            <span className="text-[#CBD7E3]">
              {INTELLIGENCE_STRATA.find((s) => s.id === activeId)?.shortName ?? 'Intelligence'}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#intelligence-architecture"
            className="inline-flex items-center gap-1.5 text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DD5E5] rounded-sm px-1 py-0.5"
          >
            <span>Explore architecture</span>
            <ArrowDown className="w-3 h-3" />
          </a>

          {!prefersReduced && (
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-pressed={!autoPlay}
              aria-label={autoPlay ? 'Pause hero architecture pulse' : 'Play hero architecture pulse'}
              className="p-1.5 rounded-sm border border-[#9BAEC1]/22 text-[#9BAEC1] hover:text-[#4DD5E5] hover:border-[#4DD5E5]/55 transition-colors cursor-pointer"
            >
              {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

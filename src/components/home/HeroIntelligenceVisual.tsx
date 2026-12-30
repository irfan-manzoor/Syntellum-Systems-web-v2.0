import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { INTELLIGENCE_STRATA, type StratumId } from '../architecture/IntelligenceArchitectureMotif.tsx';

interface LayerGeometry {
  id: StratumId;
  summary: string;
  detail: string;
  nodes: string[];
  accent: '#4DD5E5' | '#568DFF';
  baseY: number;
}

const LAYER_GEOMETRY: LayerGeometry[] = [
  {
    id: '05',
    summary: 'Traceable decisions · Cycle-time leverage',
    detail:
      'Continuous telemetry and regression evaluation verify system reliability, unit economics, and practical operational value long after launch.',
    nodes: ['Evaluation', 'Audit', 'Value'],
    accent: '#568DFF',
    baseY: 56,
  },
  {
    id: '04',
    summary: 'APIs · ERP & CRM · External services',
    detail:
      'Intelligent capabilities connect cleanly into existing enterprise applications, identity boundaries, and external services without fragile sidecar tools.',
    nodes: ['APIs', 'ERP/CRM', 'Apps'],
    accent: '#4DD5E5',
    baseY: 132,
  },
  {
    id: '03',
    summary: 'Bounded workflows · RBAC · Human checkpoints',
    detail:
      'Deterministic state rules manage tool permissions, rate limits, fallback logic, and confidence-based human escalation before actions execute.',
    nodes: ['State', 'Guardrails', 'Approvals'],
    accent: '#568DFF',
    baseY: 208,
  },
  {
    id: '02',
    summary: 'Hybrid RAG · LLMs · Applied ML',
    detail:
      'Permission-aware indexing pairs lexical and semantic retrieval with appropriate model tiers, citation grounding, and strict schema validation.',
    nodes: ['Vector', 'LLM Core', 'Applied ML'],
    accent: '#4DD5E5',
    baseY: 284,
  },
  {
    id: '01',
    summary: 'ERP · CRM · Documents · Event streams',
    detail:
      'Validated ingestion pipelines normalise structured records and unstructured documents inside client-controlled security boundaries.',
    nodes: ['ERP/CRM', 'Docs', 'Streams'],
    accent: '#4DD5E5',
    baseY: 360,
  },
];

// Activation order runs bottom-up: 01 Information -> 05 Outcomes
const ACTIVATION_SEQUENCE: StratumId[] = ['01', '02', '03', '04', '05'];

export function HeroIntelligenceVisual() {
  const [activeId, setActiveId] = useState<StratumId>('02');
  const [autoPlay, setAutoPlay] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ rx: 0, ry: 0 });
  const currentRef = useRef({ rx: 0, ry: 0 });

  const activeMeta = INTELLIGENCE_STRATA.find((s) => s.id === activeId) || INTELLIGENCE_STRATA[1];
  const activeGeo = LAYER_GEOMETRY.find((l) => l.id === activeId) || LAYER_GEOMETRY[3];
  const activeSeqIdx = ACTIVATION_SEQUENCE.indexOf(activeId);

  // Progressive bottom-up activation cycle (paused on user interaction or reduced motion)
  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = ACTIVATION_SEQUENCE.indexOf(prev);
        return ACTIVATION_SEQUENCE[(idx + 1) % ACTIVATION_SEQUENCE.length];
      });
    }, 3200);

    return () => window.clearInterval(timer);
  }, [autoPlay]);

  // Smooth lerped pointer parallax via direct DOM transform (zero React re-renders, sleeps when idle)
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    let rafId = 0;

    const tick = () => {
      const curr = currentRef.current;
      const targ = targetRef.current;
      const dx = targ.rx - curr.rx;
      const dy = targ.ry - curr.ry;
      curr.rx += dx * 0.1;
      curr.ry += dy * 0.1;

      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateX(${curr.rx.toFixed(2)}deg) rotateY(${curr.ry.toFixed(2)}deg)`;
      }

      if (Math.abs(dx) > 0.015 || Math.abs(dy) > 0.015) {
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
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      targetRef.current = {
        rx: Math.max(-1, Math.min(1, -ny)) * 4.2,
        ry: Math.max(-1, Math.min(1, nx)) * 6,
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
  }, []);

  const selectLayer = (id: StratumId) => {
    setAutoPlay(false);
    setActiveId(id);
  };

  return (
    <div ref={stageRef} className="relative w-full flex flex-col items-center">
      {/* Subtle signature motif header tag */}
      <div className="relative z-10 w-full max-w-[600px] flex items-center justify-between text-[10px] font-mono text-[#8AA0B8] tracking-[0.14em] uppercase mb-1 px-2">
        <span>The Intelligence Architecture</span>
        <span className="text-[#4DD5E5]">Strata 01 → 05</span>
      </div>

      {/* Volumetric ambient glow & architectural perspective floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-6 bottom-20 bg-[radial-gradient(ellipse_62%_56%_at_52%_50%,rgba(77,213,229,0.20),rgba(86,141,255,0.10)_46%,transparent_72%)] blur-3xl volumetric-beam"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-20 h-32 overflow-hidden opacity-55 hidden sm:block"
      >
        <div className="perspective-floor w-full h-52" />
      </div>

      {/* Unboxed 3D Isometric Spatial Stack */}
      <div
        className="relative w-full max-w-[660px]"
        style={{ perspective: '1280px' }}
      >
        <div
          ref={tiltRef}
          className="relative will-change-transform"
          style={{
            transform: 'rotateX(0deg) rotateY(0deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <svg
            viewBox="0 0 640 468"
            className="w-full h-auto block select-none overflow-visible"
            role="group"
            aria-labelledby="hero-arch-title hero-arch-desc"
          >
            <title id="hero-arch-title">The Intelligence Architecture — Five-Layer System Stack</title>
            <desc id="hero-arch-desc">
              Interactive isometric five-layer diagram showing progressive activation from enterprise information sources through AI models and retrieval, orchestration and control, operational workflows, to business outcomes.
            </desc>

            <defs>
              <linearGradient id="ia-slab-active-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D4A68" stopOpacity="0.86" />
                <stop offset="52%" stopColor="#102C44" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#0C2134" stopOpacity="0.90" />
              </linearGradient>
              <linearGradient id="ia-slab-active-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E3D72" stopOpacity="0.86" />
                <stop offset="52%" stopColor="#102448" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#0C1C38" stopOpacity="0.90" />
              </linearGradient>
              <linearGradient id="ia-slab-lit-below" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#152B44" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#0C1829" stopOpacity="0.78" />
              </linearGradient>
              <linearGradient id="ia-slab-idle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#112035" stopOpacity="0.50" />
                <stop offset="100%" stopColor="#091220" stopOpacity="0.60" />
              </linearGradient>
              <linearGradient id="ia-conduit" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#4DD5E5" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#568DFF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#568DFF" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="ia-rim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4DD5E5" stopOpacity="0" />
                <stop offset="50%" stopColor="#4DD5E5" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#568DFF" stopOpacity="0" />
              </linearGradient>
              <filter id="ia-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Precision Outer Architectural Orbital Datum */}
            <ellipse
              cx="312"
              cy="240"
              rx="288"
              ry="168"
              fill="none"
              stroke="#4DD5E5"
              strokeOpacity="0.2"
              strokeWidth="0.9"
              strokeDasharray="6 10"
            />

            {/* Right Flank: Continuous Evaluation Feedback Arc */}
            <path
              d="M 550 86 C 618 86, 620 394, 550 394"
              fill="none"
              stroke="#568DFF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M 550 86 C 618 86, 620 394, 550 394"
              fill="none"
              stroke="#4DD5E5"
              strokeWidth="2.1"
              strokeLinecap="round"
              filter="url(#ia-glow)"
              className="signal-line"
            />
            <text
              x="616"
              y="242"
              fill="#7C92A8"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
              transform="rotate(90 616 242)"
              letterSpacing="0.16em"
            >
              EVALUATION LOOP
            </text>

            {/* Left Flank: Security & Governance Envelope Rail */}
            <path
              d="M 72 394 C 12 394, 12 86, 72 86"
              fill="none"
              stroke="#568DFF"
              strokeOpacity="0.26"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M 72 394 C 12 394, 12 86, 72 86"
              fill="none"
              stroke="#568DFF"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-line signal-line-delay-2"
            />
            <text
              x="22"
              y="242"
              fill="#7C92A8"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
              transform="rotate(-90 22 242)"
              letterSpacing="0.16em"
            >
              GOVERNANCE ENVELOPE
            </text>

            {/* Three Vertical Ascending Fiber Conduits */}
            {[164, 312, 460].map((cx, i) => (
              <g key={cx}>
                <line
                  x1={cx}
                  y1="428"
                  x2={cx}
                  y2="48"
                  stroke="url(#ia-conduit)"
                  strokeWidth={i === 1 ? '1.8' : '1'}
                  strokeOpacity={i === 1 ? '0.32' : '0.16'}
                />
                <line
                  x1={cx}
                  y1="428"
                  x2={cx}
                  y2="48"
                  stroke={i === 1 ? '#4DD5E5' : '#568DFF'}
                  strokeWidth={i === 1 ? '2.5' : '1.7'}
                  strokeLinecap="round"
                  filter="url(#ia-glow)"
                  className={`signal-line ${i === 1 ? 'signal-line-delay-1' : i === 2 ? 'signal-line-delay-2' : ''}`}
                />
              </g>
            ))}

            {/* Five Interactive Isometric Glass Planes — Progressive Bottom-Up Activation */}
            {[...LAYER_GEOMETRY].reverse().map((geo) => {
              const meta = INTELLIGENCE_STRATA.find((s) => s.id === geo.id)!;
              const isActive = geo.id === activeId;
              const seqIdx = ACTIVATION_SEQUENCE.indexOf(geo.id);
              const isUpstreamLit = seqIdx < activeSeqIdx;
              const y = geo.baseY - (isActive ? 9 : isUpstreamLit ? 2 : 0);
              const depth = 11;

              const topLeft = [108, y];
              const topRight = [516, y];
              const botRight = [560, y + 52];
              const botLeft = [64, y + 52];

              return (
                <g
                  key={geo.id}
                  onClick={() => selectLayer(geo.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectLayer(geo.id);
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      selectLayer(ACTIVATION_SEQUENCE[Math.min(4, seqIdx + 1)]);
                    } else if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      selectLayer(ACTIVATION_SEQUENCE[Math.max(0, seqIdx - 1)]);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`Stratum ${geo.id}: ${meta.fullName}`}
                  className="cursor-pointer focus:outline-none"
                  style={{
                    transition: 'opacity 300ms ease',
                    opacity: isActive ? 1 : isUpstreamLit ? 0.92 : 0.72,
                  }}
                >
                  {/* Contact drop shadow */}
                  <polygon
                    points={`${botLeft[0] + 6},${botLeft[1] + 22} ${botRight[0] - 6},${botRight[1] + 22} ${topRight[0]},${topRight[1] + 24} ${topLeft[0]},${topLeft[1] + 24}`}
                    fill="#02050B"
                    opacity={isActive ? 0.58 : 0.28}
                  />

                  {/* Extruded slab thickness */}
                  <polygon
                    points={`${botLeft[0]},${botLeft[1]} ${botRight[0]},${botRight[1]} ${botRight[0]},${botRight[1] + depth} ${botLeft[0]},${botLeft[1] + depth}`}
                    fill={isActive ? geo.accent : isUpstreamLit ? '#264666' : '#16263A'}
                    fillOpacity={isActive ? 0.42 : 0.36}
                    stroke={isActive ? geo.accent : isUpstreamLit ? '#4DD5E5' : '#9BAEC1'}
                    strokeOpacity={isActive ? 0.8 : isUpstreamLit ? 0.34 : 0.16}
                    strokeWidth="0.9"
                  />

                  {/* Main translucent glass plane */}
                  <polygon
                    points={`${topLeft[0]},${topLeft[1]} ${topRight[0]},${topRight[1]} ${botRight[0]},${botRight[1]} ${botLeft[0]},${botLeft[1]}`}
                    fill={
                      isActive
                        ? geo.accent === '#4DD5E5'
                          ? 'url(#ia-slab-active-cyan)'
                          : 'url(#ia-slab-active-blue)'
                        : isUpstreamLit
                          ? 'url(#ia-slab-lit-below)'
                          : 'url(#ia-slab-idle)'
                    }
                    stroke={isActive ? geo.accent : isUpstreamLit ? '#4DD5E5' : '#9BAEC1'}
                    strokeOpacity={isActive ? 0.96 : isUpstreamLit ? 0.42 : 0.24}
                    strokeWidth={isActive ? 1.6 : 0.95}
                    filter={isActive ? 'url(#ia-glow)' : undefined}
                  />

                  {/* Inner architectural grid */}
                  <g opacity={isActive ? 0.28 : isUpstreamLit ? 0.16 : 0.08}>
                    <line x1={188} y1={y} x2={166} y2={y + 52} stroke={geo.accent} strokeWidth="0.7" />
                    <line x1={312} y1={y} x2={312} y2={y + 52} stroke={geo.accent} strokeWidth="0.7" />
                    <line x1={436} y1={y} x2={458} y2={y + 52} stroke={geo.accent} strokeWidth="0.7" />
                    <line x1={86} y1={y + 26} x2={538} y2={y + 26} stroke="#9BAEC1" strokeWidth="0.6" />
                  </g>

                  {/* Active rim sweep & drafting registration corners */}
                  {isActive && (
                    <>
                      <line
                        x1={botLeft[0] + 10}
                        y1={botLeft[1]}
                        x2={botRight[0] - 10}
                        y2={botRight[1]}
                        stroke="url(#ia-rim)"
                        strokeWidth="2.4"
                      />
                      <polyline
                        points={`${topLeft[0] - 6},${topLeft[1] + 10} ${topLeft[0] - 1},${topLeft[1] - 3} ${topLeft[0] + 18},${topLeft[1] - 3}`}
                        fill="none"
                        stroke={geo.accent}
                        strokeWidth="1.5"
                      />
                      <polyline
                        points={`${topRight[0] + 6},${topRight[1] + 10} ${topRight[0] + 1},${topRight[1] - 3} ${topRight[0] - 18},${topRight[1] - 3}`}
                        fill="none"
                        stroke={geo.accent}
                        strokeWidth="1.5"
                      />
                    </>
                  )}

                  {/* Stratum Index */}
                  <text
                    x="114"
                    y={y + 30}
                    fill={isActive ? geo.accent : isUpstreamLit ? '#4DD5E5' : '#7C92A8'}
                    fontSize="11.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="500"
                    dominantBaseline="central"
                  >
                    {geo.id}
                  </text>

                  {/* Stratum Name */}
                  <text
                    x="148"
                    y={y + 22}
                    fill={isActive ? '#F1F4F7' : isUpstreamLit ? '#E0EAF3' : '#9BAEC1'}
                    fontSize="14.5"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="600"
                    dominantBaseline="central"
                    letterSpacing="-0.01em"
                  >
                    {meta.fullName}
                  </text>

                  {/* Summary line */}
                  <text
                    x="148"
                    y={y + 39}
                    fill={isActive ? '#BFD4E6' : '#7C92A8'}
                    fontSize="9.2"
                    fontFamily="JetBrains Mono, monospace"
                    dominantBaseline="central"
                  >
                    {geo.summary}
                  </text>

                  {/* Right-edge status nodes */}
                  {geo.nodes.map((node, ni) => {
                    const nx = 462 + ni * 26;
                    const ny = y + 29;
                    return (
                      <g key={node}>
                        <circle
                          cx={nx}
                          cy={ny}
                          r={isActive ? 4.2 : isUpstreamLit ? 3.2 : 2.4}
                          fill={isActive ? geo.accent : isUpstreamLit ? '#4DD5E5' : '#324B68'}
                          className={
                            isActive
                              ? `node-pulse ${ni === 1 ? 'node-pulse-delay-1' : ni === 2 ? 'node-pulse-delay-2' : ''}`
                              : ''
                          }
                        />
                        {isActive && (
                          <circle
                            cx={nx}
                            cy={ny}
                            r="8"
                            fill="none"
                            stroke={geo.accent}
                            strokeOpacity="0.38"
                            strokeWidth="0.9"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Vertical anchor pin */}
                  <circle
                    cx="312"
                    cy={y + 52}
                    r={isActive ? 3.4 : 2}
                    fill={isActive ? '#F1F4F7' : isUpstreamLit ? '#4DD5E5' : '#324B68'}
                    fillOpacity={isActive ? 0.95 : 0.65}
                  />
                </g>
              );
            })}

            {/* Base foundation line */}
            <line x1="46" y1="432" x2="578" y2="432" stroke="url(#ia-rim)" strokeWidth="1.5" opacity="0.65" />
          </svg>
        </div>
      </div>

      {/* Interactive Layer Annotation Console with Play/Pause Activation Toggle */}
      <div
        aria-live="polite"
        className="relative z-10 w-full max-w-[600px] mt-1 px-5 py-4 rounded-md bg-[#0A1322]/82 backdrop-blur-md border border-[#9BAEC1]/20 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.8)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
          <div className="flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: activeGeo.accent,
                boxShadow: `0 0 10px ${activeGeo.accent}`,
              }}
            />
            <span className="text-xs font-mono tracking-wide" style={{ color: activeGeo.accent }}>
              Stratum {activeMeta.id} · {activeMeta.shortName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1" role="group" aria-label="Select architecture stratum">
              {ACTIVATION_SEQUENCE.map((sid) => {
                const selected = sid === activeId;
                return (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => selectLayer(sid)}
                    aria-label={`Inspect stratum ${sid}`}
                    className={`px-2 py-0.5 text-[10px] font-mono rounded-sm border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#172B45] border-[#4DD5E5]/65 text-[#F1F4F7]'
                        : 'bg-transparent border-transparent text-[#7C92A8] hover:text-[#F1F4F7] hover:border-[#9BAEC1]/25'
                    }`}
                  >
                    {sid}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? 'Pause automatic layer walkthrough' : 'Play automatic layer walkthrough'}
              className="p-1.5 rounded-sm border border-[#9BAEC1]/20 text-[#9BAEC1] hover:text-[#4DD5E5] hover:border-[#4DD5E5]/50 transition-colors cursor-pointer"
            >
              {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
          </div>
        </div>
        <p className="text-xs sm:text-[13px] text-[#CBD7E3] leading-relaxed">
          {activeGeo.detail}
        </p>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';

interface SystemLayer {
  id: 'sources' | 'models' | 'orchestration' | 'workflows' | 'outcomes';
  index: string;
  label: string;
  shortLabel: string;
  summary: string;
  detail: string;
  nodes: string[];
  accent: '#4DD5E5' | '#568DFF';
  baseY: number;
}

const SYSTEM_LAYERS: SystemLayer[] = [
  {
    id: 'outcomes',
    index: '05',
    label: 'Operational Outcomes',
    shortLabel: 'Outcomes',
    summary: 'Traceable decisions · Cycle-time leverage',
    detail:
      'Continuous telemetry and regression evaluation verify system reliability, cost predictability, and practical value long after deployment.',
    nodes: ['Evaluation', 'Audit', 'Value'],
    accent: '#4DD5E5',
    baseY: 56,
  },
  {
    id: 'workflows',
    index: '04',
    label: 'Applications & Workflows',
    shortLabel: 'Workflows',
    summary: 'Copilots · Document triage · Exception queues',
    detail:
      'Intelligence embeds directly inside daily operational tools so specialist teams verify evidence, resolve edge cases, and keep systems synchronized.',
    nodes: ['Copilots', 'Triage', 'APIs'],
    accent: '#568DFF',
    baseY: 132,
  },
  {
    id: 'orchestration',
    index: '03',
    label: 'Orchestration & Control',
    shortLabel: 'Orchestration',
    summary: 'Bounded agents · RBAC · Human checkpoints',
    detail:
      'Deterministic state rules manage tool permissions, rate limits, fallback logic, and confidence-based human escalation before actions fire.',
    nodes: ['State', 'Guardrails', 'Approvals'],
    accent: '#4DD5E5',
    baseY: 208,
  },
  {
    id: 'models',
    index: '02',
    label: 'AI Models & Retrieval Core',
    shortLabel: 'Models & RAG',
    summary: 'Hybrid RAG · LLMs · Applied ML',
    detail:
      'Permission-aware indexing pairs lexical and semantic retrieval with appropriate model tiers, citation grounding, and strict schema validation.',
    nodes: ['Vector', 'LLM Core', 'Applied ML'],
    accent: '#568DFF',
    baseY: 284,
  },
  {
    id: 'sources',
    index: '01',
    label: 'Enterprise Data & Systems',
    shortLabel: 'Data Sources',
    summary: 'ERP · CRM · Documents · Event streams',
    detail:
      'Validated ingestion pipelines normalize structured records and unstructured documents inside client-controlled security boundaries.',
    nodes: ['ERP/CRM', 'Docs', 'Streams'],
    accent: '#4DD5E5',
    baseY: 360,
  },
];

// Layers displayed from top (05 Outcomes) down to foundation (01 Enterprise Data) so visual reads like an ascending architectural stack
const DEFAULT_LAYER_ID: SystemLayer['id'] = 'orchestration';

export function HeroIntelligenceVisual() {
  const [activeId, setActiveId] = useState<SystemLayer['id']>(DEFAULT_LAYER_ID);
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const targetRef = useRef({ rx: 0, ry: 0 });
  const currentRef = useRef({ rx: 0, ry: 0 });

  const activeLayer = SYSTEM_LAYERS.find((l) => l.id === activeId) || SYSTEM_LAYERS[2];

  // Smooth lerped pointer parallax on desktop (disabled on touch and reduced motion)
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      targetRef.current = {
        rx: Math.max(-1, Math.min(1, -ny)) * 4.5,
        ry: Math.max(-1, Math.min(1, nx)) * 6.5,
      };
    };

    const handleLeave = () => {
      targetRef.current = { rx: 0, ry: 0 };
    };

    const tick = () => {
      const curr = currentRef.current;
      const targ = targetRef.current;
      curr.rx += (targ.rx - curr.rx) * 0.08;
      curr.ry += (targ.ry - curr.ry) * 0.08;
      setTilt({ rx: curr.rx, ry: curr.ry });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div ref={stageRef} className="relative w-full flex flex-col items-center">
      {/* Volumetric ambient glow & architectural perspective floor anchored beneath stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-2 bottom-20 bg-[radial-gradient(ellipse_62%_58%_at_52%_48%,rgba(77,213,229,0.22),rgba(86,141,255,0.10)_46%,transparent_72%)] blur-3xl volumetric-beam"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-20 h-36 overflow-hidden opacity-60 hidden sm:block"
      >
        <div className="perspective-floor w-full h-56" />
      </div>

      {/* Unboxed 3D Isometric Spatial Stack */}
      <div
        className="relative w-full max-w-[660px]"
        style={{
          perspective: '1250px',
        }}
      >
        <div
          className="relative will-change-transform"
          style={{
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <svg
            viewBox="0 0 640 470"
            className="w-full h-auto block select-none overflow-visible"
            role="img"
            aria-labelledby="hero-3d-title hero-3d-desc"
          >
            <title id="hero-3d-title">Three-Dimensional Intelligent Enterprise System Architecture</title>
            <desc id="hero-3d-desc">
              Interactive isometric five-layer system stack ascending from enterprise data and systems through AI models and retrieval, orchestration and control, operational workflows, to measurable business outcomes.
            </desc>

            <defs>
              {/* Luminous active glass plane gradient */}
              <linearGradient id="slab-top-active-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D4A68" stopOpacity="0.82" />
                <stop offset="50%" stopColor="#102C44" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#0D2236" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id="slab-top-active-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E3D72" stopOpacity="0.82" />
                <stop offset="50%" stopColor="#102448" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#0C1C38" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id="slab-top-idle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14263E" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#0A1424" stopOpacity="0.68" />
              </linearGradient>
              <linearGradient id="conduit-vert" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#4DD5E5" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#568DFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#4DD5E5" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="rim-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4DD5E5" stopOpacity="0" />
                <stop offset="50%" stopColor="#4DD5E5" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#568DFF" stopOpacity="0" />
              </linearGradient>
              <filter id="glow-soft" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glow-node" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Orbital Focus Reticle behind central stack */}
            <g opacity="0.28">
              <ellipse
                cx="312"
                cy="240"
                rx="286"
                ry="168"
                fill="none"
                stroke="#4DD5E5"
                strokeWidth="0.9"
                strokeDasharray="6 10"
              />
              <ellipse
                cx="312"
                cy="240"
                rx="264"
                ry="152"
                fill="none"
                stroke="#568DFF"
                strokeWidth="0.6"
                strokeDasharray="2 14"
              />
            </g>

            {/* Outer Evaluation Feedback Return Arc (Right Flank, ascending → descending loop) */}
            <path
              d="M 548 92 C 618 92, 622 396, 548 396"
              fill="none"
              stroke="#568DFF"
              strokeOpacity="0.26"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />
            <path
              d="M 548 92 C 618 92, 622 396, 548 396"
              fill="none"
              stroke="#4DD5E5"
              strokeWidth="2.2"
              strokeLinecap="round"
              filter="url(#glow-soft)"
              className="signal-line"
            />
            <text
              x="616"
              y="246"
              fill="#7C92A8"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
              transform="rotate(90 616 246)"
              letterSpacing="0.16em"
            >
              CONTINUOUS EVALUATION
            </text>

            {/* Left Spine — Security & Governance Envelope Rail */}
            <path
              d="M 74 398 C 12 398, 12 88, 74 88"
              fill="none"
              stroke="#4DD5E5"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M 74 398 C 12 398, 12 88, 74 88"
              fill="none"
              stroke="#568DFF"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-line signal-line-delay-2"
            />
            <text
              x="22"
              y="244"
              fill="#7C92A8"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
              transform="rotate(-90 22 244)"
              letterSpacing="0.16em"
            >
              SECURITY &amp; GOVERNANCE
            </text>

            {/* Vertical Ascending Structural Pillars / Fiber Conduits */}
            {[164, 312, 460].map((cx, i) => (
              <g key={cx}>
                <line
                  x1={cx}
                  y1="428"
                  x2={cx}
                  y2="46"
                  stroke="url(#conduit-vert)"
                  strokeWidth={i === 1 ? '1.8' : '1.1'}
                  strokeOpacity={i === 1 ? '0.32' : '0.18'}
                />
                <line
                  x1={cx}
                  y1="428"
                  x2={cx}
                  y2="46"
                  stroke={i % 2 === 0 ? '#4DD5E5' : '#568DFF'}
                  strokeWidth={i === 1 ? '2.6' : '1.8'}
                  strokeLinecap="round"
                  filter="url(#glow-soft)"
                  className={`signal-line ${i === 1 ? 'signal-line-delay-1' : i === 2 ? 'signal-line-delay-2' : ''}`}
                />
              </g>
            ))}

            {/* Five Isometric Translucent Architectural Glass Planes (render bottom-to-top for natural painter order) */}
            {[...SYSTEM_LAYERS].reverse().map((layer, revIdx) => {
              const isActive = layer.id === activeId;
              const y = layer.baseY - (isActive ? 8 : 0);
              const depth = 11;
              // Isometric diamond-trapezoid silhouette centered at x=312
              const topLeft = [108, y];
              const topRight = [516, y];
              const botRight = [560, y + 52];
              const botLeft = [64, y + 52];

              return (
                <g
                  key={layer.id}
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(layer.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`Inspect layer ${layer.index}: ${layer.label}`}
                  className="cursor-pointer focus:outline-none"
                  style={{
                    transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease',
                    opacity: activeId === layer.id ? 1 : 0.84,
                  }}
                >
                  {/* Contact drop shadow projected downward */}
                  <polygon
                    points={`${botLeft[0] + 6},${botLeft[1] + 22} ${botRight[0] - 6},${botRight[1] + 22} ${topRight[0]},${topRight[1] + 24} ${topLeft[0]},${topLeft[1] + 24}`}
                    fill="#02050B"
                    opacity={isActive ? 0.55 : 0.32}
                  />

                  {/* Side Elevation Slab Thickness (3D extruded front edge) */}
                  <polygon
                    points={`${botLeft[0]},${botLeft[1]} ${botRight[0]},${botRight[1]} ${botRight[0]},${botRight[1] + depth} ${botLeft[0]},${botLeft[1] + depth}`}
                    fill={isActive ? layer.accent : '#1A2D45'}
                    fillOpacity={isActive ? 0.36 : 0.42}
                    stroke={isActive ? layer.accent : '#9BAEC1'}
                    strokeOpacity={isActive ? 0.72 : 0.2}
                    strokeWidth="0.9"
                  />

                  {/* Main Translucent Isometric Glass Top Surface */}
                  <polygon
                    points={`${topLeft[0]},${topLeft[1]} ${topRight[0]},${topRight[1]} ${botRight[0]},${botRight[1]} ${botLeft[0]},${botLeft[1]}`}
                    fill={
                      isActive
                        ? layer.accent === '#4DD5E5'
                          ? 'url(#slab-top-active-cyan)'
                          : 'url(#slab-top-active-blue)'
                        : 'url(#slab-top-idle)'
                    }
                    stroke={isActive ? layer.accent : '#9BAEC1'}
                    strokeOpacity={isActive ? 0.95 : 0.3}
                    strokeWidth={isActive ? 1.6 : 0.95}
                    filter={isActive ? 'url(#glow-soft)' : undefined}
                  />

                  {/* Internal Architectural Matrix Grid Lines inside each glass plane */}
                  <g opacity={isActive ? 0.28 : 0.12}>
                    <line x1={188} y1={y} x2={166} y2={y + 52} stroke={layer.accent} strokeWidth="0.7" />
                    <line x1={312} y1={y} x2={312} y2={y + 52} stroke={layer.accent} strokeWidth="0.7" />
                    <line x1={436} y1={y} x2={458} y2={y + 52} stroke={layer.accent} strokeWidth="0.7" />
                    <line x1={86} y1={y + 26} x2={538} y2={y + 26} stroke="#9BAEC1" strokeWidth="0.6" />
                  </g>

                  {/* Luminous Chamfered Rim Sweep on Active Layer */}
                  {isActive && (
                    <>
                      <line
                        x1={botLeft[0] + 10}
                        y1={botLeft[1]}
                        x2={botRight[0] - 10}
                        y2={botRight[1]}
                        stroke="url(#rim-glow)"
                        strokeWidth="2.5"
                      />
                      {/* Active architectural corner reticles */}
                      <polyline
                        points={`${topLeft[0] - 6},${topLeft[1] + 10} ${topLeft[0] - 1},${topLeft[1] - 3} ${topLeft[0] + 18},${topLeft[1] - 3}`}
                        fill="none"
                        stroke={layer.accent}
                        strokeWidth="1.5"
                      />
                      <polyline
                        points={`${topRight[0] + 6},${topRight[1] + 10} ${topRight[0] + 1},${topRight[1] - 3} ${topRight[0] - 18},${topRight[1] - 3}`}
                        fill="none"
                        stroke={layer.accent}
                        strokeWidth="1.5"
                      />
                    </>
                  )}

                  {/* Layer Number Badge */}
                  <text
                    x="114"
                    y={y + 30}
                    fill={isActive ? layer.accent : '#7C92A8'}
                    fontSize="11.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="500"
                    dominantBaseline="central"
                  >
                    {layer.index}
                  </text>

                  {/* Layer Primary Label */}
                  <text
                    x="148"
                    y={y + 22}
                    fill={isActive ? '#F1F4F7' : '#D5E0EB'}
                    fontSize="14.5"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="600"
                    dominantBaseline="central"
                    letterSpacing="-0.01em"
                  >
                    {layer.label}
                  </text>

                  {/* Layer Concise Summary */}
                  <text
                    x="148"
                    y={y + 39}
                    fill={isActive ? '#B8D0E4' : '#7C92A8'}
                    fontSize="10.2"
                    fontFamily="JetBrains Mono, monospace"
                    dominantBaseline="central"
                  >
                    {layer.summary}
                  </text>

                  {/* Illuminated Micro-Nodes on Right Side of Plane */}
                  {layer.nodes.map((node, ni) => {
                    const nx = 448 + ni * 28;
                    const ny = y + 29;
                    return (
                      <g key={node}>
                        <circle
                          cx={nx}
                          cy={ny}
                          r={isActive ? 4.2 : 2.8}
                          fill={isActive ? layer.accent : '#3D5675'}
                          filter={isActive ? 'url(#glow-node)' : undefined}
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
                            stroke={layer.accent}
                            strokeOpacity="0.35"
                            strokeWidth="0.9"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Vertical intersection anchor dot aligned to center pillar */}
                  <circle
                    cx="312"
                    cy={y + 52}
                    r={isActive ? 3.5 : 2}
                    fill={isActive ? '#F1F4F7' : '#4DD5E5'}
                    fillOpacity={isActive ? 0.95 : 0.45}
                    key={`anchor-${revIdx}`}
                  />
                </g>
              );
            })}

            {/* Base foundation luminous horizon line under Layer 01 */}
            <line
              x1="46"
              y1="432"
              x2="578"
              y2="432"
              stroke="url(#rim-glow)"
              strokeWidth="1.6"
              opacity="0.7"
            />
          </svg>
        </div>
      </div>

      {/* Sleek Floating Interactive Console (Unboxed hairline + translucent depth) */}
      <div
        aria-live="polite"
        className="relative z-10 w-full max-w-[600px] mt-1 px-5 py-4 rounded-md bg-[#0A1322]/78 backdrop-blur-md border border-[#9BAEC1]/20 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.8)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
          <div className="flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: activeLayer.accent,
                boxShadow: `0 0 10px ${activeLayer.accent}`,
              }}
            />
            <span
              className="text-xs font-mono tracking-wide"
              style={{ color: activeLayer.accent }}
            >
              Layer {activeLayer.index} · {activeLayer.shortLabel}
            </span>
          </div>

          <div className="flex items-center gap-1" role="group" aria-label="Switch system layer">
            {[...SYSTEM_LAYERS].reverse().map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveId(l.id)}
                aria-label={`Inspect layer ${l.index}: ${l.shortLabel}`}
                className={`px-2 py-0.5 text-[10px] font-mono rounded-sm border transition-all cursor-pointer ${
                  l.id === activeId
                    ? 'bg-[#172B45] border-[#4DD5E5]/60 text-[#F1F4F7]'
                    : 'bg-transparent border-transparent text-[#7C92A8] hover:text-[#F1F4F7] hover:border-[#9BAEC1]/25'
                }`}
              >
                {l.index}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs sm:text-[13px] text-[#CBD7E3] leading-relaxed">
          {activeLayer.detail}
        </p>
      </div>
    </div>
  );
}

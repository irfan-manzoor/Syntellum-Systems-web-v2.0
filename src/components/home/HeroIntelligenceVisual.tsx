import React, { useState } from 'react';

interface SystemLayer {
  id: 'sources' | 'models' | 'orchestration' | 'workflows' | 'outcomes';
  index: string;
  label: string;
  shortLabel: string;
  summary: string;
  detail: string;
  accent: '#4DD5E5' | '#568DFF';
  y: number;
}

const SYSTEM_LAYERS: SystemLayer[] = [
  {
    id: 'sources',
    index: '01',
    label: 'Enterprise Data & Sources',
    shortLabel: 'Data Sources',
    summary: 'ERP, CRM, documents, operational databases, and event streams.',
    detail:
      'Validated ingestion pipelines normalize structured records and unstructured documents inside client-controlled security boundaries.',
    accent: '#568DFF',
    y: 44,
  },
  {
    id: 'models',
    index: '02',
    label: 'AI Models & Retrieval Core',
    shortLabel: 'AI Models',
    summary: 'Hybrid RAG, language models, applied ML, and schema validation.',
    detail:
      'Permission-aware indexing pairs lexical and semantic retrieval with appropriate model tiers, citation grounding, and fallback routing.',
    accent: '#4DD5E5',
    y: 120,
  },
  {
    id: 'orchestration',
    index: '03',
    label: 'Orchestration & Integration',
    shortLabel: 'Orchestration',
    summary: 'Bounded workflows, API gateways, RBAC, and evaluation gates.',
    detail:
      'Explicit state rules govern tool execution, rate limits, error recovery, and confidence-based human escalation before actions fire.',
    accent: '#568DFF',
    y: 196,
  },
  {
    id: 'workflows',
    index: '04',
    label: 'Applications & Workflows',
    shortLabel: 'Workflows',
    summary: 'Internal copilots, document triage, exception queues, and APIs.',
    detail:
      'Intelligence embeds directly into daily operational tools so teams verify evidence, resolve edge cases, and keep existing systems in sync.',
    accent: '#4DD5E5',
    y: 272,
  },
  {
    id: 'outcomes',
    index: '05',
    label: 'Operational Outcomes',
    shortLabel: 'Outcomes',
    summary: 'Faster cycle times, traceable decisions, and maintainable leverage.',
    detail:
      'Continuous telemetry and regression evaluation verify system reliability, cost predictability, and practical value over time.',
    accent: '#4DD5E5',
    y: 348,
  },
];

export function HeroIntelligenceVisual() {
  const [activeId, setActiveId] = useState<SystemLayer['id']>('models');
  const activeLayer = SYSTEM_LAYERS.find((l) => l.id === activeId) || SYSTEM_LAYERS[1];

  return (
    <div className="relative w-full">
      {/* Subtle dimensional architectural backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-xl bg-[radial-gradient(ellipse_at_center,rgba(77,213,229,0.10),transparent_68%)] blur-2xl opacity-75"
      />

      <div className="relative bg-[#0C1524]/95 border border-[#9BAEC1]/18 rounded-lg overflow-hidden shadow-2xl shadow-black/50">
        {/* Top architectural bar — quiet, factual, zero fake telemetry */}
        <div className="px-5 py-3 border-b border-[#9BAEC1]/12 flex items-center justify-between gap-4 bg-[#101B2A]/80">
          <span className="text-[11px] font-mono text-[#9BAEC1] tracking-wide">
            Intelligent System Architecture
          </span>
          <span className="text-[11px] font-mono text-[#7C92A8]">
            Select layer to inspect
          </span>
        </div>

        {/* Dimensional Layered System SVG */}
        <div className="px-3 pt-4 pb-2 sm:px-5 sm:pt-5">
          <svg
            viewBox="0 0 600 426"
            className="w-full h-auto block select-none"
            role="img"
            aria-labelledby="hero-sys-title hero-sys-desc"
          >
            <title id="hero-sys-title">Layered Enterprise AI System Diagram</title>
            <desc id="hero-sys-desc">
              Interactive five-layer architectural diagram connecting enterprise data sources, AI models and retrieval, orchestration and integration, operational workflows, and measurable business outcomes.
            </desc>

            <defs>
              <linearGradient id="plane-active-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1B344D" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#102033" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id="plane-idle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#142235" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#0D1726" stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id="bus-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#568DFF" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#4DD5E5" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#4DD5E5" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            {/* Vertical Architectural Spine / Structural Columns */}
            <g opacity="0.28">
              <line x1="88" y1="36" x2="88" y2="394" stroke="#9BAEC1" strokeWidth="1" strokeDasharray="3 5" />
              <line x1="300" y1="36" x2="300" y2="394" stroke="#9BAEC1" strokeWidth="1" strokeDasharray="3 5" />
              <line x1="512" y1="36" x2="512" y2="394" stroke="#9BAEC1" strokeWidth="1" strokeDasharray="3 5" />
            </g>

            {/* Animated Primary Signal Pathways (Left, Center, Right vertical conduits) */}
            <path
              d="M 118 68 L 118 144 L 220 144 L 220 220 L 160 220 L 160 296 L 260 296 L 260 368"
              fill="none"
              stroke="url(#bus-grad)"
              strokeWidth="1.5"
              strokeOpacity="0.24"
            />
            <path
              d="M 118 68 L 118 144 L 220 144 L 220 220 L 160 220 L 160 296 L 260 296 L 260 368"
              fill="none"
              stroke="#4DD5E5"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-line"
            />

            <path
              d="M 300 68 L 300 372"
              fill="none"
              stroke="#4DD5E5"
              strokeWidth="1.5"
              strokeOpacity="0.22"
            />
            <path
              d="M 300 68 L 300 372"
              fill="none"
              stroke="#568DFF"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-line signal-line-delay-1"
            />

            <path
              d="M 482 68 L 482 144 L 380 144 L 380 220 L 440 220 L 440 296 L 340 296 L 340 368"
              fill="none"
              stroke="url(#bus-grad)"
              strokeWidth="1.5"
              strokeOpacity="0.24"
            />
            <path
              d="M 482 68 L 482 144 L 380 144 L 380 220 L 440 220 L 440 296 L 340 296 L 340 368"
              fill="none"
              stroke="#4DD5E5"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-line signal-line-delay-2"
            />

            {/* Feedback Evaluation Return Loop on Right Edge */}
            <path
              d="M 548 370 L 572 370 L 572 144 L 550 144"
              fill="none"
              stroke="#568DFF"
              strokeOpacity="0.32"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              d="M 548 370 L 572 370 L 572 144 L 550 144"
              fill="none"
              stroke="#568DFF"
              strokeWidth="1.6"
              className="signal-line signal-line-delay-3"
            />
            <text
              x="582"
              y="260"
              fill="#7C92A8"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
              transform="rotate(-90 582 260)"
              letterSpacing="0.1em"
            >
              EVALUATION LOOP
            </text>

            {/* Five Interactive Architectural Planes */}
            {SYSTEM_LAYERS.map((layer) => {
              const isActive = layer.id === activeId;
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
                >
                  {/* Perspective angled shadow edge */}
                  <polygon
                    points={`44,${layer.y + 8} 546,${layer.y + 8} 534,${layer.y + 58} 32,${layer.y + 58}`}
                    fill="#050A12"
                    opacity={isActive ? 0.65 : 0.4}
                  />

                  {/* Main dimensional plane */}
                  <polygon
                    points={`44,${layer.y} 546,${layer.y} 534,${layer.y + 50} 32,${layer.y + 50}`}
                    fill={isActive ? 'url(#plane-active-cyan)' : 'url(#plane-idle)'}
                    stroke={isActive ? layer.accent : '#9BAEC1'}
                    strokeOpacity={isActive ? 0.85 : 0.22}
                    strokeWidth={isActive ? 1.5 : 1}
                    style={{ transition: 'stroke 180ms ease, stroke-opacity 180ms ease' }}
                  />

                  {/* Subtle architectural corner notches inside plane */}
                  {isActive && (
                    <polyline
                      points={`48,${layer.y + 12} 54,${layer.y + 4} 538,${layer.y + 4}`}
                      fill="none"
                      stroke={layer.accent}
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                  )}

                  {/* Layer Index */}
                  <text
                    x="56"
                    y={layer.y + 29}
                    fill={isActive ? layer.accent : '#7C92A8'}
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="500"
                    dominantBaseline="central"
                  >
                    {layer.index}
                  </text>

                  {/* Layer Title */}
                  <text
                    x="92"
                    y={layer.y + 21}
                    fill={isActive ? '#F1F4F7' : '#CBD7E3'}
                    fontSize="13.5"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="600"
                    dominantBaseline="central"
                  >
                    {layer.label}
                  </text>

                  {/* Layer Subtitle */}
                  <text
                    x="92"
                    y={layer.y + 38}
                    fill={isActive ? '#B8CADB' : '#7C92A8'}
                    fontSize="10.2"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    dominantBaseline="central"
                  >
                    {layer.summary}
                  </text>

                  {/* Subtle geometric node marks on right edge of each plane */}
                  <g transform={`translate(492, ${layer.y + 25})`}>
                    <rect
                      x="0"
                      y="-4"
                      width="8"
                      height="8"
                      rx="1"
                      fill={isActive ? layer.accent : '#1F324B'}
                      fillOpacity={isActive ? 0.95 : 0.7}
                    />
                    <rect
                      x="14"
                      y="-4"
                      width="8"
                      height="8"
                      rx="1"
                      fill={isActive ? '#F1F4F7' : '#1F324B'}
                      fillOpacity={isActive ? 0.45 : 0.5}
                    />
                    <rect
                      x="28"
                      y="-4"
                      width="8"
                      height="8"
                      rx="1"
                      fill="#1F324B"
                      fillOpacity={isActive ? 0.9 : 0.4}
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Layer Annotation Footer */}
        <div
          aria-live="polite"
          className="px-5 py-4 border-t border-[#9BAEC1]/14 bg-[#080E18]/90 space-y-1.5 min-h-[86px]"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-[#4DD5E5]">
              Layer {activeLayer.index} · {activeLayer.shortLabel}
            </span>
            <div className="flex items-center gap-1" role="group" aria-label="Switch system layer">
              {SYSTEM_LAYERS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActiveId(l.id)}
                  aria-label={`Show layer ${l.index}: ${l.shortLabel}`}
                  className={`px-1.5 py-0.5 text-[10px] font-mono rounded-sm transition-colors cursor-pointer ${
                    l.id === activeId
                      ? 'bg-[#182940] text-[#4DD5E5]'
                      : 'text-[#7C92A8] hover:text-[#F1F4F7]'
                  }`}
                >
                  {l.index}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs sm:text-[13px] text-[#9BAEC1] leading-relaxed">
            {activeLayer.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

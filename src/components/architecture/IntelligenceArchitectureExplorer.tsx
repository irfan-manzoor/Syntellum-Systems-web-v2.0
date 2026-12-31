import React, { Suspense, lazy, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Lock, Unlock } from 'lucide-react';
import { Link } from '../../router.tsx';
import {
  ARCHITECTURE_PRESETS,
  INTELLIGENCE_ARCHITECTURE_LAYERS,
  type ArchitectureLayerContent,
  type ArchitectureVariant,
  type StratumId,
} from '../../data/intelligenceArchitecture.ts';

const LazyAmbientCanvas = lazy(() => import('./IntelligenceAmbientCanvas.tsx'));

interface IntelligenceArchitectureExplorerProps {
  variant?: ArchitectureVariant;
  layers?: ArchitectureLayerContent[];
  heading?: string;
  subheading?: string;
  badge?: string;
  id?: string;
  className?: string;
}

const ORDERED_IDS: StratumId[] = ['01', '02', '03', '04', '05'];

/**
 * Miniature semantic vector icons embedded cleanly inside each architectural slab so
 * the dimensional structure communicates real systems engineering without clutter.
 */
function LayerSubGlyphs({ id, lit, accent }: { id: StratumId; lit: boolean; accent: string }) {
  const stroke = lit ? accent : '#7C92A8';
  const op = lit ? 0.92 : 0.35;

  if (id === '01') {
    return (
      <g transform="translate(418, 12)" opacity={op}>
        <ellipse cx="14" cy="6" rx="9" ry="3.2" fill="none" stroke={stroke} strokeWidth="1.1" />
        <path d="M5 6 v14 c0 1.8 4 3.2 9 3.2 s9 -1.4 9 -3.2 V6" fill="none" stroke={stroke} strokeWidth="1.1" />
        <path d="M5 13 c0 1.8 4 3.2 9 3.2 s9 -1.4 9 -3.2" fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.7" />
        <rect x="34" y="4" width="16" height="20" rx="1.5" fill="none" stroke={stroke} strokeWidth="1.1" />
        <line x1="38" y1="10" x2="46" y2="10" stroke={stroke} strokeWidth="0.9" />
        <line x1="38" y1="14" x2="46" y2="14" stroke={stroke} strokeWidth="0.9" />
        <line x1="38" y1="18" x2="43" y2="18" stroke={stroke} strokeWidth="0.9" />
        <rect x="60" y="5" width="9" height="8" rx="1" fill={lit ? accent : 'none'} fillOpacity="0.28" stroke={stroke} strokeWidth="1" />
        <rect x="72" y="5" width="9" height="8" rx="1" fill="none" stroke={stroke} strokeWidth="1" />
        <rect x="60" y="16" width="21" height="7" rx="1" fill="none" stroke={stroke} strokeWidth="1" />
      </g>
    );
  }
  if (id === '02') {
    return (
      <g transform="translate(418, 12)" opacity={op}>
        <polygon points="14,3 25,9 25,21 14,27 3,21 3,9" fill={lit ? accent : 'none'} fillOpacity="0.18" stroke={stroke} strokeWidth="1.1" />
        <polyline points="3,9 14,15 25,9" fill="none" stroke={stroke} strokeWidth="0.9" />
        <line x1="14" y1="15" x2="14" y2="27" stroke={stroke} strokeWidth="0.9" />
        <circle cx="40" cy="8" r="2.2" fill={stroke} />
        <circle cx="52" cy="14" r="2.2" fill={stroke} />
        <circle cx="40" cy="21" r="2.2" fill={stroke} />
        <line x1="40" y1="8" x2="52" y2="14" stroke={stroke} strokeWidth="0.9" />
        <line x1="52" y1="14" x2="40" y2="21" stroke={stroke} strokeWidth="0.9" />
        <line x1="40" y1="8" x2="40" y2="21" stroke={stroke} strokeWidth="0.8" strokeDasharray="2 2" />
        <rect x="64" y="16" width="4" height="9" fill={stroke} />
        <rect x="70" y="11" width="4" height="14" fill={stroke} />
        <rect x="76" y="6" width="4" height="19" fill={stroke} />
      </g>
    );
  }
  if (id === '03') {
    return (
      <g transform="translate(418, 12)" opacity={op}>
        <polygon points="14,4 24,14 14,24 4,14" fill={lit ? accent : 'none'} fillOpacity="0.22" stroke={stroke} strokeWidth="1.1" />
        <line x1="24" y1="14" x2="36" y2="8" stroke={stroke} strokeWidth="1" />
        <line x1="24" y1="14" x2="36" y2="20" stroke={stroke} strokeWidth="1" />
        <rect x="36" y="4" width="12" height="8" rx="1.5" fill="none" stroke={stroke} strokeWidth="1" />
        <rect x="36" y="16" width="12" height="8" rx="1.5" fill="none" stroke={stroke} strokeWidth="1" />
        <path d="M62 5 h14 v9 c0 5 -7 9 -7 9 s-7 -4 -7 -9 z" fill={lit ? accent : 'none'} fillOpacity="0.18" stroke={stroke} strokeWidth="1.1" />
        <polyline points="66,13 68.5,15.5 73,10.5" fill="none" stroke={stroke} strokeWidth="1.1" />
      </g>
    );
  }
  if (id === '04') {
    return (
      <g transform="translate(418, 12)" opacity={op}>
        <rect x="4" y="6" width="18" height="16" rx="2" fill="none" stroke={stroke} strokeWidth="1.1" />
        <line x1="22" y1="11" x2="38" y2="11" stroke={stroke} strokeWidth="1" />
        <line x1="22" y1="17" x2="38" y2="17" stroke={stroke} strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="46" cy="14" r="8" fill={lit ? accent : 'none'} fillOpacity="0.18" stroke={stroke} strokeWidth="1.1" />
        <circle cx="46" cy="14" r="2.2" fill={stroke} />
        <line x1="54" y1="14" x2="66" y2="9" stroke={stroke} strokeWidth="1" />
        <line x1="54" y1="14" x2="66" y2="19" stroke={stroke} strokeWidth="1" />
        <rect x="66" y="5" width="14" height="7" rx="1" fill="none" stroke={stroke} strokeWidth="1" />
        <rect x="66" y="16" width="14" height="7" rx="1" fill="none" stroke={stroke} strokeWidth="1" />
      </g>
    );
  }
  return (
    <g transform="translate(418, 12)" opacity={op}>
      <rect x="4" y="4" width="32" height="21" rx="2" fill={lit ? accent : 'none'} fillOpacity="0.16" stroke={stroke} strokeWidth="1.1" />
      <line x1="4" y1="10" x2="36" y2="10" stroke={stroke} strokeWidth="0.9" />
      <polyline points="9,21 16,16 22,18 30,12" fill="none" stroke={stroke} strokeWidth="1.2" />
      <path d="M48 19 a8 8 0 1 1 14 -3" fill="none" stroke={stroke} strokeWidth="1.1" />
      <polygon points="62,13 65,18 59,18" fill={stroke} />
      <circle cx="75" cy="14" r="4" fill={lit ? accent : 'none'} fillOpacity="0.85" stroke={stroke} strokeWidth="1" />
    </g>
  );
}

/**
 * Detailed isometric 5-layer architectural diagram with progressive state activation
 * and instance-scoped SVG definition IDs so multiple explorers can coexist safely.
 */
function ArchitectureStageSvg({
  instanceId,
  layers,
  activeId,
  variant,
  emphasizedStrata,
  onSelect,
}: {
  instanceId: string;
  layers: ArchitectureLayerContent[];
  activeId: StratumId;
  variant: ArchitectureVariant;
  emphasizedStrata: StratumId[];
  onSelect: (id: StratumId) => void;
}) {
  const titleId = `iae-svg-title-${instanceId}`;
  const descId = `iae-svg-desc-${instanceId}`;
  const cyanSlabId = `iae-cyan-slab-${instanceId}`;
  const blueSlabId = `iae-blue-slab-${instanceId}`;
  const builtSlabId = `iae-built-slab-${instanceId}`;
  const ghostSlabId = `iae-ghost-slab-${instanceId}`;
  const spineGradId = `iae-spine-grad-${instanceId}`;
  const glowId = `iae-glow-${instanceId}`;

  const activeIndex = ORDERED_IDS.indexOf(activeId);
  const allComplete = variant === 'full' && activeId === '05';
  const yPositions: Record<StratumId, number> = {
    '05': 36,
    '04': 114,
    '03': 192,
    '02': 270,
    '01': 348,
  };

  return (
    <svg
      viewBox="0 0 600 442"
      className="w-full h-auto block select-none overflow-visible"
      role="group"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>The Intelligence Architecture — Five Progressive Layers</title>
      <desc id={descId}>
        Interactive five-layer architectural structure progressing from Information (01), Intelligence (02), Orchestration (03), Integration (04), to Operational Outcomes (05).
      </desc>

      <defs>
        <linearGradient id={cyanSlabId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B4D6A" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0C2236" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={blueSlabId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3F78" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0D1D3A" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={builtSlabId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#132A42" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#0A1728" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={ghostSlabId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E1A2B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#070E1A" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={spineGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#4DD5E5" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#568DFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#4DD5E5" stopOpacity="0.95" />
        </linearGradient>
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer Spatial Frame Ellipse */}
      <ellipse
        cx="296"
        cy="226"
        rx="268"
        ry="158"
        fill="none"
        stroke="#4DD5E5"
        strokeOpacity={allComplete ? 0.34 : 0.14}
        strokeWidth="0.9"
        strokeDasharray="6 10"
      />

      {/* Base Perspective Foundation Grid */}
      <g opacity={activeIndex >= 0 ? 0.5 : 0.25}>
        <polygon points="84,412 508,412 558,434 34,434" fill="#0B192B" fillOpacity="0.45" stroke="#4DD5E5" strokeOpacity="0.22" strokeWidth="0.8" />
        <line x1="190" y1="412" x2="164" y2="434" stroke="#4DD5E5" strokeOpacity="0.18" strokeWidth="0.7" />
        <line x1="296" y1="412" x2="296" y2="434" stroke="#4DD5E5" strokeOpacity="0.22" strokeWidth="0.7" />
        <line x1="402" y1="412" x2="428" y2="434" stroke="#4DD5E5" strokeOpacity="0.18" strokeWidth="0.7" />
      </g>

      {/* Vertical Ascending Backbone Conduits */}
      {[156, 296, 436].map((cx, i) => {
        const bottomY = 408;
        const activeTopY = yPositions[activeId] + 24;
        return (
          <g key={cx}>
            <line x1={cx} y1={bottomY} x2={cx} y2={62} stroke="#9BAEC1" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 5" />
            <line
              x1={cx}
              y1={bottomY}
              x2={cx}
              y2={62}
              stroke={`url(#${spineGradId})`}
              strokeWidth={i === 1 ? 2.2 : 1.3}
              strokeOpacity={i === 1 ? 0.65 : 0.35}
              style={{
                transformBox: 'view-box',
                transformOrigin: `${cx}px ${bottomY}px`,
                transform: `scaleY(${Math.max(0.08, (bottomY - activeTopY) / (bottomY - 62))})`,
                transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <line
              x1={cx}
              y1={bottomY}
              x2={cx}
              y2={activeTopY}
              stroke={i === 1 ? '#4DD5E5' : '#568DFF'}
              strokeWidth={i === 1 ? 2.4 : 1.6}
              strokeLinecap="round"
              filter={i === 1 ? `url(#${glowId})` : undefined}
              className={`signal-line ${i === 1 ? 'signal-line-delay-1' : i === 2 ? 'signal-line-delay-2' : ''}`}
            />
          </g>
        );
      })}

      {/* Outer Evaluation Return Loop */}
      <path
        d="M 526 66 C 584 66, 586 382, 526 382"
        fill="none"
        stroke="#568DFF"
        strokeOpacity={allComplete || activeId === '05' ? 0.65 : 0.16}
        strokeWidth={allComplete ? 1.8 : 1.1}
        strokeDasharray="4 6"
        style={{ transition: 'stroke-opacity 400ms ease' }}
      />
      {(allComplete || activeId === '05') && (
        <path
          d="M 526 66 C 584 66, 586 382, 526 382"
          fill="none"
          stroke="#4DD5E5"
          strokeWidth="2.2"
          filter={`url(#${glowId})`}
          className="signal-line-fast"
        />
      )}
      <text
        x="584"
        y="226"
        fill={allComplete ? '#4DD5E5' : '#7C92A8'}
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
        textAnchor="middle"
        transform="rotate(90 584 226)"
        letterSpacing="0.16em"
      >
        FEEDBACK LOOP
      </text>

      {/* Left Security & Governance Envelope */}
      <path
        d="M 66 382 C 12 382, 12 66, 66 66"
        fill="none"
        stroke="#568DFF"
        strokeOpacity={activeIndex >= 2 ? 0.52 : 0.16}
        strokeWidth={activeIndex >= 2 ? 1.6 : 1.1}
        strokeDasharray="4 6"
        style={{ transition: 'stroke-opacity 400ms ease' }}
      />
      {activeIndex >= 2 && (
        <path
          d="M 66 382 C 12 382, 12 66, 66 66"
          fill="none"
          stroke="#568DFF"
          strokeWidth="2"
          className="signal-line signal-line-delay-2"
        />
      )}
      <text
        x="20"
        y="226"
        fill={activeIndex >= 2 ? '#7DA8FF' : '#7C92A8'}
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
        textAnchor="middle"
        transform="rotate(-90 20 226)"
        letterSpacing="0.16em"
      >
        GOVERNANCE &amp; RBAC
      </text>

      {/* Five Isometric Platforms */}
      {layers.map((layer) => {
        const idx = ORDERED_IDS.indexOf(layer.id);
        const isSelected = layer.id === activeId;
        const isActivated =
          variant === 'full'
            ? idx <= activeIndex
            : emphasizedStrata.includes(layer.id) || isSelected;
        const y = yPositions[layer.id] - (isSelected ? 7 : 0);
        const depth = isSelected ? 12 : 9;

        const topLeft = [92, y];
        const topRight = [500, y];
        const botRight = [540, y + 50];
        const botLeft = [52, y + 50];

        return (
          <g
            key={layer.id}
            onClick={() => onSelect(layer.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(layer.id);
              }
            }}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            aria-label={`Select layer ${layer.id}: ${layer.title}${isSelected ? ' (selected)' : ''}`}
            className="cursor-pointer focus:outline-none focus-visible:opacity-100"
            style={{
              transition: 'opacity 360ms ease',
              opacity: isSelected ? 1 : isActivated ? 0.92 : 0.42,
            }}
          >
            {/* Projected ground shadow */}
            <polygon
              points={`${botLeft[0] + 8},${botLeft[1] + 20} ${botRight[0] - 8},${botRight[1] + 20} ${topRight[0]},${topRight[1] + 22} ${topLeft[0]},${topLeft[1] + 22}`}
              fill="#02050B"
              opacity={isSelected ? 0.56 : 0.25}
            />

            {/* Extruded front elevation */}
            <polygon
              points={`${botLeft[0]},${botLeft[1]} ${botRight[0]},${botRight[1]} ${botRight[0]},${botRight[1] + depth} ${botLeft[0]},${botLeft[1] + depth}`}
              fill={isSelected ? layer.accent : isActivated ? '#21405C' : '#101B2A'}
              fillOpacity={isSelected ? 0.44 : 0.34}
              stroke={isSelected ? layer.accent : isActivated ? '#4DD5E5' : '#9BAEC1'}
              strokeOpacity={isSelected ? 0.85 : isActivated ? 0.34 : 0.14}
              strokeWidth="0.9"
            />

            {/* Glass plane top surface */}
            <polygon
              points={`${topLeft[0]},${topLeft[1]} ${topRight[0]},${topRight[1]} ${botRight[0]},${botRight[1]} ${botLeft[0]},${botLeft[1]}`}
              fill={
                isSelected
                  ? layer.accent === '#4DD5E5'
                    ? `url(#${cyanSlabId})`
                    : `url(#${blueSlabId})`
                  : isActivated
                    ? `url(#${builtSlabId})`
                    : `url(#${ghostSlabId})`
              }
              stroke={isSelected ? layer.accent : isActivated ? '#4DD5E5' : '#9BAEC1'}
              strokeOpacity={isSelected ? 0.98 : isActivated ? 0.42 : 0.22}
              strokeWidth={isSelected ? 1.8 : 0.95}
              strokeDasharray={isActivated ? undefined : '4 4'}
              filter={isSelected ? `url(#${glowId})` : undefined}
            />

            {/* Active corner registration marks (non-color indicator of selection) */}
            {isSelected && (
              <>
                <polyline
                  points={`${topLeft[0] - 6},${topLeft[1] + 9} ${topLeft[0] - 1},${topLeft[1] - 3} ${topLeft[0] + 18},${topLeft[1] - 3}`}
                  fill="none"
                  stroke={layer.accent}
                  strokeWidth="1.6"
                />
                <polyline
                  points={`${topRight[0] + 6},${topRight[1] + 9} ${topRight[0] + 1},${topRight[1] - 3} ${topRight[0] - 18},${topRight[1] - 3}`}
                  fill="none"
                  stroke={layer.accent}
                  strokeWidth="1.6"
                />
              </>
            )}

            {/* Inner structural divisions */}
            <g opacity={isSelected ? 0.28 : isActivated ? 0.15 : 0.06}>
              <line x1="176" y1={y} x2="156" y2={y + 50} stroke={layer.accent} strokeWidth="0.7" />
              <line x1="296" y1={y} x2="296" y2={y + 50} stroke={layer.accent} strokeWidth="0.7" />
              <line x1="406" y1={y} x2="424" y2={y + 50} stroke={layer.accent} strokeWidth="0.7" />
            </g>

            {/* Layer Index */}
            <text
              x="98"
              y={y + 28}
              fill={isSelected ? layer.accent : isActivated ? '#4DD5E5' : '#7C92A8'}
              fontSize="12"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
              dominantBaseline="central"
            >
              {layer.id}
            </text>

            {/* Layer Title */}
            <text
              x="130"
              y={y + 20}
              fill={isSelected ? '#F1F4F7' : isActivated ? '#DCE6F0' : '#8EA2B6'}
              fontSize="15"
              fontFamily="Outfit, sans-serif"
              fontWeight="600"
              dominantBaseline="central"
              letterSpacing="-0.01em"
            >
              {layer.title}
            </text>

            {/* Concise technical label kept clear of right glyphs at x=418 */}
            <text
              x="130"
              y={y + 37}
              fill={isSelected ? '#BDD3E6' : '#7C92A8'}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              dominantBaseline="central"
            >
              {layer.visualComponents.slice(0, 2).join(' · ')}
            </text>

            {/* Meaningful miniature component glyphs */}
            <g transform={`translate(0, ${y})`}>
              <LayerSubGlyphs id={layer.id} lit={isActivated} accent={layer.accent} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Reusable Signature Experience: The Intelligence Architecture Explorer.
 * Organizes every layer in a business-first hierarchy:
 * 1) Business purpose -> 2) Operational application -> 3) Engineering detail.
 */
export function IntelligenceArchitectureExplorer({
  variant = 'full',
  layers = INTELLIGENCE_ARCHITECTURE_LAYERS,
  heading,
  subheading,
  badge,
  id = 'intelligence-architecture',
  className = '',
}: IntelligenceArchitectureExplorerProps) {
  const instanceId = useId().replace(/:/g, '');
  const preset = ARCHITECTURE_PRESETS[variant];
  const [activeId, setActiveId] = useState<StratumId>(preset.defaultActive);
  const [scrollSync, setScrollSync] = useState(preset.showScrollStory);
  const [inView, setInView] = useState(true);
  const [isClient, setIsClient] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const orderedLayerIds = useMemo(() => layers.map((l) => l.id), [layers]);
  const activeIdx = Math.max(0, orderedLayerIds.indexOf(activeId));
  const currentLayer = layers.find((l) => l.id === activeId) || layers[0];

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Pause CSS/Canvas animations whenever the explorer leaves the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;

    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px 120px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Progressive scroll storytelling (authoritatively paused once user selects directly)
  useEffect(() => {
    if (!preset.showScrollStory || !scrollSync) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    let rafId = 0;
    const syncFromScroll = () => {
      rafId = 0;
      const focalY = window.innerHeight * 0.48;
      let closestId: StratumId | null = null;
      let closestDist = Infinity;

      for (const sid of orderedLayerIds) {
        const node = stepRefs.current[sid];
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight * 1.1) continue;
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = sid;
        }
      }

      if (closestId) {
        setActiveId((prev) => (prev === closestId ? prev : closestId!));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [preset.showScrollStory, scrollSync, orderedLayerIds]);

  const handleManualSelect = (layerId: StratumId) => {
    setScrollSync(false);
    setActiveId(layerId);
  };

  const stepPrev = () => {
    setScrollSync(false);
    const nextIdx = (activeIdx - 1 + orderedLayerIds.length) % orderedLayerIds.length;
    setActiveId(orderedLayerIds[nextIdx]);
  };

  const stepNext = () => {
    setScrollSync(false);
    const nextIdx = (activeIdx + 1) % orderedLayerIds.length;
    setActiveId(orderedLayerIds[nextIdx]);
  };

  const getTabId = (layerId: StratumId) => `iae-${instanceId}-tab-${layerId}`;
  const getPanelId = (layerId: StratumId) => `iae-${instanceId}-panel-${layerId}`;

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      next = (idx + 1) % orderedLayerIds.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      next = (idx - 1 + orderedLayerIds.length) % orderedLayerIds.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = orderedLayerIds.length - 1;
    } else {
      return;
    }
    const nextId = orderedLayerIds[next];
    handleManualSelect(nextId);
    document.getElementById(getTabId(nextId))?.focus();
  };

  const isCompact = variant === 'editorial' || variant === 'industry';

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative overflow-x-clip bg-[#060C16] scroll-mt-16 ${
        isCompact ? 'py-14 rounded-xl border border-[#9BAEC1]/16' : 'py-24 lg:py-32'
      } ${!inView ? 'ia-paused' : ''} ${className}`}
    >
      {/* Lazy-loaded lightweight ambient canvas — paused off-screen, hidden tab, or reduced motion */}
      {isClient && !isCompact && (
        <Suspense fallback={null}>
          <LazyAmbientCanvas activeLayerIndex={activeIdx} paused={!inView} />
        </Suspense>
      )}

      {/* Controlled atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_28%_45%,rgba(77,213,229,0.09),rgba(86,141,255,0.04)_48%,transparent_76%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-[0.16em] uppercase">
              {badge || preset.badge}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.07] text-[#F1F4F7]">
              {heading || preset.heading}
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#A9BCCD] leading-relaxed">
            {subheading || preset.subheading}
          </p>
        </div>

        {/* Direct Exploration Control Rail (Accessible Tabs + Prev/Next + Scroll Sync Toggle) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#9BAEC1]/16">
          <div
            role="tablist"
            aria-label="Intelligence Architecture layers"
            className="flex flex-wrap items-center gap-2"
          >
            {layers.map((layer, idx) => {
              const selected = layer.id === activeId;
              const passed = variant === 'full' && idx <= activeIdx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  id={getTabId(layer.id)}
                  aria-selected={selected}
                  aria-controls={getPanelId(layer.id)}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleManualSelect(layer.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative min-h-[42px] px-3.5 py-2 rounded-sm border text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                    selected
                      ? layer.accent === '#568DFF'
                        ? 'bg-[#122444] border-[#568DFF]/85 text-[#F1F4F7] shadow-[0_0_20px_-8px_rgba(86,141,255,0.75)] ring-1 ring-[#568DFF]/45'
                        : 'bg-[#0F2A3E] border-[#4DD5E5]/85 text-[#F1F4F7] shadow-[0_0_20px_-8px_rgba(77,213,229,0.75)] ring-1 ring-[#4DD5E5]/45'
                      : passed
                        ? 'bg-[#0C1829] border-[#4DD5E5]/30 text-[#CBD7E3] hover:border-[#4DD5E5]/60'
                        : 'bg-transparent border-[#9BAEC1]/18 text-[#9BAEC1] hover:text-[#F1F4F7] hover:border-[#9BAEC1]/38'
                  }`}
                >
                  <span
                    className="font-mono text-[11px] tabular-nums"
                    style={{ color: selected ? layer.accent : passed ? '#4DD5E5' : '#7C92A8' }}
                  >
                    {layer.id}
                  </span>
                  <span>{layer.shortName}</span>
                  {selected && (
                    <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-current" />
                  )}
                  {!selected && passed && (
                    <Check aria-hidden="true" className="w-3 h-3 text-[#4DD5E5]/80" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {preset.showScrollStory && (
              <button
                type="button"
                onClick={() => setScrollSync((s) => !s)}
                aria-pressed={scrollSync}
                className="hidden lg:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-[11px] font-mono rounded-sm border border-[#9BAEC1]/22 text-[#A9BCCD] hover:text-[#F1F4F7] hover:border-[#4DD5E5]/50 transition-colors cursor-pointer"
                title={scrollSync ? 'Visual advances as you scroll' : 'Click to resume scroll progression'}
              >
                {scrollSync ? <Unlock className="w-3 h-3 text-[#4DD5E5]" /> : <Lock className="w-3 h-3" />}
                <span>{scrollSync ? 'Scroll sync on' : 'Locked · Resume sync'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous architecture layer"
              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-sm border border-[#9BAEC1]/24 text-[#CBD7E3] hover:border-[#4DD5E5]/60 hover:text-[#4DD5E5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={stepNext}
              aria-label="Next architecture layer"
              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-sm border border-[#9BAEC1]/24 text-[#CBD7E3] hover:border-[#4DD5E5]/60 hover:text-[#4DD5E5] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Split Experience: Sticky 3D Architecture Visual + Structured Info Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Dimensional Visual Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="arch-frame rounded-xl p-4 sm:p-6 overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-mono mb-3">
                <span style={{ color: currentLayer.accent }} className="tracking-[0.14em] uppercase">
                  {currentLayer.stateLabel} — {currentLayer.title}
                </span>
                <span className="text-[#7C92A8] tabular-nums">
                  {activeIdx + 1} / {layers.length}
                </span>
              </div>

              <ArchitectureStageSvg
                instanceId={instanceId}
                layers={layers}
                activeId={activeId}
                variant={variant}
                emphasizedStrata={preset.emphasizedStrata}
                onSelect={handleManualSelect}
              />

              {/* Progression meter bar */}
              <div className="mt-4 pt-3 border-t border-[#9BAEC1]/14 space-y-2">
                <div className="h-[2px] w-full bg-[#9BAEC1]/16 overflow-hidden rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-[#4DD5E5] to-[#568DFF] transition-all duration-500 ease-out"
                    style={{ width: `${((activeIdx + 1) / layers.length) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#7C92A8]">
                  <span>01 Information</span>
                  <span>
                    {activeId === '05'
                      ? 'Complete connected architecture active'
                      : 'Click any platform or use arrow keys'}
                  </span>
                  <span>05 Outcomes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Business-First Explanatory Hierarchy + Semantic Scroll Story Checkpoints */}
          <div className="lg:col-span-6 space-y-6">
            <span className="sr-only" aria-live="polite">
              {currentLayer.stateLabel}: {currentLayer.title}
            </span>

            {/* Active Layer Detail Panel */}
            <div
              role="tabpanel"
              id={getPanelId(currentLayer.id)}
              aria-labelledby={getTabId(currentLayer.id)}
              key={currentLayer.id}
              className="arch-frame rounded-xl p-6 sm:p-8 space-y-7 panel-reveal"
              style={{
                borderColor:
                  currentLayer.accent === '#568DFF'
                    ? 'rgba(86,141,255,0.42)'
                    : 'rgba(77,213,229,0.38)',
              }}
            >
              {/* Layer Identity Header */}
              <div className="space-y-2.5 border-b border-[#9BAEC1]/14 pb-5">
                <span
                  className="text-xs font-mono tracking-[0.14em] uppercase"
                  style={{ color: currentLayer.accent }}
                >
                  {currentLayer.stateLabel} · {currentLayer.practiceLabel}
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
                  {currentLayer.id}. {currentLayer.title}
                </h3>
                <p className="text-sm sm:text-base text-[#C4D3E2] leading-relaxed">
                  {currentLayer.shortDescription}
                </p>
              </div>

              {/* 1. Business Purpose — Why does this layer matter? */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.12em] uppercase">
                  <span className="text-[#4DD5E5] tabular-nums">01</span>
                  <h4 className="text-[#F1F4F7]">Business purpose</h4>
                  <span className="text-[#7C92A8] normal-case tracking-normal">— Why it matters</span>
                </div>
                <p className="text-sm text-[#CBD7E3] leading-relaxed">{currentLayer.purpose}</p>
              </div>

              {/* 2. Operational Application — What does it enable? */}
              <div className="space-y-3 rounded-md bg-[#091526] border border-[#9BAEC1]/20 p-5">
                <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.12em] uppercase">
                  <span className="text-[#4DD5E5] tabular-nums">02</span>
                  <h4 className="text-[#F1F4F7]">Operational application</h4>
                  <span className="text-[#7C92A8] normal-case tracking-normal">— What it enables</span>
                </div>
                <div className="space-y-1.5">
                  <p className="text-sm sm:text-[15px] font-semibold text-[#F1F4F7]">
                    {currentLayer.illustrativeApplication.title}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#A9BCCD] leading-relaxed">
                    {currentLayer.illustrativeApplication.detail}
                  </p>
                </div>
                {/* Consultancy & Engineering Perspectives */}
                <div className="pt-3 border-t border-[#9BAEC1]/14 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="block font-mono text-[10px] text-[#568DFF] uppercase tracking-wider mb-1">
                      Consultancy lens
                    </span>
                    <span className="text-[#CBD7E3] leading-relaxed">
                      {currentLayer.consultancyLink}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] text-[#4DD5E5] uppercase tracking-wider mb-1">
                      Engineering lens
                    </span>
                    <span className="text-[#CBD7E3] leading-relaxed">
                      {currentLayer.engineeringLink}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. Engineering Detail — How is it implemented? */}
              <div className="space-y-5 pt-1 border-t border-[#9BAEC1]/14">
                <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.12em] uppercase pt-4">
                  <span className="text-[#4DD5E5] tabular-nums">03</span>
                  <h4 className="text-[#F1F4F7]">Engineering detail</h4>
                  <span className="text-[#7C92A8] normal-case tracking-normal">— How it is built</span>
                </div>

                {/* Inputs -> Outputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#070E1A]/75 border border-[#9BAEC1]/14 rounded-sm p-4 space-y-2">
                    <h5 className="text-[10px] font-mono text-[#7C92A8] tracking-[0.12em] uppercase">
                      Typical inputs
                    </h5>
                    <ul className="space-y-1 text-xs text-[#CBD7E3]">
                      {currentLayer.inputs.map((inp) => (
                        <li key={inp} className="flex items-center gap-2">
                          <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#7C92A8] shrink-0" />
                          <span>{inp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#070E1A]/75 border border-[#4DD5E5]/24 rounded-sm p-4 space-y-2">
                    <h5 className="text-[10px] font-mono text-[#4DD5E5] tracking-[0.12em] uppercase">
                      Typical outputs
                    </h5>
                    <ul className="space-y-1 text-xs text-[#F1F4F7]">
                      {currentLayer.outputs.map((out) => (
                        <li key={out} className="flex items-center gap-2">
                          <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#4DD5E5] shrink-0" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Representative Technologies */}
                <div className="space-y-2">
                  <h5 className="text-[10px] font-mono text-[#7C92A8] tracking-[0.12em] uppercase">
                    Representative technologies
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {currentLayer.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-mono text-[#CBD7E3] bg-[#0B1525] border border-[#9BAEC1]/20 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Engineering Considerations */}
                <div className="space-y-2">
                  <h5 className="text-[10px] font-mono text-[#7C92A8] tracking-[0.12em] uppercase">
                    Key considerations
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#A9BCCD]">
                    {currentLayer.engineeringConsiderations.map((ec) => (
                      <li key={ec} className="leading-relaxed flex items-start gap-2">
                        <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 text-[#4DD5E5] shrink-0 mt-0.5" />
                        <span>{ec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Progressive Scroll Storytelling Rail (Semantic buttons, desktop only, non-blocking) */}
            {preset.showScrollStory && (
              <div className="hidden lg:block space-y-2 pt-2">
                <p className="text-[10px] font-mono text-[#7C92A8] tracking-[0.14em] uppercase px-1">
                  Narrative checkpoints (click any layer to lock)
                </p>
                <div className="space-y-2">
                  {layers.map((step) => {
                    const isCurrent = step.id === activeId;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        data-ia-step={step.id}
                        aria-pressed={isCurrent}
                        ref={(el) => {
                          stepRefs.current[step.id] = el;
                        }}
                        className={`w-full text-left p-4 rounded-md border transition-all duration-200 cursor-pointer ${
                          isCurrent
                            ? 'bg-[#0E1E33]/90 border-[#4DD5E5]/60 ring-1 ring-[#4DD5E5]/30'
                            : 'bg-[#091220]/50 border-[#9BAEC1]/12 hover:border-[#9BAEC1]/30'
                        }`}
                        onClick={() => handleManualSelect(step.id)}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="flex items-baseline gap-2.5">
                            <span
                              className="text-[11px] font-mono tabular-nums"
                              style={{ color: isCurrent ? step.accent : '#7C92A8' }}
                            >
                              {step.id}
                            </span>
                            <span className="text-sm font-semibold text-[#F1F4F7]">
                              {step.title}
                            </span>
                          </span>
                          <span className="text-[10px] font-mono text-[#7C92A8] flex items-center gap-1.5">
                            {isCurrent && (
                              <span className="text-[#4DD5E5]">Active</span>
                            )}
                            <span>
                              {step.practiceFocus === 'consultancy'
                                ? 'Consultancy'
                                : step.practiceFocus === 'shared'
                                  ? 'Shared'
                                  : 'Engineering'}
                            </span>
                          </span>
                        </div>
                        <p className="text-xs text-[#9BAEC1] leading-relaxed mt-1 pl-7">
                          {step.shortDescription}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Integrated Practice Alignment Strip */}
        {preset.showPracticeStrip && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
            <div className="rounded-md border border-[#568DFF]/32 bg-[#0B162B]/80 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] font-mono text-[#568DFF] tracking-[0.14em] uppercase">
                  AI Consultancy spans the architecture
                </p>
                <p className="text-sm text-[#CBD7E3] leading-relaxed">
                  Opportunity identification · Strategy · Architecture · Assessment · Governance · Transformation
                </p>
              </div>
              <Link
                href="/ai-consultancy"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7DA8FF] hover:text-[#F1F4F7] transition-colors"
              >
                <span>Explore AI Consultancy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-md border border-[#4DD5E5]/32 bg-[#091A2B]/80 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] font-mono text-[#4DD5E5] tracking-[0.14em] uppercase">
                  AI Engineering builds and runs the stack
                </p>
                <p className="text-sm text-[#CBD7E3] leading-relaxed">
                  Intelligence systems · Orchestration · Integration · Deployment · Evaluation · Operations
                </p>
              </div>
              <Link
                href="/ai-engineering"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
              >
                <span>Explore AI Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

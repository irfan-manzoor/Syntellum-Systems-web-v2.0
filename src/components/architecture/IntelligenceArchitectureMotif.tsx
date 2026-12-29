import React from 'react';

export type StratumId = '01' | '02' | '03' | '04' | '05';

export interface ArchitectureStratum {
  id: StratumId;
  shortName: string;
  fullName: string;
  summary: string;
  dialect: 'consultancy' | 'engineering' | 'shared';
}

/**
 * Single source of truth for Syntellum's signature visual concept:
 * "The Intelligence Architecture" — transforming enterprise information into operational intelligence.
 */
export const INTELLIGENCE_STRATA: ArchitectureStratum[] = [
  {
    id: '01',
    shortName: 'Information',
    fullName: 'Enterprise Information & Systems',
    summary: 'ERP, CRM, documents, operational databases, and live event streams.',
    dialect: 'engineering',
  },
  {
    id: '02',
    shortName: 'Intelligence',
    fullName: 'Models & Retrieval Core',
    summary: 'Hybrid RAG, language models, applied ML, and schema grounding.',
    dialect: 'engineering',
  },
  {
    id: '03',
    shortName: 'Orchestration',
    fullName: 'Orchestration, Control & Governance',
    summary: 'Bounded workflows, RBAC permissions, decision gates, and guardrails.',
    dialect: 'shared',
  },
  {
    id: '04',
    shortName: 'Workflows',
    fullName: 'Applications & Operational Workflows',
    summary: 'Internal copilots, document triage, exception queues, and APIs.',
    dialect: 'shared',
  },
  {
    id: '05',
    shortName: 'Outcomes',
    fullName: 'Operational Intelligence & Outcomes',
    summary: 'Traceable decisions, cycle-time leverage, and verified reliability.',
    dialect: 'consultancy',
  },
];

/**
 * Compact horizontal Stratum Locator showing which layers of The Intelligence Architecture
 * a section, schematic, or application pattern activates.
 */
export function StratumLocator({
  active,
  dialect = 'cyan',
  label,
}: {
  active: StratumId[];
  dialect?: 'blue' | 'cyan' | 'mixed';
  label?: string;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-3 text-[10px] font-mono">
      {label && <span className="text-[#7C92A8] tracking-[0.14em] uppercase">{label}</span>}
      <div
        className="inline-flex items-center gap-1"
        aria-label={`Active architecture layers: ${active.join(', ')}`}
      >
        {INTELLIGENCE_STRATA.map((st) => {
          const isOn = active.includes(st.id);
          const colorClass =
            dialect === 'blue'
              ? 'bg-[#568DFF] border-[#568DFF]/80 text-[#060B14]'
              : dialect === 'cyan'
                ? 'bg-[#4DD5E5] border-[#4DD5E5]/80 text-[#060B14]'
                : st.id === '05' || st.id === '03'
                  ? 'bg-[#568DFF] border-[#568DFF]/80 text-[#060B14]'
                  : 'bg-[#4DD5E5] border-[#4DD5E5]/80 text-[#060B14]';
          return (
            <span
              key={st.id}
              title={`Stratum ${st.id}: ${st.fullName}`}
              className={`px-1.5 py-0.5 rounded-[2px] border tabular-nums transition-colors ${
                isOn
                  ? `${colorClass} font-semibold`
                  : 'bg-transparent border-[#9BAEC1]/20 text-[#7C92A8]/65'
              }`}
            >
              {st.id}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Architectural vertical spine connector bridging consecutive homepage sections into one
 * continuous narrative rather than isolated stacked bands.
 */
export function StratumBridge({
  chapter,
  title,
  accent = 'cyan',
}: {
  chapter: string;
  title: string;
  accent?: 'blue' | 'cyan';
}) {
  const accentHex = accent === 'blue' ? '#568DFF' : '#4DD5E5';
  return (
    <div
      aria-hidden="true"
      className="relative z-20 flex items-center justify-center h-0 pointer-events-none select-none"
    >
      {/* Full-width hairline datum */}
      <div
        className="w-full h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(155,174,193,0.16) 20%, ${accentHex}66 50%, rgba(155,174,193,0.16) 80%, transparent 100%)`,
        }}
      />
      {/* Central chapter coordinate node */}
      <div className="absolute flex items-center gap-2.5 px-3.5 py-1 bg-[#060B14] border border-[#9BAEC1]/22 rounded-sm">
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: accentHex, boxShadow: `0 0 8px ${accentHex}` }}
        />
        <span className="text-[10px] font-mono tracking-[0.14em] uppercase whitespace-nowrap">
          <span style={{ color: accentHex }}>{chapter}</span>
          <span className="text-[#7C92A8] mx-1.5">·</span>
          <span className="text-[#CBD7E3]">{title}</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Subtle corner drafting ticks giving AI Consultancy compositions an orthographic
 * blueprint personality distinct from AI Engineering's dimensional conduits.
 */
export function BlueprintTicks({ color = '#568DFF' }: { color?: string }) {
  return (
    <g aria-hidden="true" className="pointer-events-none">
      <path d="M 0 12 L 0 0 L 12 0" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="1" />
    </g>
  );
}

export function BlueprintCornerFrame({
  color = '#568DFF',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span
        className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l"
        style={{ borderColor: color }}
      />
      <span
        className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r"
        style={{ borderColor: color }}
      />
      <span
        className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l"
        style={{ borderColor: color }}
      />
      <span
        className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r"
        style={{ borderColor: color }}
      />
    </div>
  );
}

/**
 * Compact signature motif emblem usable on practice pages (AI Consultancy = drafting blue,
 * AI Engineering = dynamic cyan) to unify the site under one visual identity.
 */
export function PracticeSignatureMark({
  dialect,
}: {
  dialect: 'consultancy' | 'engineering';
}) {
  const isConsultancy = dialect === 'consultancy';
  const accent = isConsultancy ? '#568DFF' : '#4DD5E5';

  return (
    <div className="rounded-md border border-[#9BAEC1]/18 bg-[#070E1A]/85 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[10px] font-mono tracking-[0.16em] uppercase" style={{ color: accent }}>
          {isConsultancy
            ? 'The Intelligence Architecture · Advisory Lens'
            : 'The Intelligence Architecture · Execution Lens'}
        </span>
        <StratumLocator
          active={isConsultancy ? ['03', '05'] : ['01', '02', '03', '04']}
          dialect={isConsultancy ? 'blue' : 'cyan'}
        />
      </div>

      <svg
        viewBox="0 0 640 120"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={
          isConsultancy
            ? 'Architectural drafting view highlighting strategy, governance, and outcome strata'
            : 'Dimensional execution view highlighting information, models, orchestration, and workflow strata'
        }
      >
        {isConsultancy ? (
          /* Orthographic Blueprint Dialect for AI Consultancy */
          <g>
            {/* Drafting grid */}
            {[80, 200, 320, 440, 560].map((gx) => (
              <line key={gx} x1={gx} y1="12" x2={gx} y2="108" stroke="#568DFF" strokeOpacity="0.1" strokeDasharray="2 4" />
            ))}
            <line x1="28" y1="60" x2="612" y2="60" stroke="#568DFF" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="28" y1="60" x2="612" y2="60" stroke="#568DFF" strokeWidth="1.8" className="signal-line" />

            {INTELLIGENCE_STRATA.map((st, idx) => {
              const cx = 80 + idx * 120;
              const focus = st.id === '03' || st.id === '05';
              return (
                <g key={st.id}>
                  <rect
                    x={cx - 48}
                    y={focus ? 24 : 36}
                    width="96"
                    height={focus ? 72 : 48}
                    fill={focus ? '#102140' : '#0A1322'}
                    stroke={focus ? '#568DFF' : '#9BAEC1'}
                    strokeOpacity={focus ? 0.9 : 0.25}
                    strokeWidth={focus ? 1.4 : 0.9}
                    strokeDasharray={focus ? undefined : '3 3'}
                  />
                  {/* Corner registration marks for focused consultancy strata */}
                  {focus && (
                    <>
                      <path d={`M ${cx - 53} 32 L ${cx - 53} 19 L ${cx - 40} 19`} fill="none" stroke="#568DFF" strokeWidth="1" />
                      <path d={`M ${cx + 53} 88 L ${cx + 53} 101 L ${cx + 40} 101`} fill="none" stroke="#568DFF" strokeWidth="1" />
                    </>
                  )}
                  <text x={cx} y={focus ? 47 : 55} fill={focus ? '#568DFF' : '#7C92A8'} fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
                    {st.id}
                  </text>
                  <text x={cx} y={focus ? 67 : 71} fill={focus ? '#F1F4F7' : '#9BAEC1'} fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">
                    {st.shortName}
                  </text>
                  {focus && (
                    <text x={cx} y="83" fill="#B8D0E4" fontSize="7.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
                      {st.id === '03' ? 'CONTROL & DESIGN' : 'DECISION VALUE'}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        ) : (
          /* Dimensional Dynamic Dialect for AI Engineering */
          <g>
            {/* Parallel isometric data rails */}
            <path d="M 32 42 L 608 42" stroke="#4DD5E5" strokeOpacity="0.22" strokeWidth="1" />
            <path d="M 32 60 L 608 60" stroke="#4DD5E5" strokeOpacity="0.36" strokeWidth="1.4" />
            <path d="M 32 78 L 608 78" stroke="#568DFF" strokeOpacity="0.22" strokeWidth="1" />
            <path d="M 32 60 L 608 60" stroke="#4DD5E5" strokeWidth="2.4" className="signal-line-fast" />
            {/* Return evaluation loop */}
            <path d="M 560 88 C 560 112, 200 112, 200 88" fill="none" stroke="#568DFF" strokeOpacity="0.35" strokeDasharray="3 4" />
            <path d="M 560 88 C 560 112, 200 112, 200 88" fill="none" stroke="#568DFF" strokeWidth="1.8" className="signal-line signal-line-delay-1" />

            {INTELLIGENCE_STRATA.map((st, idx) => {
              const cx = 80 + idx * 120;
              const focus = st.id !== '05';
              return (
                <g key={st.id}>
                  <polygon
                    points={`${cx - 42},32 ${cx + 50},32 ${cx + 42},82 ${cx - 50},82`}
                    fill={focus ? '#0F2538' : '#0A1322'}
                    stroke={focus ? '#4DD5E5' : '#9BAEC1'}
                    strokeOpacity={focus ? 0.8 : 0.25}
                    strokeWidth={focus ? 1.3 : 0.9}
                  />
                  <polygon
                    points={`${cx - 50},82 ${cx + 42},82 ${cx + 42},88 ${cx - 50},88`}
                    fill={focus ? '#4DD5E5' : '#1F324B'}
                    fillOpacity={focus ? 0.35 : 0.3}
                  />
                  <text x={cx} y="51" fill={focus ? '#4DD5E5' : '#7C92A8'} fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
                    {st.id}
                  </text>
                  <text x={cx} y="69" fill={focus ? '#F1F4F7' : '#9BAEC1'} fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">
                    {st.shortName}
                  </text>
                  {focus && (
                    <circle cx={cx + 32} cy="40" r="2.6" fill="#4DD5E5" className={idx === 1 ? 'node-pulse' : ''} />
                  )}
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}

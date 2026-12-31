import React, { useId } from 'react';

/**
 * Compact architectural diagram comparing why Isolated PoCs stall vs how Production Systems operate.
 */
export function PocToProductionVisual() {
  const uid = useId();
  const beamId = `${uid}-gap-beam`;
  return (
    <div className="rounded-md border border-[#9BAEC1]/18 bg-[#08101C]/85 p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="text-[#7C92A8]">Isolated PoC</span>
        <span className="text-[#4DD5E5]">Production Architecture</span>
      </div>

      <svg
        viewBox="0 0 460 116"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Diagram contrasting a fragile isolated proof-of-concept demo against a resilient integrated production AI system"
      >
        <defs>
          <linearGradient id={beamId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9BAEC1" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#4DD5E5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#4DD5E5" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Left: Fragile PoC */}
        <g>
          <rect x="8" y="24" width="112" height="68" rx="4" fill="#0E1726" stroke="#9BAEC1" strokeOpacity="0.28" strokeDasharray="4 4" />
          <text x="64" y="49" fill="#CBD7E3" fontSize="10.5" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">
            Standalone Demo
          </text>
          <text x="64" y="65" fill="#7C92A8" fontSize="8.2" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            Clean sample data
          </text>
          <text x="64" y="79" fill="#7C92A8" fontSize="8.2" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            No ACL · No evals
          </text>
        </g>

        {/* Bridging Arrow with animated signal */}
        <line x1="126" y1="58" x2="218" y2="58" stroke="#9BAEC1" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 4" />
        <line x1="126" y1="58" x2="218" y2="58" stroke={`url(#${beamId})`} strokeWidth="2.4" className="signal-line-fast" />
        <polygon points="218,54 226,58 218,62" fill="#4DD5E5" />
        <text x="174" y="45" fill="#4DD5E5" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          ENGINEERING GAP
        </text>

        {/* Right: Production System */}
        <g>
          <rect x="234" y="10" width="218" height="96" rx="5" fill="#102136" stroke="#4DD5E5" strokeOpacity="0.6" strokeWidth="1.2" />
          <text x="343" y="29" fill="#F1F4F7" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">
            Governed Production System
          </text>

          {/* 3 mini layers */}
          <rect x="248" y="39" width="60" height="26" rx="2" fill="#081220" stroke="#568DFF" strokeOpacity="0.55" />
          <text x="278" y="55" fill="#B8D0E4" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">RBAC</text>

          <rect x="314" y="39" width="58" height="26" rx="2" fill="#081220" stroke="#4DD5E5" strokeOpacity="0.55" />
          <text x="343" y="55" fill="#F1F4F7" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Eval CI</text>

          <rect x="378" y="39" width="60" height="26" rx="2" fill="#081220" stroke="#568DFF" strokeOpacity="0.55" />
          <text x="408" y="55" fill="#B8D0E4" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Fallback</text>

          {/* Live Enterprise Connectors */}
          <rect x="248" y="72" width="190" height="23" rx="2" fill="#0A1A2E" stroke="#4DD5E5" strokeOpacity="0.35" />
          <text x="343" y="87" fill="#4DD5E5" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            ERP · CRM · Identity · Audit Logs
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Compact embedded diagram for Practice 01 — AI Consultancy monolith.
 */
export function ConsultancyFrameworkPreview() {
  return (
    <div className="rounded-md bg-[#091220]/80 border border-[#568DFF]/24 p-4">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#7C92A8] mb-2">
        <span>STRATEGIC DECISION FRAMEWORK</span>
        <span className="text-[#568DFF]">CLARITY BEFORE CODE</span>
      </div>
      <svg
        viewBox="0 0 420 92"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Consultancy decision sequence from opportunity mapping to readiness, architecture blueprint, and governance"
      >
        {/* Connecting line */}
        <line x1="36" y1="42" x2="384" y2="42" stroke="#568DFF" strokeOpacity="0.32" strokeWidth="1.5" />
        <line x1="36" y1="42" x2="384" y2="42" stroke="#568DFF" strokeWidth="2" className="signal-line" />

        {[
          { x: 50, label: 'Opportunity', sub: 'Value & fit', fill: '#122443' },
          { x: 156, label: 'Readiness', sub: 'Data & risk', fill: '#142A4D' },
          { x: 264, label: 'Architecture', sub: 'Blueprint', fill: '#163058' },
          { x: 370, label: 'Governance', sub: 'Policy & gate', fill: '#183563' },
        ].map((node, i) => (
          <g key={node.label}>
            <rect
              x={node.x - 42}
              y="22"
              width="84"
              height="40"
              rx="4"
              fill={node.fill}
              stroke="#568DFF"
              strokeOpacity={0.45 + i * 0.14}
              strokeWidth="1"
            />
            <circle cx={node.x} cy="22" r="3" fill="#568DFF" className={i === 2 ? 'node-pulse' : ''} />
            <text
              x={node.x}
              y="40"
              fill="#F1F4F7"
              fontSize="10"
              fontFamily="Outfit, sans-serif"
              fontWeight="600"
              textAnchor="middle"
            >
              {node.label}
            </text>
            <text
              x={node.x}
              y="54"
              fill="#9BAEC1"
              fontSize="7.8"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
            >
              {node.sub}
            </text>
          </g>
        ))}

        <text x="210" y="82" fill="#7C92A8" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          Decision Gate: Proceed · Re-scope · Defer
        </text>
      </svg>
    </div>
  );
}

/**
 * Compact embedded diagram for Practice 02 — AI Engineering monolith.
 */
export function EngineeringPipelinePreview() {
  return (
    <div className="rounded-md bg-[#091220]/80 border border-[#4DD5E5]/26 p-4">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#7C92A8] mb-2">
        <span>PRODUCTION EXECUTION PIPELINE</span>
        <span className="text-[#4DD5E5]">RELIABLE AT SCALE</span>
      </div>
      <svg
        viewBox="0 0 420 92"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Engineering pipeline sequence from data pipelines through retrieval and models, orchestration, to deployment and evaluation"
      >
        <line x1="36" y1="42" x2="384" y2="42" stroke="#4DD5E5" strokeOpacity="0.32" strokeWidth="1.5" />
        <line x1="36" y1="42" x2="384" y2="42" stroke="#4DD5E5" strokeWidth="2" className="signal-line-fast" />

        {/* Subtle return feedback arc */}
        <path
          d="M 370 62 C 370 84, 156 84, 156 62"
          fill="none"
          stroke="#4DD5E5"
          strokeOpacity="0.28"
          strokeDasharray="3 4"
        />

        {[
          { x: 50, label: 'Data Layer', sub: 'Clean & ACL', fill: '#0E2433' },
          { x: 156, label: 'RAG & Models', sub: 'Grounded AI', fill: '#102B3D' },
          { x: 264, label: 'Orchestration', sub: 'State & tools', fill: '#123347' },
          { x: 370, label: 'Eval & Ops', sub: 'Monitor CI', fill: '#143B52' },
        ].map((node, i) => (
          <g key={node.label}>
            <rect
              x={node.x - 42}
              y="22"
              width="84"
              height="40"
              rx="4"
              fill={node.fill}
              stroke="#4DD5E5"
              strokeOpacity={0.45 + i * 0.14}
              strokeWidth="1"
            />
            <circle cx={node.x} cy="22" r="3" fill="#4DD5E5" className={i === 1 ? 'node-pulse' : ''} />
            <text
              x={node.x}
              y="40"
              fill="#F1F4F7"
              fontSize="10"
              fontFamily="Outfit, sans-serif"
              fontWeight="600"
              textAnchor="middle"
            >
              {node.label}
            </text>
            <text
              x={node.x}
              y="54"
              fill="#B8D0E4"
              fontSize="7.8"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
            >
              {node.sub}
            </text>
          </g>
        ))}

        <text x="262" y="84" fill="#4DD5E5" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          Continuous regression feedback
        </text>
      </svg>
    </div>
  );
}

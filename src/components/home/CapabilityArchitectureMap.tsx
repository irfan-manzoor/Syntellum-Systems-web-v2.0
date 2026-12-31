import React, { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router.tsx';
import {
  BlueprintCornerFrame,
  StratumLocator,
  type StratumId,
} from '../architecture/IntelligenceArchitectureMotif.tsx';

type PracticeKey = 'consultancy' | 'engineering';

interface CapabilityItem {
  id: string;
  practice: PracticeKey;
  code: string;
  label: string;
  headline: string;
  summary: string;
  href: string;
  linkLabel: string;
  keyControls: string[];
  activeStrata: StratumId[];
  diagram: React.ReactNode;
}

function OpportunityMatrixSvg() {
  const uid = useId().replace(/:/g, '');
  const gradId = `quad-priority-${uid}`;
  return (
    <svg
      viewBox="0 0 680 280"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="AI opportunity mapping matrix plotting business value against data and operational readiness"
    >
      <defs>
        <radialGradient id={gradId} cx="78%" cy="24%" r="52%">
          <stop offset="0%" stopColor="#568DFF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#568DFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer Frame */}
      <rect x="64" y="20" width="590" height="212" rx="4" fill="#08111F" stroke="#9BAEC1" strokeOpacity="0.2" />
      <rect x="359" y="20" width="295" height="106" fill={`url(#${gradId})`} />

      {/* Quadrant Dividers */}
      <line x1="359" y1="20" x2="359" y2="232" stroke="#9BAEC1" strokeOpacity="0.22" strokeDasharray="4 6" />
      <line x1="64" y1="126" x2="654" y2="126" stroke="#9BAEC1" strokeOpacity="0.22" strokeDasharray="4 6" />

      {/* Axis Labels */}
      <text x="26" y="128" fill="#7C92A8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle" transform="rotate(-90 26 128)" letterSpacing="0.12em">
        BUSINESS IMPACT ↑
      </text>
      <text x="359" y="258" fill="#7C92A8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle" letterSpacing="0.12em">
        DATA &amp; OPERATIONAL READINESS →
      </text>

      {/* Quadrant Titles */}
      <text x="82" y="42" fill="#9BAEC1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">STRATEGIC BETS (PREP DATA FIRST)</text>
      <text x="636" y="42" fill="#4DD5E5" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="end">PRIORITY EXECUTION</text>
      <text x="82" y="218" fill="#7C92A8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">DEFER / NON-AI RULES</text>
      <text x="636" y="218" fill="#9BAEC1" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="end">TARGETED AUTOMATION</text>

      {/* Decision Progression Path */}
      <path d="M 228 84 Q 340 44 468 62" fill="none" stroke="#568DFF" strokeOpacity="0.35" strokeDasharray="4 5" />
      <path d="M 228 84 Q 340 44 468 62" fill="none" stroke="#4DD5E5" strokeWidth="1.8" className="signal-line-fast" />

      {/* Opportunity Nodes */}
      {[
        { x: 486, y: 66, r: 9, label: 'RAG Knowledge', active: true, color: '#4DD5E5' },
        { x: 566, y: 92, r: 8, label: 'Doc Triage', active: true, color: '#4DD5E5' },
        { x: 222, y: 86, r: 7, label: 'Forecasting', active: false, color: '#568DFF' },
        { x: 472, y: 168, r: 6, label: 'Internal Routing', active: false, color: '#568DFF' },
        { x: 184, y: 176, r: 5, label: 'Deterministic Rule', active: false, color: '#7C92A8' },
      ].map((n, i) => (
        <g key={n.label}>
          {n.active && (
            <circle cx={n.x} cy={n.y} r={n.r + 7} fill="none" stroke={n.color} strokeOpacity="0.38" className={`node-pulse ${i === 1 ? 'node-pulse-delay-1' : ''}`} />
          )}
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.color} fillOpacity={n.active ? 0.9 : 0.45} />
          <text x={n.x} y={n.y + n.r + 14} fill={n.active ? '#F1F4F7' : '#9BAEC1'} fontSize="9.5" fontFamily="Outfit, sans-serif" fontWeight="500" textAnchor="middle">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GovernanceBlueprintSvg() {
  return (
    <svg
      viewBox="0 0 680 280"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Enterprise AI architecture and governance blueprint with security boundary and decision gates"
    >
      {/* Outer Governance Envelope */}
      <rect x="24" y="20" width="632" height="236" rx="6" fill="#08111F" stroke="#568DFF" strokeOpacity="0.45" strokeDasharray="6 5" />
      <text x="42" y="42" fill="#568DFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="0.1em">
        ENTERPRISE GOVERNANCE &amp; SECURITY BOUNDARY
      </text>

      {/* Main Horizontal Decision Spine */}
      <line x1="90" y1="138" x2="590" y2="138" stroke="#568DFF" strokeOpacity="0.3" strokeWidth="2" />
      <line x1="90" y1="138" x2="590" y2="138" stroke="#4DD5E5" strokeWidth="2.4" className="signal-line" />

      {[
        { x: 102, w: 112, title: 'Business Case', sub: 'Problem & KPIs', accent: '#568DFF' },
        { x: 256, w: 112, title: 'Data & Risk', sub: 'PII · ACL · Legal', accent: '#568DFF' },
        { x: 410, w: 118, title: 'Solution Design', sub: 'Model & Infra', accent: '#4DD5E5' },
        { x: 564, w: 112, title: 'Build Gate', sub: 'Eval · Ownership', accent: '#4DD5E5' },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x - b.w / 2} y="92" width={b.w} height="92" rx="4" fill="#0E1D33" stroke={b.accent} strokeOpacity="0.6" strokeWidth="1.2" />
          <text x={b.x} y="114" fill={b.accent} fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            0{i + 1}
          </text>
          <text x={b.x} y="138" fill="#F1F4F7" fontSize="12" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">
            {b.title}
          </text>
          <text x={b.x} y="158" fill="#9BAEC1" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            {b.sub}
          </text>
          <circle cx={b.x} cy="184" r="3" fill={b.accent} className={i % 2 === 1 ? 'node-pulse' : ''} />
        </g>
      ))}

      {/* Cross-cutting Controls Floor */}
      <rect x="48" y="206" width="584" height="32" rx="3" fill="#0C1728" stroke="#9BAEC1" strokeOpacity="0.2" />
      <text x="340" y="226" fill="#CBD7E3" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle" letterSpacing="0.06em">
        Data Minimisation  ·  Human Oversight Policy  ·  Auditability  ·  Vendor Independence
      </text>
    </svg>
  );
}

function RagFlowSvg() {
  return (
    <svg
      viewBox="0 0 680 280"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Permission-aware RAG and enterprise knowledge retrieval flow diagram"
    >
      {/* Data Sources Column */}
      <g>
        <rect x="20" y="34" width="108" height="46" rx="3" fill="#0C1728" stroke="#9BAEC1" strokeOpacity="0.3" />
        <text x="74" y="54" fill="#F1F4F7" fontSize="10" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Policies &amp; PDFs</text>
        <text x="74" y="69" fill="#7C92A8" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Tables · OCR</text>

        <rect x="20" y="102" width="108" height="46" rx="3" fill="#0C1728" stroke="#9BAEC1" strokeOpacity="0.3" />
        <text x="74" y="122" fill="#F1F4F7" fontSize="10" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Wiki &amp; Manuals</text>
        <text x="74" y="137" fill="#7C92A8" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Live sync</text>

        <rect x="20" y="170" width="108" height="46" rx="3" fill="#0C1728" stroke="#568DFF" strokeOpacity="0.45" />
        <text x="74" y="190" fill="#F1F4F7" fontSize="10" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">User Identity</text>
        <text x="74" y="205" fill="#568DFF" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">SSO · RBAC ACL</text>
      </g>

      {/* Flowing Ingestion Wires */}
      <path d="M 128 57 L 178 110 M 128 125 L 178 125 M 128 193 L 178 140" fill="none" stroke="#4DD5E5" strokeOpacity="0.3" strokeWidth="1.4" />
      <path d="M 128 125 L 548 125" fill="none" stroke="#4DD5E5" strokeWidth="2.2" className="signal-line-fast" />

      {/* Hybrid Index & ACL Filter */}
      <rect x="178" y="64" width="126" height="122" rx="4" fill="#0F2036" stroke="#4DD5E5" strokeOpacity="0.58" strokeWidth="1.2" />
      <text x="241" y="88" fill="#4DD5E5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">HYBRID RETRIEVAL</text>
      <rect x="192" y="100" width="98" height="24" rx="2" fill="#081220" stroke="#9BAEC1" strokeOpacity="0.22" />
      <text x="241" y="116" fill="#CBD7E3" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Vector + BM25</text>
      <rect x="192" y="132" width="98" height="24" rx="2" fill="#081220" stroke="#568DFF" strokeOpacity="0.45" />
      <text x="241" y="148" fill="#B8D0E4" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ACL Pre-Filter</text>
      <text x="241" y="174" fill="#7C92A8" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Top-k Rerank</text>

      {/* Connector */}
      <line x1="304" y1="125" x2="346" y2="125" stroke="#4DD5E5" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Model Gateway */}
      <rect x="346" y="74" width="124" height="102" rx="4" fill="#10253E" stroke="#568DFF" strokeOpacity="0.6" strokeWidth="1.2" />
      <text x="408" y="98" fill="#568DFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">MODEL GATEWAY</text>
      <text x="408" y="124" fill="#F1F4F7" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Grounded LLM</text>
      <text x="408" y="142" fill="#9BAEC1" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Schema check</text>
      <text x="408" y="158" fill="#9BAEC1" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Zero-retention API</text>

      {/* Connector to Verified Output & Refusal Branch */}
      <path d="M 470 112 L 520 82 M 470 144 L 520 174" fill="none" stroke="#4DD5E5" strokeOpacity="0.4" strokeWidth="1.4" />

      {/* Cited Answer */}
      <rect x="520" y="46" width="140" height="72" rx="4" fill="#0F2C3D" stroke="#4DD5E5" strokeOpacity="0.8" strokeWidth="1.2" />
      <circle cx="534" cy="64" r="3" fill="#4DD5E5" className="node-pulse" />
      <text x="598" y="68" fill="#4DD5E5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">VERIFIED</text>
      <text x="590" y="90" fill="#F1F4F7" fontSize="10.5" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Cited Answer</text>
      <text x="590" y="106" fill="#B8D0E4" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Linked source chunks</text>

      {/* Safe Refusal */}
      <rect x="520" y="142" width="140" height="62" rx="4" fill="#0C1625" stroke="#9BAEC1" strokeOpacity="0.32" strokeDasharray="4 4" />
      <text x="590" y="169" fill="#CBD7E3" fontSize="10" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Safe Abstention</text>
      <text x="590" y="186" fill="#7C92A8" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">No source → escalate</text>

      <text x="340" y="250" fill="#7C92A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        Every query enforces document-level permissions before semantic retrieval executes
      </text>
    </svg>
  );
}

function AgentWorkflowSvg() {
  return (
    <svg
      viewBox="0 0 680 280"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Bounded agent orchestration workflow with explicit tool sandbox and human approval gate"
    >
      <line x1="80" y1="118" x2="540" y2="118" stroke="#4DD5E5" strokeOpacity="0.28" strokeWidth="1.6" />
      <line x1="80" y1="118" x2="540" y2="118" stroke="#4DD5E5" strokeWidth="2.4" className="signal-line-fast" />

      {/* Intake */}
      <rect x="20" y="78" width="110" height="80" rx="4" fill="#0C1728" stroke="#9BAEC1" strokeOpacity="0.35" />
      <text x="75" y="106" fill="#7C92A8" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">TRIGGER</text>
      <text x="75" y="126" fill="#F1F4F7" fontSize="10.5" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Intake Event</text>
      <text x="75" y="143" fill="#9BAEC1" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Email · API · File</text>

      {/* Extraction */}
      <rect x="164" y="78" width="122" height="80" rx="4" fill="#0F2036" stroke="#568DFF" strokeOpacity="0.6" />
      <text x="225" y="106" fill="#568DFF" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">PLANNER</text>
      <text x="225" y="126" fill="#F1F4F7" fontSize="10.5" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">State Router</text>
      <text x="225" y="143" fill="#9BAEC1" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Strict step budget</text>

      {/* Tool Sandbox */}
      <rect x="320" y="42" width="142" height="152" rx="4" fill="#0E253A" stroke="#4DD5E5" strokeOpacity="0.65" strokeWidth="1.2" />
      <text x="391" y="64" fill="#4DD5E5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">BOUNDED TOOLS</text>
      {['Extract Schema', 'Validate Policy', 'Draft Action'].map((tool, idx) => (
        <g key={tool}>
          <rect x="336" y={78 + idx * 34} width="110" height="24" rx="2" fill="#081220" stroke="#4DD5E5" strokeOpacity="0.3" />
          <text x="391" y={94 + idx * 34} fill="#CBD7E3" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">{tool}</text>
        </g>
      ))}

      {/* Confidence Gate Branches */}
      <path d="M 462 100 L 516 74 M 462 138 L 516 172" fill="none" stroke="#4DD5E5" strokeOpacity="0.45" strokeWidth="1.5" />

      <rect x="516" y="40" width="144" height="68" rx="4" fill="#0F2C3D" stroke="#4DD5E5" strokeOpacity="0.78" />
      <circle cx="530" cy="56" r="3" fill="#4DD5E5" className="node-pulse" />
      <text x="588" y="68" fill="#F1F4F7" fontSize="10.5" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">ERP / CRM Sync</text>
      <text x="588" y="86" fill="#B8D0E4" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">High confidence + log</text>

      <rect x="516" y="138" width="144" height="68" rx="4" fill="#182642" stroke="#568DFF" strokeOpacity="0.78" />
      <circle cx="530" cy="154" r="3" fill="#568DFF" className="node-pulse node-pulse-delay-1" />
      <text x="588" y="166" fill="#F1F4F7" fontSize="10.5" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Human Approval</text>
      <text x="588" y="184" fill="#B8D0E4" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Edge case / high impact</text>

      {/* Immutable Audit Floor */}
      <rect x="20" y="220" width="640" height="32" rx="3" fill="#0A1424" stroke="#9BAEC1" strokeOpacity="0.2" />
      <text x="340" y="240" fill="#9BAEC1" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        IMMUTABLE AUDIT TRAIL  ·  TOOL ALLOWLIST  ·  IDEMPOTENT RETRIES  ·  FALLBACK ROUTING
      </text>
    </svg>
  );
}

function DataPipelinesSvg() {
  return (
    <svg
      viewBox="0 0 680 280"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Data engineering and enterprise AI integration pipeline architecture"
    >
      <rect x="196" y="22" width="290" height="224" rx="5" fill="#0A1526" stroke="#4DD5E5" strokeOpacity="0.4" strokeDasharray="5 5" />
      <text x="341" y="42" fill="#4DD5E5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        PRIVATE VPC / CLIENT SECURITY BOUNDARY
      </text>

      {/* Left Sources */}
      {['ERP Systems', 'CRM & Tickets', 'Object Storage', 'Event Streams'].map((src, i) => (
        <g key={src}>
          <rect x="22" y={42 + i * 50} width="124" height="36" rx="3" fill="#0C1728" stroke="#9BAEC1" strokeOpacity="0.28" />
          <text x="84" y={64 + i * 50} fill="#CBD7E3" fontSize="9.5" fontFamily="Outfit, sans-serif" fontWeight="500" textAnchor="middle">{src}</text>
          <path d={`M 146 ${60 + i * 50} L 222 134`} fill="none" stroke="#568DFF" strokeOpacity="0.32" strokeWidth="1.2" />
        </g>
      ))}

      {/* Core Pipeline Blocks inside VPC */}
      <rect x="222" y="64" width="110" height="140" rx="4" fill="#10253E" stroke="#568DFF" strokeOpacity="0.6" />
      <text x="277" y="108" fill="#568DFF" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">INGESTION</text>
      <text x="277" y="130" fill="#F1F4F7" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Validate &amp;</text>
      <text x="277" y="146" fill="#F1F4F7" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Normalise</text>
      <text x="277" y="170" fill="#9BAEC1" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">PII mask · Lineage</text>

      <line x1="332" y1="134" x2="362" y2="134" stroke="#4DD5E5" strokeWidth="2" className="signal-line-fast" />

      <rect x="362" y="64" width="102" height="140" rx="4" fill="#0F2C3D" stroke="#4DD5E5" strokeOpacity="0.65" />
      <text x="413" y="108" fill="#4DD5E5" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">STORAGE</text>
      <text x="413" y="130" fill="#F1F4F7" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">Vector +</text>
      <text x="413" y="146" fill="#F1F4F7" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">SQL Store</text>
      <text x="413" y="170" fill="#B8D0E4" fontSize="7.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Versioned index</text>

      {/* Output APIs */}
      {['Internal Copilots', 'Analytics & ML', 'Operational APIs'].map((out, i) => (
        <g key={out}>
          <path d={`M 464 134 L 534 ${80 + i * 54}`} fill="none" stroke="#4DD5E5" strokeOpacity="0.38" strokeWidth="1.2" />
          <rect x="534" y={62 + i * 54} width="124" height="36" rx="3" fill="#0F2036" stroke="#4DD5E5" strokeOpacity="0.5" />
          <text x="596" y={84 + i * 54} fill="#F1F4F7" fontSize="9.5" fontFamily="Outfit, sans-serif" fontWeight="500" textAnchor="middle">{out}</text>
        </g>
      ))}
    </svg>
  );
}

function EvaluationOpsSvg() {
  return (
    <svg
      viewBox="0 0 680 280"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Continuous AI evaluation, deployment, and LLMOps feedback loop diagram"
    >
      {/* Top Track */}
      <line x1="90" y1="112" x2="590" y2="112" stroke="#4DD5E5" strokeOpacity="0.3" strokeWidth="2" />
      <line x1="90" y1="112" x2="590" y2="112" stroke="#4DD5E5" strokeWidth="2.5" className="signal-line" />

      {/* Closed Feedback Return Arc */}
      <path d="M 590 156 C 590 228, 90 228, 90 156" fill="none" stroke="#568DFF" strokeOpacity="0.32" strokeWidth="1.6" strokeDasharray="5 5" />
      <path d="M 590 156 C 590 228, 90 228, 90 156" fill="none" stroke="#568DFF" strokeWidth="2" className="signal-line signal-line-delay-2" />

      {[
        { x: 96, num: '01', title: 'Golden Suite', sub: 'Domain test cases', accent: '#568DFF' },
        { x: 258, num: '02', title: 'CI/CD Gate', sub: 'Prompt & model diff', accent: '#4DD5E5' },
        { x: 422, num: '03', title: 'Canary Release', sub: 'Shadow verification', accent: '#568DFF' },
        { x: 584, num: '04', title: 'Live Telemetry', sub: 'Cost · Drift · Error', accent: '#4DD5E5' },
      ].map((s, i) => (
        <g key={s.title}>
          <rect x={s.x - 66} y="66" width="132" height="90" rx="4" fill="#0E1D33" stroke={s.accent} strokeOpacity="0.65" strokeWidth="1.2" />
          <text x={s.x} y="88" fill={s.accent} fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">{s.num}</text>
          <text x={s.x} y="114" fill="#F1F4F7" fontSize="11.5" fontFamily="Outfit, sans-serif" fontWeight="600" textAnchor="middle">{s.title}</text>
          <text x={s.x} y="134" fill="#9BAEC1" fontSize="8.2" fontFamily="JetBrains Mono, monospace" textAnchor="middle">{s.sub}</text>
          <circle cx={s.x} cy="156" r="3" fill={s.accent} className={i === 1 || i === 3 ? 'node-pulse' : ''} />
        </g>
      ))}

      <rect x="206" y="206" width="268" height="28" rx="3" fill="#081220" stroke="#568DFF" strokeOpacity="0.4" />
      <text x="340" y="224" fill="#B8D0E4" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        Real failures expand regression benchmarks
      </text>
    </svg>
  );
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'opportunity',
    practice: 'consultancy',
    code: 'C-01',
    label: 'Opportunity Mapping',
    headline: 'Separate high-leverage AI investments from speculative noise.',
    summary:
      'We evaluate workflows against operational impact, data availability, integration cost, and risk tolerance so leadership commits budget only where AI beats simpler deterministic software.',
    href: '/ai-consultancy',
    linkLabel: 'Explore AI Consultancy',
    keyControls: ['Business-value scoring', 'Readiness baselines', 'Build vs buy vs defer'],
    activeStrata: ['01', '05'],
    diagram: <OpportunityMatrixSvg />,
  },
  {
    id: 'governance',
    practice: 'consultancy',
    code: 'C-02',
    label: 'Architecture & Governance',
    headline: 'Blueprint target systems before committing engineering capital.',
    summary:
      'Clear decision gates, security boundaries, data-handling rules, and human-oversight structures connect executive intent directly to buildable production specifications.',
    href: '/ai-consultancy',
    linkLabel: 'Explore AI Consultancy',
    keyControls: ['Solution blueprints', 'Security & PII policy', 'Human oversight gates'],
    activeStrata: ['03', '05'],
    diagram: <GovernanceBlueprintSvg />,
  },
  {
    id: 'rag',
    practice: 'engineering',
    code: 'E-01',
    label: 'RAG & Knowledge Flows',
    headline: 'Turn fragmented documents into verifiable, permission-safe answers.',
    summary:
      'Hybrid lexical and semantic retrieval enforces document-level access permissions before context reaches the model—returning linked citations or abstaining when evidence is absent.',
    href: '/ai-engineering',
    linkLabel: 'Explore AI Engineering',
    keyControls: ['Hybrid vector + BM25', 'ACL pre-filtering', 'Source citation checks'],
    activeStrata: ['01', '02', '04'],
    diagram: <RagFlowSvg />,
  },
  {
    id: 'agents',
    practice: 'engineering',
    code: 'E-02',
    label: 'Agent Orchestration',
    headline: 'Automate multi-step workflows inside explicit operational guardrails.',
    summary:
      'Bounded tool execution, strict state rules, and confidence-based human escalation remove repetitive coordination without turning critical systems over to unconstrained autonomy.',
    href: '/ai-engineering',
    linkLabel: 'Explore AI Engineering',
    keyControls: ['Tool allowlists', 'Human approval queues', 'Immutable audit logs'],
    activeStrata: ['02', '03', '04'],
    diagram: <AgentWorkflowSvg />,
  },
  {
    id: 'data',
    practice: 'engineering',
    code: 'E-03',
    label: 'Data & Integration',
    headline: 'Build the dependable pipelines and contracts intelligent systems require.',
    summary:
      'Validated ingestion, PII handling, versioned vector indexes, and typed service APIs connect AI reliably into existing ERP, CRM, database, and cloud environments.',
    href: '/ai-engineering',
    linkLabel: 'Explore AI Engineering',
    keyControls: ['Private VPC boundary', 'Schema validation', 'ERP & CRM connectors'],
    activeStrata: ['01', '03'],
    diagram: <DataPipelinesSvg />,
  },
  {
    id: 'eval',
    practice: 'engineering',
    code: 'E-04',
    label: 'Evaluation & LLMOps',
    headline: 'Engineer reliability, drift visibility, and maintainability into live systems.',
    summary:
      'Golden benchmark suites run before prompt or model changes ship. Live failures feed back into CI/CD tests so accuracy, latency, and unit economics stay predictable.',
    href: '/ai-engineering',
    linkLabel: 'Explore AI Engineering',
    keyControls: ['Golden benchmark CI', 'Canary rollout gates', 'Latency & cost telemetry'],
    activeStrata: ['02', '03', '05'],
    diagram: <EvaluationOpsSvg />,
  },
];

export function CapabilityArchitectureMap() {
  const uid = useId().replace(/:/g, '');
  const [activeId, setActiveId] = useState<string>('rag');
  const current = CAPABILITIES.find((c) => c.id === activeId) || CAPABILITIES[2];
  const consultancyItems = CAPABILITIES.filter((c) => c.practice === 'consultancy');
  const engineeringItems = CAPABILITIES.filter((c) => c.practice === 'engineering');

  const getTabId = (id: string) => `cap-${uid}-tab-${id}`;
  const getPanelId = (id: string) => `cap-${uid}-panel-${id}`;

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    const idx = CAPABILITIES.findIndex((c) => c.id === id);
    const total = CAPABILITIES.length;
    let next = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      next = (idx + 1) % total;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      next = (idx - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = total - 1;
    } else {
      return;
    }
    const nextId = CAPABILITIES[next].id;
    setActiveId(nextId);
    document.getElementById(getTabId(nextId))?.focus();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      {/* Left Grouped Interactive Navigation (single unified tablist for roving focus) */}
      <div className="lg:col-span-4 flex flex-col justify-between gap-6">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Technical capability architectures"
          className="space-y-6"
        >
          {/* AI Consultancy Group */}
          <div role="presentation" className="space-y-1.5">
            <p
              aria-hidden="true"
              className="text-[11px] font-mono text-[#568DFF] tracking-wider px-2 pb-1 border-b border-[#568DFF]/25"
            >
              Practice 01 · AI Consultancy
            </p>
            <div role="presentation" className="space-y-1">
              {consultancyItems.map((item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={getTabId(item.id)}
                    aria-selected={selected}
                    aria-controls={getPanelId(item.id)}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, item.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-sm border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? 'bg-[#12223D] border-[#568DFF]/80 ring-1 ring-[#568DFF]/35 text-[#F1F4F7] shadow-[0_0_24px_-10px_rgba(86,141,255,0.6)]'
                        : 'bg-transparent border-transparent text-[#9BAEC1] hover:bg-[#101B2A]/65 hover:text-[#F1F4F7]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`text-[10px] font-mono ${selected ? 'text-[#568DFF]' : 'text-[#7C92A8]'}`}>
                        {item.code}
                      </span>
                      <span className="text-sm font-semibold">{item.label}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform ${selected ? 'text-[#568DFF] translate-x-0.5' : 'text-[#7C92A8] opacity-50'}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Engineering Group */}
          <div role="presentation" className="space-y-1.5">
            <p
              aria-hidden="true"
              className="text-[11px] font-mono text-[#4DD5E5] tracking-wider px-2 pb-1 border-b border-[#4DD5E5]/25"
            >
              Practice 02 · AI Engineering
            </p>
            <div role="presentation" className="space-y-1">
              {engineeringItems.map((item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={getTabId(item.id)}
                    aria-selected={selected}
                    aria-controls={getPanelId(item.id)}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, item.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-sm border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? 'bg-[#0F263A] border-[#4DD5E5]/80 ring-1 ring-[#4DD5E5]/35 text-[#F1F4F7] shadow-[0_0_24px_-10px_rgba(77,213,229,0.55)]'
                        : 'bg-transparent border-transparent text-[#9BAEC1] hover:bg-[#101B2A]/65 hover:text-[#F1F4F7]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`text-[10px] font-mono ${selected ? 'text-[#4DD5E5]' : 'text-[#7C92A8]'}`}>
                        {item.code}
                      </span>
                      <span className="text-sm font-semibold">{item.label}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform ${selected ? 'text-[#4DD5E5] translate-x-0.5' : 'text-[#7C92A8] opacity-50'}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#7C92A8] px-2 pt-4 border-t border-[#9BAEC1]/12 leading-relaxed">
          All schematics are illustrative reference patterns tailored to each client&apos;s security, data, and operational environment.
        </p>
      </div>

      {/* Right Interactive Technical Schematic Stage */}
      <div
        role="tabpanel"
        id={getPanelId(current.id)}
        aria-labelledby={getTabId(current.id)}
        key={current.id}
        className={`relative lg:col-span-8 arch-frame rounded-lg overflow-hidden flex flex-col justify-between panel-reveal ${
          current.practice === 'consultancy' ? 'border-[#568DFF]/38' : 'border-[#4DD5E5]/34'
        }`}
      >
        {current.practice === 'consultancy' && <BlueprintCornerFrame color="#568DFF" />}

        <div className="p-6 sm:p-8 pb-5 space-y-3 border-b border-[#9BAEC1]/12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="text-xs font-mono tracking-wider"
              style={{ color: current.practice === 'consultancy' ? '#568DFF' : '#4DD5E5' }}
            >
              {current.code} · {current.practice === 'consultancy' ? 'Consultancy Blueprint' : 'Engineering System'}
            </span>
            <Link
              href={current.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F1F4F7] hover:text-[#4DD5E5] transition-colors"
            >
              <span>{current.linkLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <h3 className="text-2xl sm:text-[26px] font-semibold text-[#F1F4F7] tracking-tight leading-snug">
            {current.headline}
          </h3>
          <p className="text-sm text-[#9BAEC1] leading-relaxed max-w-2xl">
            {current.summary}
          </p>
        </div>

        {/* Full-Width Animated SVG Architecture Schematic */}
        <div className="p-4 sm:p-6 bg-[#060C16]/85">
          {current.diagram}
        </div>

        {/* Bottom Architectural Controls & Active Strata Strip */}
        <div className="px-6 py-4 border-t border-[#9BAEC1]/12 bg-[#0B1525]/85 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            {current.keyControls.map((ctrl) => (
              <span key={ctrl} className="inline-flex items-center gap-2 text-xs font-mono text-[#CBD7E3]">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: current.practice === 'consultancy' ? '#568DFF' : '#4DD5E5' }}
                />
                {ctrl}
              </span>
            ))}
          </div>

          <StratumLocator
            active={current.activeStrata}
            dialect={current.practice === 'consultancy' ? 'blue' : 'cyan'}
            label="Strata"
          />
        </div>
      </div>
    </div>
  );
}

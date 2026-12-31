import React, { useId } from 'react';

/**
 * Architectural inline SVG technical diagrams.
 * Pure vector geometry — crisp at every resolution, zero JS runtime weight,
 * no generic neural orbs or neon clichés.
 */

export function EnterpriseArchitectureDiagram() {
  const uid = useId().replace(/:/g, '');
  const titleId = `ent-arch-title-${uid}`;
  const descId = `ent-arch-desc-${uid}`;
  const arrowCyan = `arrow-cyan-${uid}`;
  const arrowMuted = `arrow-muted-${uid}`;

  return (
    <figure className="w-full bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-5 sm:p-8">
      <svg
        viewBox="0 0 820 380"
        className="w-full h-auto block"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
      >
        <title id={titleId}>Enterprise AI Reference Architecture</title>
        <desc id={descId}>
          Layered architecture showing enterprise data sources entering governed ingestion and security boundaries, feeding retrieval, language model, and workflow orchestration services, validated through evaluation and human oversight before reaching business operations.
        </desc>

        <defs>
          <marker id={arrowCyan} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#4DD5E5" />
          </marker>
          <marker id={arrowMuted} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#6F869E" />
          </marker>
        </defs>

        {/* Outer Governance Boundary */}
        <rect
          x="196"
          y="24"
          width="430"
          height="332"
          rx="4"
          fill="#0C1624"
          stroke="#4DD5E5"
          strokeOpacity="0.32"
          strokeDasharray="4 4"
        />
        <text x="214" y="47" fill="#4DD5E5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          CLIENT VPC / GOVERNED BOUNDARY
        </text>

        {/* Column 1: Enterprise Sources */}
        <text x="20" y="47" fill="#7C92A8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          01. SOURCES
        </text>
        {['ERP & CRM Systems', 'Contracts & Manuals', 'Operational Databases', 'Email & Case Queues'].map((label, i) => (
          <g key={label} transform={`translate(20, ${70 + i * 68})`}>
            <rect width="144" height="50" rx="3" fill="#142235" stroke="#9BAEC1" strokeOpacity="0.22" />
            <text x="14" y="29" fill="#F1F4F7" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="500">
              {label}
            </text>
            <line x1="144" y1="25" x2="190" y2="25" stroke="#6F869E" strokeWidth="1.2" markerEnd={`url(#${arrowMuted})`} />
          </g>
        ))}

        {/* Column 2: Data & Access Foundation */}
        <text x="216" y="76" fill="#9BAEC1" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          02. DATA &amp; ACCESS
        </text>
        <g transform="translate(216, 92)">
          <rect width="176" height="66" rx="3" fill="#142235" stroke="#9BAEC1" strokeOpacity="0.22" />
          <text x="14" y="26" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Ingestion &amp; Parsing
          </text>
          <text x="14" y="46" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Schema checks · PII filters
          </text>
        </g>
        <g transform="translate(216, 174)">
          <rect width="176" height="66" rx="3" fill="#142235" stroke="#9BAEC1" strokeOpacity="0.22" />
          <text x="14" y="26" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Hybrid Index &amp; ACL
          </text>
          <text x="14" y="46" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Vector + lexical · RBAC
          </text>
        </g>
        <g transform="translate(216, 256)">
          <rect width="176" height="66" rx="3" fill="#142235" stroke="#9BAEC1" strokeOpacity="0.22" />
          <text x="14" y="26" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Audit &amp; Telemetry
          </text>
          <text x="14" y="46" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Traces · Cost · Drift
          </text>
        </g>

        {/* Internal connectors Col 2 -> Col 3 */}
        <line x1="392" y1="125" x2="424" y2="125" stroke="#4DD5E5" strokeWidth="1.2" markerEnd={`url(#${arrowCyan})`} />
        <line x1="392" y1="207" x2="424" y2="207" stroke="#4DD5E5" strokeWidth="1.2" markerEnd={`url(#${arrowCyan})`} />
        <line x1="392" y1="289" x2="424" y2="289" stroke="#6F869E" strokeWidth="1.2" markerEnd={`url(#${arrowMuted})`} />

        {/* Column 3: Intelligence & Control */}
        <text x="430" y="76" fill="#9BAEC1" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          03. INTELLIGENCE CORE
        </text>
        <g transform="translate(430, 92)">
          <rect width="176" height="66" rx="3" fill="#142235" stroke="#568DFF" strokeOpacity="0.55" />
          <text x="14" y="26" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            LLM &amp; ML Gateway
          </text>
          <text x="14" y="46" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Routing · Fallback · Policy
          </text>
        </g>
        <g transform="translate(430, 174)">
          <rect width="176" height="66" rx="3" fill="#142235" stroke="#4DD5E5" strokeOpacity="0.55" />
          <text x="14" y="26" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Workflow Orchestrator
          </text>
          <text x="14" y="46" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Bounded tools · Citations
          </text>
        </g>
        <g transform="translate(430, 256)">
          <rect width="176" height="66" rx="3" fill="#142235" stroke="#9BAEC1" strokeOpacity="0.22" />
          <text x="14" y="26" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Evaluation Harness
          </text>
          <text x="14" y="46" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Regression · Quality gates
          </text>
        </g>

        {/* Connectors Col 3 -> Col 4 */}
        <line x1="606" y1="125" x2="652" y2="125" stroke="#6F869E" strokeWidth="1.2" markerEnd={`url(#${arrowMuted})`} />
        <line x1="606" y1="207" x2="652" y2="207" stroke="#4DD5E5" strokeWidth="1.2" markerEnd={`url(#${arrowCyan})`} />
        <line x1="606" y1="289" x2="652" y2="289" stroke="#6F869E" strokeWidth="1.2" markerEnd={`url(#${arrowMuted})`} />

        {/* Column 4: Business Operations */}
        <text x="658" y="47" fill="#7C92A8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          04. OPERATIONS
        </text>
        {[
          { label: 'Knowledge Work', sub: 'Verified citations' },
          { label: 'Human Review', sub: 'Exception queues' },
          { label: 'Downstream APIs', sub: 'Audited actions' },
        ].map((item, i) => (
          <g key={item.label} transform={`translate(658, ${92 + i * 82})`}>
            <rect width="142" height="66" rx="3" fill="#142235" stroke="#9BAEC1" strokeOpacity="0.26" />
            <text x="14" y="28" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              {item.label}
            </text>
            <text x="14" y="46" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              {item.sub}
            </text>
          </g>
        ))}

        {/* Bottom Feedback Loop */}
        <path
          d="M 729 322 L 729 342 L 518 342 L 518 324"
          fill="none"
          stroke="#568DFF"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          markerEnd={`url(#${arrowMuted})`}
        />
        <text x="546" y="338" fill="#7C92A8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          FEEDBACK &amp; REGRESSION LOOP
        </text>
      </svg>
      <figcaption className="mt-4 pt-3 border-t border-[#9BAEC1]/12 text-xs text-[#7C92A8] flex flex-wrap justify-between gap-2">
        <span>Illustrative reference architecture — adapted to each organisation&apos;s systems, risk profile, and deployment environment.</span>
        <span className="font-mono text-[#9BAEC1]">Figure 01</span>
      </figcaption>
    </figure>
  );
}

export function ConsultancyToEngineeringDiagram() {
  const uid = useId().replace(/:/g, '');
  const titleId = `practice-flow-title-${uid}`;
  const descId = `practice-flow-desc-${uid}`;
  const arrowId = `pf-arrow-${uid}`;

  return (
    <figure className="w-full bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-5 sm:p-7">
      <svg
        viewBox="0 0 820 190"
        className="w-full h-auto block"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
      >
        <title id={titleId}>Integrated Consultancy to Engineering Model</title>
        <desc id={descId}>
          Two connected practices: AI Consultancy handles framing, readiness, architecture, and governance, feeding through a clear decision gate into AI Engineering for build, integration, evaluation, and operations.
        </desc>

        <defs>
          <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#4DD5E5" />
          </marker>
        </defs>

        {/* Practice 01 Block */}
        <rect x="16" y="20" width="336" height="130" rx="4" fill="#142235" stroke="#568DFF" strokeOpacity="0.45" />
        <text x="36" y="48" fill="#568DFF" fontSize="10.5" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          PRACTICE 01 · AI CONSULTANCY
        </text>
        <text x="36" y="76" fill="#F1F4F7" fontSize="16" fontFamily="Outfit, sans-serif" fontWeight="600">
          Frame the right decision
        </text>
        <text x="36" y="106" fill="#9BAEC1" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
          Strategy · Readiness · Use-case prioritisation
        </text>
        <text x="36" y="128" fill="#9BAEC1" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
          Architecture blueprints · Governance · Adoption
        </text>

        {/* Decision Gate */}
        <line x1="352" y1="85" x2="386" y2="85" stroke="#4DD5E5" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />
        <rect x="390" y="54" width="40" height="62" rx="3" fill="#080E18" stroke="#4DD5E5" strokeOpacity="0.6" />
        <text
          x="410"
          y="85"
          fill="#4DD5E5"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
          dominantBaseline="central"
          transform="rotate(-90 410 85)"
        >
          GATE
        </text>
        <line x1="430" y1="85" x2="464" y2="85" stroke="#4DD5E5" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />

        {/* Practice 02 Block */}
        <rect x="468" y="20" width="336" height="130" rx="4" fill="#142235" stroke="#4DD5E5" strokeOpacity="0.45" />
        <text x="488" y="48" fill="#4DD5E5" fontSize="10.5" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          PRACTICE 02 · AI ENGINEERING
        </text>
        <text x="488" y="76" fill="#F1F4F7" fontSize="16" fontFamily="Outfit, sans-serif" fontWeight="600">
          Build &amp; operate the system
        </text>
        <text x="488" y="106" fill="#9BAEC1" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
          LLM &amp; RAG · Agentic workflows · Applied ML
        </text>
        <text x="488" y="128" fill="#9BAEC1" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
          Data pipelines · Integration · Evaluation &amp; Ops
        </text>

        {/* Bottom feedback note */}
        <text x="410" y="174" fill="#7C92A8" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" textAnchor="middle">
          Production evidence informs future prioritisation, architecture refinements, and governance updates.
        </text>
      </svg>
    </figure>
  );
}

export function RagPipelineDiagram() {
  const uid = useId().replace(/:/g, '');
  const titleId = `rag-diag-title-${uid}`;
  const descId = `rag-diag-desc-${uid}`;
  const arrowId = `rag-arrow-${uid}`;
  const steps = [
    { num: '01', title: 'Document Ingestion', sub: 'Parse · Clean · Metadata' },
    { num: '02', title: 'Permission Indexing', sub: 'Chunks · Hybrid ACL' },
    { num: '03', title: 'Retrieval & Re-rank', sub: 'Lexical + Vector search' },
    { num: '04', title: 'Grounded Generation', sub: 'Citations · Refusals' },
    { num: '05', title: 'Evaluation Loop', sub: 'Recall · Faithfulness' },
  ];

  return (
    <svg
      viewBox="0 0 820 180"
      className="w-full h-auto block"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>Permission-Aware RAG Pipeline</title>
      <desc id={descId}>
        Five-stage retrieval-augmented generation pipeline covering ingestion, permissioned indexing, hybrid retrieval and re-ranking, citation-grounded generation, and automated evaluation.
      </desc>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#4DD5E5" />
        </marker>
      </defs>
      {steps.map((s, idx) => {
        const x = 14 + idx * 162;
        return (
          <g key={s.num}>
            <rect
              x={x}
              y="32"
              width="144"
              height="92"
              rx="4"
              fill="#142235"
              stroke={idx === 2 || idx === 3 ? '#4DD5E5' : '#9BAEC1'}
              strokeOpacity={idx === 2 || idx === 3 ? 0.5 : 0.22}
            />
            <text x={x + 14} y="56" fill="#4DD5E5" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {s.num}
            </text>
            <text x={x + 14} y="82" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              {s.title}
            </text>
            <text x={x + 14} y="104" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              {s.sub}
            </text>
            {idx < steps.length - 1 && (
              <line
                x1={x + 144}
                y1="78"
                x2={x + 160}
                y2="78"
                stroke="#4DD5E5"
                strokeWidth="1.2"
                markerEnd={`url(#${arrowId})`}
              />
            )}
          </g>
        );
      })}
      <path
        d="M 734 124 L 734 152 L 248 152 L 248 128"
        fill="none"
        stroke="#568DFF"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        markerEnd={`url(#${arrowId})`}
      />
      <text x="490" y="147" fill="#7C92A8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        GOLDEN SET BENCHMARKS &amp; CHUNKING / RETRIEVAL TUNING
      </text>
    </svg>
  );
}

export function AgentOrchestrationDiagram() {
  const uid = useId().replace(/:/g, '');
  const titleId = `agent-diag-title-${uid}`;
  const descId = `agent-diag-desc-${uid}`;
  const arrowId = `ag-arrow-${uid}`;
  const nodes = [
    { x: 18, w: 120, num: '01', title: 'Event Trigger', sub: 'API / Email / Queue' },
    { x: 162, w: 136, num: '02', title: 'Workflow State', sub: 'Explicit rules & caps' },
    { x: 322, w: 138, num: '03', title: 'Tool Gateway', sub: 'RBAC & schema check' },
    { x: 484, w: 144, num: '04', title: 'Confidence Gate', sub: 'Auto vs. human triage' },
    { x: 652, w: 150, num: '05', title: 'Action & Audit', sub: 'ERP / Log / Notify' },
  ];

  return (
    <svg
      viewBox="0 0 820 180"
      className="w-full h-auto block"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>Bounded Agentic Workflow Orchestration</title>
      <desc id={descId}>
        Controlled multi-step workflow connecting event triggers to explicit state rules, permissioned tool calls, confidence-based human review gates, and audited actions.
      </desc>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#4DD5E5" />
        </marker>
      </defs>
      {nodes.map((n, i) => (
        <g key={n.num}>
          <rect
            x={n.x}
            y="24"
            width={n.w}
            height="86"
            rx="4"
            fill="#142235"
            stroke={i === 3 ? '#568DFF' : '#9BAEC1'}
            strokeOpacity={i === 3 ? 0.6 : 0.22}
          />
          <text x={n.x + 12} y="48" fill="#568DFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
            {n.num}
          </text>
          <text x={n.x + 12} y="73" fill="#F1F4F7" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            {n.title}
          </text>
          <text x={n.x + 12} y="93" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            {n.sub}
          </text>
          {i < nodes.length - 1 && (
            <line
              x1={n.x + n.w}
              y1="67"
              x2={nodes[i + 1].x - 2}
              y2="67"
              stroke="#4DD5E5"
              strokeWidth="1.2"
              markerEnd={`url(#${arrowId})`}
            />
          )}
        </g>
      ))}
      {/* Human escalation branch */}
      <line x1="556" y1="110" x2="556" y2="128" stroke="#4DD5E5" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
      <rect x="466" y="130" width="180" height="36" rx="3" fill="#0C1624" stroke="#4DD5E5" strokeOpacity="0.45" />
      <text x="556" y="152" fill="#F1F4F7" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" textAnchor="middle">
        Human Approval Queue (Exceptions)
      </text>
    </svg>
  );
}

export function EvaluationOpsDiagram() {
  const uid = useId().replace(/:/g, '');
  const titleId = `eval-diag-title-${uid}`;
  const descId = `eval-diag-desc-${uid}`;
  const arrowId = `ev-arrow-${uid}`;
  const lanes = [
    { num: '01', title: 'Offline Eval Suite', sub: 'Curated cases · Expected outputs' },
    { num: '02', title: 'CI/CD Quality Gate', sub: 'Block regressions before merge' },
    { num: '03', title: 'Staged Rollout', sub: 'Shadow mode · Provider fallback' },
    { num: '04', title: 'Live Observability', sub: 'Latency · Token cost · Error rates' },
  ];

  return (
    <svg
      viewBox="0 0 820 175"
      className="w-full h-auto block"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>AI Evaluation, Deployment, and LLMOps Lifecycle</title>
      <desc id={descId}>
        Continuous quality loop linking offline evaluation datasets, CI/CD regression gates, staged rollout with fallback logic, and production telemetry.
      </desc>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#4DD5E5" />
        </marker>
      </defs>
      {lanes.map((l, idx) => {
        const x = 18 + idx * 200;
        return (
          <g key={l.num}>
            <rect x={x} y="28" width="180" height="90" rx="4" fill="#142235" stroke="#9BAEC1" strokeOpacity="0.24" />
            <text x={x + 14} y="52" fill="#4DD5E5" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {l.num}
            </text>
            <text x={x + 14} y="78" fill="#F1F4F7" fontSize="12.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              {l.title}
            </text>
            <text x={x + 14} y="99" fill="#9BAEC1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              {l.sub}
            </text>
            {idx < lanes.length - 1 && (
              <line x1={x + 180} y1="73" x2={x + 198} y2="73" stroke="#4DD5E5" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
            )}
          </g>
        );
      })}
      <path
        d="M 708 118 L 708 148 L 108 148 L 108 122"
        fill="none"
        stroke="#568DFF"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        markerEnd={`url(#${arrowId})`}
      />
      <text x="410" y="143" fill="#7C92A8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        PRODUCTION FAILURE MODES ADDED BACK INTO EVALUATION DATASETS
      </text>
    </svg>
  );
}

export function DeliveryLifecycleDiagram() {
  const uid = useId().replace(/:/g, '');
  const titleId = `lc-diag-title-${uid}`;
  const descId = `lc-diag-desc-${uid}`;
  const stages = [
    { num: '01', name: 'Discover', gate: 'Scope' },
    { num: '02', name: 'Assess', gate: 'Go / Defer' },
    { num: '03', name: 'Architect', gate: 'Blueprint' },
    { num: '04', name: 'Engineer', gate: 'Eval Pass' },
    { num: '05', name: 'Deploy', gate: 'Handover' },
    { num: '06', name: 'Optimise', gate: 'Iterate' },
  ];

  return (
    <figure className="w-full bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-5 sm:p-7">
      <svg
        viewBox="0 0 820 140"
        className="w-full h-auto block"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
      >
        <title id={titleId}>Six-Stage Delivery Lifecycle</title>
        <desc id={descId}>
          Six sequential stages with decision gates: Discover, Assess, Architect, Engineer, Deploy, and Optimise.
        </desc>
        <line x1="64" y1="54" x2="756" y2="54" stroke="#9BAEC1" strokeOpacity="0.28" strokeWidth="1.5" />
        {/* Consultancy bracket */}
        <line x1="20" y1="112" x2="404" y2="112" stroke="#568DFF" strokeOpacity="0.6" strokeWidth="1.5" />
        <text x="212" y="128" fill="#568DFF" fontSize="10" fontFamily="JetBrains Mono, monospace" textAnchor="middle" letterSpacing="0.05em">
          CONSULTANCY FOCUS (01 – 03)
        </text>
        {/* Engineering bracket */}
        <line x1="416" y1="112" x2="800" y2="112" stroke="#4DD5E5" strokeOpacity="0.6" strokeWidth="1.5" />
        <text x="608" y="128" fill="#4DD5E5" fontSize="10" fontFamily="JetBrains Mono, monospace" textAnchor="middle" letterSpacing="0.05em">
          ENGINEERING FOCUS (04 – 06)
        </text>

        {stages.map((st, i) => {
          const cx = 74 + i * 134;
          const isEng = i >= 3;
          return (
            <g key={st.num}>
              <circle
                cx={cx}
                cy="54"
                r="20"
                fill="#080E18"
                stroke={isEng ? '#4DD5E5' : '#568DFF'}
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y="54"
                fill="#F1F4F7"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {st.num}
              </text>
              <text
                x={cx}
                y="22"
                fill="#F1F4F7"
                fontSize="13"
                fontFamily="Outfit, sans-serif"
                fontWeight="600"
                textAnchor="middle"
              >
                {st.name}
              </text>
              <text
                x={cx}
                y="92"
                fill="#9BAEC1"
                fontSize="10.5"
                fontFamily="Plus Jakarta Sans, sans-serif"
                textAnchor="middle"
              >
                Gate: {st.gate}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export type StratumId = '01' | '02' | '03' | '04' | '05';

export type ArchitectureVariant =
  | 'full'
  | 'consultancy'
  | 'engineering'
  | 'industry'
  | 'editorial';

export interface ArchitectureLayerContent {
  id: StratumId;
  stateLabel: string;
  shortName: string;
  title: string;
  shortDescription: string;
  purpose: string;
  practiceFocus: 'consultancy' | 'engineering' | 'shared';
  practiceLabel: string;
  consultancyLink: string;
  engineeringLink: string;
  accent: '#4DD5E5' | '#568DFF';
  visualComponents: string[];
  technologies: string[];
  inputs: string[];
  outputs: string[];
  illustrativeApplication: {
    title: string;
    detail: string;
  };
  engineeringConsiderations: string[];
}

export const INTELLIGENCE_ARCHITECTURE_LAYERS: ArchitectureLayerContent[] = [
  {
    id: '01',
    stateLabel: 'STATE 01',
    shortName: 'Information',
    title: 'Information',
    shortDescription:
      'Structured records, unstructured documents, databases, and operational systems that supply ground truth.',
    purpose:
      'Establish clean, governed, permission-aware access to the real enterprise data that intelligent systems depend on—rather than isolated sample files.',
    practiceFocus: 'engineering',
    practiceLabel: 'Data Foundations · Engineering + Readiness',
    consultancyLink: 'Data readiness assessment & source prioritisation',
    engineeringLink: 'Ingestion pipelines, parsing & lineage',
    accent: '#4DD5E5',
    visualComponents: ['Enterprise Databases', 'Documents & PDFs', 'Business Systems', 'Event Streams'],
    technologies: ['SQL & Warehouses', 'Document OCR / Parsing', 'Object Storage', 'Change Data Capture'],
    inputs: ['Contracts, manuals & RFQs', 'ERP & CRM tables', 'Operational telemetry'],
    outputs: ['Validated records', 'Chunked document corpus', 'Access-tagged metadata'],
    illustrativeApplication: {
      title: 'Unified technical & policy corpus',
      detail:
        'Normalising scattered PDFs, revision-controlled manuals, and ERP product records so downstream retrieval reflects current approved documents only.',
    },
    engineeringConsiderations: [
      'Preserve source document ACLs and retention policies at ingestion.',
      'Separate authoritative master data from informal working drafts.',
      'Track freshness and schema drift before models consume records.',
    ],
  },
  {
    id: '02',
    stateLabel: 'STATE 02',
    shortName: 'Intelligence',
    title: 'Intelligence',
    shortDescription:
      'Language models, knowledge retrieval, applied machine learning, and evaluation logic turning raw context into insight.',
    purpose:
      'Apply the right combination of deterministic rules, statistical models, hybrid retrieval, and language models—grounded strictly in verified evidence.',
    practiceFocus: 'engineering',
    practiceLabel: 'AI Engineering Core',
    consultancyLink: 'Model selection, feasibility & risk framing',
    engineeringLink: 'Hybrid RAG, LLM services & applied ML',
    accent: '#4DD5E5',
    visualComponents: ['Language Models', 'Knowledge Retrieval', 'Machine Learning', 'Reasoning & Eval'],
    technologies: ['Hybrid Vector + BM25', 'Enterprise LLM APIs', 'Gradient / Tabular ML', 'Structured Outputs'],
    inputs: ['Normalised data streams', 'Permission-filtered queries', 'Domain schemas'],
    outputs: ['Grounded answers with citations', 'Scored predictions', 'Validated structured JSON'],
    illustrativeApplication: {
      title: 'Evidence-grounded knowledge synthesis',
      detail:
        'Answering specialist queries across thousands of technical specifications with clickable citations—and explicitly abstaining when evidence is absent.',
    },
    engineeringConsiderations: [
      'Enforce ACL pre-filtering before semantic retrieval executes.',
      'Validate model outputs against typed schemas and citation checks.',
      'Benchmark accuracy, latency, and cost on representative domain test sets.',
    ],
  },
  {
    id: '03',
    stateLabel: 'STATE 03',
    shortName: 'Orchestration',
    title: 'Orchestration',
    shortDescription:
      'Bounded agents, tools, multi-step workflows, coordination logic, and human-in-the-loop approval checkpoints.',
    purpose:
      'Turn standalone model outputs into dependable multi-step processes with explicit state control, safe tool boundaries, and accountable human oversight.',
    practiceFocus: 'shared',
    practiceLabel: 'Shared · Governance + Engineering',
    consultancyLink: 'Control policies, escalation design & governance',
    engineeringLink: 'State machines, tool sandboxes & audit trails',
    accent: '#568DFF',
    visualComponents: ['Bounded Agents', 'Tool Sandbox', 'Workflow Rules', 'Human Approvals'],
    technologies: ['Stateful Orchestrators', 'Function / Tool Calling', 'Policy Engines', 'Review Queues'],
    inputs: ['Scored model outputs', 'Trigger events & emails', 'Business rule policies'],
    outputs: ['Verified workflow transitions', 'Exception review tasks', 'Immutable audit logs'],
    illustrativeApplication: {
      title: 'Confidence-gated RFQ & invoice triage',
      detail:
        'Extracting line items, running deterministic pricing checks, auto-advancing unambiguous records, and routing discrepancies directly to specialists.',
    },
    engineeringConsiderations: [
      'Bound agent loops with strict step budgets and explicit tool allowlists.',
      'Ensure idempotent retries so partial failures never duplicate transactions.',
      'Keep high-impact commitments behind accountable human approval gates.',
    ],
  },
  {
    id: '04',
    stateLabel: 'STATE 04',
    shortName: 'Integration',
    title: 'Integration',
    shortDescription:
      'APIs, enterprise applications, ERP and CRM connectors, identity boundaries, and external services.',
    purpose:
      'Embed intelligent capabilities directly inside the systems teams already rely on—eliminating fragile sidecar tools and manual copy-paste work.',
    practiceFocus: 'engineering',
    practiceLabel: 'Enterprise Integration · Engineering',
    consultancyLink: 'Target architecture & systems boundary design',
    engineeringLink: 'Typed APIs, ERP/CRM connectors & VPC security',
    accent: '#4DD5E5',
    visualComponents: ['API Gateways', 'ERP & CRM Systems', 'Enterprise Apps', 'External Services'],
    technologies: ['REST / GraphQL APIs', 'SSO / OAuth / RBAC', 'Private VPC Networking', 'Message Queues'],
    inputs: ['Approved workflow actions', 'Real-time user requests', 'External webhooks'],
    outputs: ['Synchronised ERP/CRM updates', 'Service responses', 'Operational event logs'],
    illustrativeApplication: {
      title: 'Bi-directional ERP & CRM enrichment',
      detail:
        'Writing verified summaries, structured classifications, and draft order entries straight into core enterprise systems under existing user permissions.',
    },
    engineeringConsiderations: [
      'Respect least-privilege identity scopes and zero-data-retention API paths.',
      'Design explicit timeouts, circuit breakers, and manual fallback queues.',
      'Isolate vendor model dependencies behind thin internal service interfaces.',
    ],
  },
  {
    id: '05',
    stateLabel: 'STATE 05',
    shortName: 'Outcomes',
    title: 'Operational Outcomes',
    shortDescription:
      'Business applications, decision support, operational workflows, and continuous evaluation feeding practical value.',
    purpose:
      'Connect the complete system to daily business decisions and measurable reliability—closing the feedback loop so performance holds up over time.',
    practiceFocus: 'consultancy',
    practiceLabel: 'Business Value · Consultancy + Operations',
    consultancyLink: 'Value tracking, transformation & adoption strategy',
    engineeringLink: 'Live telemetry, drift monitoring & regression CI',
    accent: '#568DFF',
    visualComponents: ['Business Apps', 'Decision Support', 'Live Workflows', 'Evaluation Loop'],
    technologies: ['Evaluation Benchmarks', 'Observability & Traces', 'Cost Monitoring', 'Adoption Analytics'],
    inputs: ['Integrated system outputs', 'Specialist feedback', 'Live operational telemetry'],
    outputs: ['Faster cycle times', 'Auditable decisions', 'Updated regression suites'],
    illustrativeApplication: {
      title: 'Closed-loop operational intelligence',
      detail:
        'Tracking review overrides, latency, and unit economics alongside business KPIs so engineering refinements address real operational friction.',
    },
    engineeringConsiderations: [
      'Feed real production edge cases back into automated evaluation suites.',
      'Track adoption and exception rates—not just model benchmark scores.',
      'Document ownership, runbooks, and handover clearly for internal teams.',
    ],
  },
];

export interface ArchitecturePreset {
  badge: string;
  heading: string;
  subheading: string;
  defaultActive: StratumId;
  emphasizedStrata: StratumId[];
  showScrollStory: boolean;
  showPracticeStrip: boolean;
}

export const ARCHITECTURE_PRESETS: Record<ArchitectureVariant, ArchitecturePreset> = {
  full: {
    badge: 'The Intelligence Architecture',
    heading: 'How enterprise information becomes operational intelligence.',
    subheading:
      'Explore all five interconnected layers directly—or scroll through the narrative to watch each layer activate progressively. These conceptual layers illustrate a reference structure, adapted to each organisation’s actual systems and constraints.',
    defaultActive: '01',
    emphasizedStrata: ['01', '02', '03', '04', '05'],
    showScrollStory: true,
    showPracticeStrip: true,
  },
  consultancy: {
    badge: 'Advisory Architecture Lens',
    heading: 'Aligning strategy, governance, and target architecture before building.',
    subheading:
      'AI Consultancy anchors opportunity framing, readiness, governance, and decision accountability across the full system lifecycle.',
    defaultActive: '05',
    emphasizedStrata: ['01', '03', '05'],
    showScrollStory: false,
    showPracticeStrip: false,
  },
  engineering: {
    badge: 'Engineering Architecture Lens',
    heading: 'Connecting data pipelines, models, orchestration, and live enterprise systems.',
    subheading:
      'AI Engineering turns architectural intent into reliable, evaluated, maintainable software inside real security boundaries.',
    defaultActive: '02',
    emphasizedStrata: ['01', '02', '03', '04'],
    showScrollStory: false,
    showPracticeStrip: false,
  },
  industry: {
    badge: 'Domain Reference Architecture',
    heading: 'How intelligent systems map into complex sector workflows.',
    subheading:
      'Inspect each conceptual layer to see how documents, models, controls, and existing core applications interact.',
    defaultActive: '03',
    emphasizedStrata: ['01', '02', '03', '04'],
    showScrollStory: false,
    showPracticeStrip: false,
  },
  editorial: {
    badge: 'System Reference Model',
    heading: 'The five layers of an enterprise AI system.',
    subheading:
      'Select any layer to review its role, typical technologies, and key engineering trade-offs.',
    defaultActive: '02',
    emphasizedStrata: ['01', '02', '03', '04', '05'],
    showScrollStory: false,
    showPracticeStrip: false,
  },
};

export interface IllustrativePattern {
  title: string;
  problem: string;
  pattern: string;
  keyControls: string;
}

export interface IndustryDomain {
  id: string;
  number: string;
  name: string;
  shortName: string;
  headline: string;
  challenges: string[];
  opportunities: string[];
  patterns: IllustrativePattern[];
  architectureNotes: string[];
}

export const INDUSTRY_DOMAINS: IndustryDomain[] = [
  {
    id: 'financial-professional-services',
    number: '01',
    name: 'Financial & Professional Services',
    shortName: 'Financial & Professional Services',
    headline: 'High-trust knowledge retrieval, document review, and audit-ready workflows.',
    challenges: [
      'High volumes of contracts, regulatory filings, advisory memos, and client disclosures requiring careful review.',
      'Strict confidentiality, client-segregation, and auditability obligations that rule out unmonitored consumer AI tools.',
      'Substantial senior analyst and practitioner time spent searching fragmented internal precedents and policies.',
    ],
    opportunities: [
      'Permission-aware internal knowledge systems linking answers directly to verified source passages.',
      'Structured extraction across due-diligence packs, agreements, and recurring reporting submissions.',
      'Exception-based review workflows combining deterministic rules with targeted anomaly detection.',
    ],
    patterns: [
      {
        title: 'Citation-Grounded Research Assistant',
        problem: 'Practitioners manually search years of internal guidance, memos, and policy documents to answer client or compliance questions.',
        pattern: 'Hybrid retrieval pipeline with document-level RBAC enforcing exact source citations and flagging unanswered gaps rather than guessing.',
        keyControls: 'Access-filtered vector indexing, zero-retention model routing, mandatory human verification.',
      },
      {
        title: 'Structured Contract & Disclosure Extraction',
        problem: 'Reviewing multi-document data rooms or vendor agreements slows transaction preparation and creates inconsistent clause tracking.',
        pattern: 'Layout-aware parsing paired with schema-constrained extraction outputting side-by-side clause summaries linked to original page references.',
        keyControls: 'Confidence thresholds routing ambiguous clauses to qualified reviewers with audit logs.',
      },
    ],
    architectureNotes: [
      'Client-isolated deployment boundaries',
      'Document-level access control on retrieval',
      'Immutable transformation and review logs',
    ],
  },
  {
    id: 'manufacturing-industrial',
    number: '02',
    name: 'Manufacturing & Industrial Operations',
    shortName: 'Manufacturing & Industrial',
    headline: 'Technical document intelligence, quoting workflows, and operational data foundations.',
    challenges: [
      'Complex multi-page RFQs, specifications, and engineering packages that delay quotation turnaround.',
      'Operational knowledge spread across manuals, maintenance logs, ERP records, and experienced technicians.',
      'Fragmented machine and quality data trapped in legacy systems or inconsistent plant-level spreadsheets.',
    ],
    opportunities: [
      'Assisted RFQ intake and structured specification extraction feeding downstream estimating workflows.',
      'Internal maintenance and troubleshooting knowledge assistants grounded in OEM manuals and historical logs.',
      'Predictive quality and equipment anomaly monitoring built on structured time-series and inspection data.',
    ],
    patterns: [
      {
        title: 'RFQ & Technical Specification Intake',
        problem: 'Sales engineers manually transcribe tolerances, materials, quantities, and compliance clauses from incoming PDF bid packages.',
        pattern: 'Multi-step document parsing and schema validation pipeline mapping extracted line items against internal SKU and capability catalogues.',
        keyControls: 'Human estimator sign-off on all extracted quantities, pricing inputs, and technical tolerances.',
      },
      {
        title: 'Equipment Documentation & Maintenance Assistant',
        problem: 'Technicians spend time locating relevant fault procedures across hundreds of legacy PDF manuals and shift notes.',
        pattern: 'Indexed technical knowledge retrieval supporting natural-language symptom lookup with direct links to approved service procedures.',
        keyControls: 'Version-controlled manual ingestion and clear source-document attribution.',
      },
    ],
    architectureNotes: [
      'Layout-preserving PDF and table parsing',
      'ERP/MRP integration via clean API boundaries',
      'Read-only analytical ingestion from plant data',
    ],
  },
  {
    id: 'logistics-supply-chain',
    number: '03',
    name: 'Logistics & Supply Chain',
    shortName: 'Logistics & Supply Chain',
    headline: 'Document automation, shipment exception handling, and cross-system coordination.',
    challenges: [
      'Multi-language shipping paperwork, invoices, packing lists, and customs forms prone to clerical mismatch.',
      'Frequent carrier delays and routing disruptions requiring manual coordination across emails, portals, and TMS/WMS platforms.',
      'Limited visibility across fragmented supplier, carrier, and warehouse data feeds.',
    ],
    opportunities: [
      'Automated extraction and cross-checking of shipping documents against purchase orders and shipment records.',
      'Structured exception triage workflows turning carrier alerts into consistent customer and operations actions.',
      'Data pipelines unifying transit, inventory, and historical lead-time records for better planning.',
    ],
    patterns: [
      {
        title: 'Shipping Document Reconciliation',
        problem: 'Discrepancies across commercial invoices, bills of lading, and packing lists create clearance delays and manual re-keying.',
        pattern: 'Automated document classification, field extraction, and deterministic cross-document mismatch detection feeding an operator exception queue.',
        keyControls: 'Zero blind approvals on mismatched customs codes, weights, or monetary totals.',
      },
      {
        title: 'Carrier Exception Triage Workflow',
        problem: 'Operations coordinators monitor unstructured carrier emails and portal notifications to identify affected orders manually.',
        pattern: 'Event-driven ingestion extracting affected shipment identifiers, matching downstream commitments, and drafting structured internal updates.',
        keyControls: 'Role-gated outbound communications and full audit trail of automated triage steps.',
      },
    ],
    architectureNotes: [
      'Idempotent webhook and queue orchestration',
      'Multi-language document extraction pipelines',
      'TMS/WMS/ERP integration adapters',
    ],
  },
  {
    id: 'technology-software',
    number: '04',
    name: 'Technology & Software Businesses',
    shortName: 'Technology & Software',
    headline: 'Product-grade AI architecture, evaluation engineering, and reliable production systems.',
    challenges: [
      'Pressure to integrate meaningful AI capabilities into existing software products without destabilising core reliability or margins.',
      'Prototype LLM features that perform inconsistently on real customer data and lack automated evaluation.',
      'Unpredictable model latency, vendor lock-in, and rising inference costs as usage grows.',
    ],
    opportunities: [
      'Well-architected AI product features embedded cleanly inside existing multi-tenant applications.',
      'Robust retrieval, structured output, and model-routing layers optimised for quality and unit economics.',
      'Automated evaluation suites, prompt regression checks, and operational monitoring across releases.',
    ],
    patterns: [
      {
        title: 'Multi-Tenant Knowledge & Search Layer',
        problem: 'Software products need semantic search and grounded Q&A across customer workspaces without risking cross-tenant data leakage.',
        pattern: 'Tenant-isolated indexing and retrieval architecture with hybrid ranking, strict authorisation checks, and usage telemetry per tenant.',
        keyControls: 'Automated cross-tenant isolation tests and rate-limited inference gateways.',
      },
      {
        title: 'CI/CD Evaluation & Model Governance Pipeline',
        problem: 'Product teams hesitate to update prompts or switch model providers because regressions are discovered only after customer complaints.',
        pattern: 'Versioned evaluation datasets integrated into pull requests measuring task accuracy, format validity, latency, and cost deltas.',
        keyControls: 'Blocking quality gates prior to staged rollout and rapid provider fallback.',
      },
    ],
    architectureNotes: [
      'Multi-tenant isolation and per-tenant metering',
      'Provider-agnostic LLM routing abstractions',
      'Continuous evaluation integrated with CI/CD',
    ],
  },
];

export interface CaseStudyTemplateField {
  stage: string;
  description: string;
}

export const CASE_STUDY_TEMPLATE: CaseStudyTemplateField[] = [
  { stage: 'Context', description: 'Industry domain, operational environment, and relevant system landscape.' },
  { stage: 'Business challenge', description: 'The specific operational bottleneck, decision problem, or risk requiring resolution.' },
  { stage: 'Constraints', description: 'Data availability, privacy boundaries, legacy integrations, budget, and compliance parameters.' },
  { stage: 'Approach', description: 'How consultancy framed the opportunity and determined whether and how to proceed.' },
  { stage: 'Architecture', description: 'Target-state system design, retrieval/model choices, security boundaries, and trade-offs.' },
  { stage: 'Engineering', description: 'Build, integration, evaluation harness, deployment pipeline, and operational controls.' },
  { stage: 'Verified outcome', description: 'Measured operational result substantiated against pre-engagement baselines.' },
  { stage: 'Lessons', description: 'Practical takeaways, limitations discovered, and guidance for ongoing operation.' },
];

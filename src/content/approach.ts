export interface LifecycleStage {
  number: string;
  slug: string;
  name: string;
  summary: string;
  focus: string[];
  possibleOutputs: string[];
  decisionGate: string;
}

export const DELIVERY_LIFECYCLE: LifecycleStage[] = [
  {
    number: '01',
    slug: 'discover',
    name: 'Discover',
    summary: 'Understand business objectives, operational workflows, existing systems, stakeholders, and real constraints before proposing solutions.',
    focus: [
      'Clarify commercial priorities and what meaningful improvement actually looks like.',
      'Map key workflows, handoffs, decision points, and manual bottlenecks.',
      'Inventory existing applications, data sources, security boundaries, and internal ownership.',
    ],
    possibleOutputs: [
      'Discovery brief and problem framing memo',
      'Current-state workflow and systems overview',
    ],
    decisionGate: 'Shared agreement on the problem worth solving and realistic scope boundaries.',
  },
  {
    number: '02',
    slug: 'assess',
    name: 'Assess',
    summary: 'Evaluate readiness, data quality, technical feasibility, risk profile, governance requirements, and expected operational value.',
    focus: [
      'Verify whether data exists, is accessible, and is sufficiently reliable for the intended task.',
      'Distinguish where AI adds genuine leverage from where deterministic automation is stronger.',
      'Identify privacy, regulatory, operational, and cost risks upfront.',
    ],
    possibleOutputs: [
      'Readiness and feasibility assessment',
      'Prioritised opportunity portfolio and risk matrix',
    ],
    decisionGate: 'Go / adjust / defer decision backed by candid feasibility evidence.',
  },
  {
    number: '03',
    slug: 'architect',
    name: 'Architect',
    summary: 'Define the target-state solution architecture, integration contracts, technology selections, evaluation strategy, and governance controls.',
    focus: [
      'Design data pipelines, model/retrieval patterns, fallback logic, and API boundaries.',
      'Establish privacy, access-control, isolation, and human-in-the-loop checkpoints.',
      'Define measurable acceptance and evaluation criteria before engineering begins.',
    ],
    possibleOutputs: [
      'Target-state architecture blueprint',
      'Integration plan, evaluation specification, and delivery roadmap',
    ],
    decisionGate: 'Architecture and risk review signed off by business and technical stakeholders.',
  },
  {
    number: '04',
    slug: 'engineer',
    name: 'Engineer',
    summary: 'Build, integrate, test, and evaluate the solution iteratively against realistic data and defined operational requirements.',
    focus: [
      'Implement ingestion pipelines, model/RAG/workflow services, and system integrations.',
      'Construct automated evaluation harnesses and regression tests around real edge cases.',
      'Involve operational users early to validate usefulness and exception handling.',
    ],
    possibleOutputs: [
      'Working software services and integration adapters',
      'Automated evaluation suite and staging benchmark report',
    ],
    decisionGate: 'Evaluation thresholds, security checks, and operational acceptance passed in staging.',
  },
  {
    number: '05',
    slug: 'deploy',
    name: 'Deploy',
    summary: 'Release into the intended operational environment with controlled rollout, monitoring, documentation, and clear human oversight.',
    focus: [
      'Execute staged rollout with fallback procedures and rollback capability.',
      'Instrument quality, latency, error, and cost monitoring with appropriate alerting.',
      'Deliver operational runbooks and enable internal teams to use and oversee the system.',
    ],
    possibleOutputs: [
      'Production deployment with observability configured',
      'Operational runbooks, architecture docs, and handover briefing',
    ],
    decisionGate: 'Production stability verified and operational ownership formally established.',
  },
  {
    number: '06',
    slug: 'optimise',
    name: 'Optimise',
    summary: 'Monitor real-world behaviour, analyse edge cases and user feedback, improve quality and efficiency, and maintain long-term reliability.',
    focus: [
      'Review production error modes, user corrections, drift signals, and cost patterns.',
      'Refine prompts, retrieval quality, workflows, or models using verified evaluation data.',
      'Assess emerging capabilities selectively where they demonstrably improve outcomes.',
    ],
    possibleOutputs: [
      'Periodic quality and operational review notes',
      'Targeted refinements and updated evaluation benchmarks',
    ],
    decisionGate: 'Ongoing evidence-led prioritisation aligned with operational priorities.',
  },
];

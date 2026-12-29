export interface PracticeCapability {
  id: string;
  title: string;
  businessProblem: string;
  approach: string;
  considerations: string[];
  outcomes: string[];
}

export interface PracticeData {
  slug: string;
  number: string;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  whoEngages: string[];
  capabilities: PracticeCapability[];
  possibleDeliverables: {
    title: string;
    detail: string;
  }[];
  transitionNote: {
    title: string;
    description: string;
    linkLabel: string;
    linkHref: string;
  };
}

export const AI_CONSULTANCY: PracticeData = {
  slug: 'ai-consultancy',
  number: '01',
  name: 'AI Consultancy',
  eyebrow: 'Practice 01 · Strategic & Technical Direction',
  headline: 'Decide where AI creates genuine value before committing engineering capital.',
  summary:
    'We help executive leadership, technology leaders, and operational teams evaluate AI opportunities, assess readiness and feasibility, design sound architectures, and establish pragmatic governance before building.',
  ctaLabel: 'Discuss an AI Challenge',
  ctaHref: '/contact',
  whoEngages: [
    'Executive teams seeking a realistic, commercially grounded AI direction rather than disconnected pilots.',
    'CTOs, CIOs, and VP Engineering leaders evaluating architecture, build-versus-buy decisions, and operational risk.',
    'Mid-market and growing businesses looking to adopt AI responsibly without over-investing in unnecessary complexity.',
    'Operations leaders aiming to reduce manual friction across document-heavy, knowledge-intensive, or cross-system workflows.',
  ],
  capabilities: [
    {
      id: 'ai-strategy-advisory',
      title: 'AI Strategy & Advisory',
      businessProblem:
        'Organisations face pressure to act on AI yet struggle to connect broad executive ambition to specific operational priorities, realistic budgets, and achievable delivery horizons.',
      approach:
        'We examine business objectives, core operational bottlenecks, existing systems, and team capabilities to define a focused strategy that prioritises measurable leverage over experimentation for its own sake.',
      considerations: [
        'Alignment with commercial objectives and operational constraints',
        'Build, buy, or integrate trade-offs across model and platform ecosystems',
        'Realistic sequencing across near-term improvements and foundational investments',
      ],
      outcomes: [
        'Clear executive alignment on where AI fits—and where simpler automation is stronger',
        'Reduced risk of funding speculative or unviable initiatives',
      ],
    },
    {
      id: 'ai-readiness-opportunity-assessment',
      title: 'AI Readiness & Opportunity Assessment',
      businessProblem:
        'Many AI initiatives stall mid-delivery because underlying data quality, access controls, process maturity, or integration readiness were never assessed honestly at the outset.',
      approach:
        'We assess data availability and quality, technical architecture, security constraints, workflow consistency, and organisational readiness so leaders understand both potential upside and real prerequisites.',
      considerations: [
        'Structured inventory of relevant data sources, formats, and ownership',
        'Assessment of privacy boundaries, regulatory exposure, and internal skills',
        'Identification of quick architectural blockers before delivery begins',
      ],
      outcomes: [
        'Candid view of organisational readiness and gap remediation priorities',
        'Decision-ready basis for planning realistic investment and timelines',
      ],
    },
    {
      id: 'use-case-prioritisation',
      title: 'AI Use-Case Identification & Prioritisation',
      businessProblem:
        'Teams frequently generate long wish lists of potential AI ideas without a disciplined way to separate technically feasible, high-value opportunities from low-impact distractions.',
      approach:
        'We work with business and technical stakeholders to document candidate use cases and evaluate each against operational impact, data readiness, technical feasibility, integration effort, and risk profile.',
      considerations: [
        'Distinguishing deterministic automation opportunities from probabilistic AI tasks',
        'Estimating human review overhead and operational change requirements',
        'Defining clear evaluation criteria before committing to prototypes',
      ],
      outcomes: [
        'A defensible, prioritised portfolio of candidate AI initiatives',
        'Focused scoping for a first production-bound pilot or engineering phase',
      ],
    },
    {
      id: 'ai-solution-architecture',
      title: 'AI Solution Architecture',
      businessProblem:
        'Poorly designed AI solutions create vendor lock-in, unpredictable inference costs, brittle integrations, and weak security boundaries that fail when moved beyond proof-of-concept.',
      approach:
        'We define pragmatic target-state architectures covering data ingestion, retrieval patterns, model routing, API integration, security boundaries, evaluation harnesses, and operational monitoring.',
      considerations: [
        'Model portability and clear abstraction layers to limit vendor lock-in',
        'Private VPC deployment options, data minimisation, and access control design',
        'Latency, reliability, fallback logic, and cost-control mechanisms',
      ],
      outcomes: [
        'Implementation-ready architecture blueprint grounded in your existing stack',
        'Clear technical specifications and risk controls prior to engineering',
      ],
    },
    {
      id: 'governance-responsible-ai',
      title: 'Enterprise AI Governance & Responsible AI',
      businessProblem:
        'Uncontrolled employee tool usage, ambiguous data-handling practices, and lack of human oversight expose organisations to privacy, intellectual property, legal, and reputational risks.',
      approach:
        'We design practical, proportionate governance frameworks tailored to your risk profile—covering acceptable use, data privacy, model evaluation standards, human-in-the-loop controls, and accountability.',
      considerations: [
        'Clear separation between low-risk productivity tools and high-impact automated decisions',
        'Model-provider data terms, access boundaries, and auditability requirements',
        'Awareness of applicable European and US regulatory expectations without over-engineering policy',
      ],
      outcomes: [
        'Actionable governance policies teams can follow in daily operations',
        'Stronger technical and procedural oversight before production release',
      ],
    },
    {
      id: 'ai-transformation-adoption',
      title: 'AI Transformation & Adoption',
      businessProblem:
        'Even well-engineered systems deliver limited value if operational teams distrust outputs, lack clear escalation workflows, or continue reverting to manual workarounds.',
      approach:
        'We help define operating models, human review workflows, feedback loops, and internal enablement plans so AI systems integrate smoothly into how people actually make decisions and execute work.',
      considerations: [
        'Role clarity between automated assistance and accountable human judgement',
        'Structured feedback capture to improve output quality over time',
        'Pragmatic rollout sequencing starting with willing operational teams',
      ],
      outcomes: [
        'Clear operational ownership after launch',
        'Higher sustained adoption grounded in practical workflow utility',
      ],
    },
  ],
  possibleDeliverables: [
    {
      title: 'AI Opportunity Assessment',
      detail: 'Structured evaluation of operational workflows and high-value areas for AI or automation.',
    },
    {
      title: 'Prioritised Use-Case Portfolio',
      detail: 'Ranked candidate initiatives scored transparently against business value, feasibility, and risk.',
    },
    {
      title: 'Feasibility Assessment',
      detail: 'Technical analysis of data readiness, model suitability, integration effort, and constraints.',
    },
    {
      title: 'Architecture Blueprint',
      detail: 'Target-state system design covering data flow, security boundaries, integration, and operations.',
    },
    {
      title: 'Implementation Roadmap',
      detail: 'Sequenced phases, decision gates, prerequisites, and practical ownership recommendations.',
    },
    {
      title: 'Governance Recommendations',
      detail: 'Proportionate controls for privacy, access management, evaluation, and human oversight.',
    },
    {
      title: 'Business Case Framing',
      detail: 'Realistic cost drivers, expected operational levers, assumptions, and risk factors for leadership review.',
    },
  ],
  transitionNote: {
    title: 'When Advisory Moves into Engineering',
    description:
      'Consultancy engagements are structured to stand on their own—leaving your organisation with clear decisions and actionable documentation. When the business case and architecture warrant implementation, Syntellum AI Engineering can take the blueprint directly into build, integration, evaluation, and production operations.',
    linkLabel: 'Explore AI Engineering',
    linkHref: '/ai-engineering',
  },
};

export const AI_ENGINEERING: PracticeData = {
  slug: 'ai-engineering',
  number: '02',
  name: 'AI Engineering',
  eyebrow: 'Practice 02 · Architecture, Build & Operations',
  headline: 'Design, build, integrate, and operate AI systems built for real business workflows.',
  summary:
    'We engineer maintainable, evaluated, and well-integrated AI-enabled systems—combining modern language models, retrieval architectures, applied machine learning, data pipelines, and conventional software engineering rigor.',
  ctaLabel: 'Discuss an AI Engineering Project',
  ctaHref: '/contact',
  whoEngages: [
    'Organisations ready to move a validated AI opportunity or architecture blueprint into production software.',
    'Engineering and product teams seeking specialist implementation of RAG, agentic workflows, or applied ML systems.',
    'Operations-heavy businesses needing reliable document processing, integration, and workflow automation connected to core ERP or CRM systems.',
    'Technical leaders requiring evaluation harnesses, guardrails, and operational discipline around existing LLM prototypes.',
  ],
  capabilities: [
    {
      id: 'genai-llm-engineering',
      title: 'Generative AI & LLM Engineering',
      businessProblem:
        'Ad-hoc prompt scripts and prototype wrappers break under variable inputs, latency spikes, model updates, and enterprise reliability expectations.',
      approach:
        'We engineer production LLM services with structured outputs, deterministic validation, prompt versioning, intelligent routing, caching, fallback handling, and cost visibility.',
      considerations: [
        'Selecting appropriate model tiers per task rather than defaulting to the largest model',
        'Strict schema enforcement between language model outputs and downstream software',
        'Zero-retention or private deployment patterns aligned to client policy',
      ],
      outcomes: [
        'Predictable, testable LLM components that integrate cleanly into software applications',
        'Transparent latency and inference cost characteristics',
      ],
    },
    {
      id: 'rag-enterprise-knowledge',
      title: 'RAG & Enterprise Knowledge Systems',
      businessProblem:
        'Critical operational knowledge sits fragmented across PDFs, technical manuals, policies, contracts, and internal repositories—making accurate retrieval slow and error-prone.',
      approach:
        'We build retrieval-augmented generation (RAG) pipelines with document parsing, thoughtful chunking, hybrid keyword and semantic search, re-ranking, access-control enforcement, and explicit source citations.',
      considerations: [
        'Document-level permission enforcement so users only retrieve authorised content',
        'Handling complex tables, scanned documents, version updates, and deletions',
        'Citation traceability so teams can verify generated answers directly against source material',
      ],
      outcomes: [
        'Grounded answers tied to verified internal sources rather than unsupported model recall',
        'Auditable retrieval quality measured against representative domain queries',
      ],
    },
    {
      id: 'agentic-ai-workflows',
      title: 'Agentic AI Systems & Orchestrated Workflows',
      businessProblem:
        'Multi-step knowledge work—gathering context, cross-checking rules, preparing drafts, and coordinating handoffs—requires more than single-turn chat interfaces, yet unconstrained autonomy introduces unacceptable risk.',
      approach:
        'We design bounded, state-managed workflow orchestration where AI components operate inside explicit tool permissions, validation checkpoints, retry logic, audit logs, and human approval gates.',
      considerations: [
        'Preferring deterministic workflow graphs wherever step order is known',
        'Least-privilege tool interfaces with strict input validation and execution caps',
        'Mandatory escalation paths for uncertain, irreversible, or high-impact actions',
      ],
      outcomes: [
        'Reliable multi-step task automation with traceable execution history',
        'Clear operational boundaries protecting downstream systems and business rules',
      ],
    },
    {
      id: 'applied-ai-ml',
      title: 'Applied AI & Machine Learning',
      businessProblem:
        'Not every prediction, classification, anomaly detection, or forecasting challenge belongs on a generative language model; using the wrong tool inflates cost and weakens accuracy.',
      approach:
        'We build fit-for-purpose supervised, statistical, computer vision, and forecasting models where structured operational data, deterministic scoring, or classical ML delivers stronger precision and efficiency.',
      considerations: [
        'Establishing simple baseline models before introducing complex architectures',
        'Feature engineering grounded in operational reality and domain feedback',
        'Calibration, error analysis, and monitoring for shifting input distributions',
      ],
      outcomes: [
        'Focused predictive and classification systems matched to the actual data problem',
        'Lower compute overhead and clearer diagnostic visibility',
      ],
    },
    {
      id: 'data-engineering-for-ai',
      title: 'Data Engineering for AI',
      businessProblem:
        'AI systems fail when upstream data pipelines silently drop records, mix outdated versions, omit metadata, or expose sensitive fields without proper controls.',
      approach:
        'We engineer clean ingestion, transformation, validation, indexing, and lineage pipelines connecting operational databases, object storage, streaming events, and unstructured document stores.',
      considerations: [
        'Schema validation, deduplication, and incremental refresh mechanics',
        'Data minimisation and handling of personally identifiable or confidential fields',
        'Clear separation between raw source zones, curated datasets, and serving indexes',
      ],
      outcomes: [
        'Dependable, auditable data inputs supporting both analytics and AI applications',
        'Reduced manual troubleshooting and stale-context errors',
      ],
    },
    {
      id: 'intelligent-process-automation',
      title: 'Intelligent Process Automation',
      businessProblem:
        'Teams spend substantial time moving information manually between emails, PDFs, spreadsheets, ERPs, CRMs, and logistics or finance platforms—creating delays and transcription errors.',
      approach:
        'We combine document extraction, rule-based validation, AI-assisted classification, and event-driven API orchestration to automate repeatable portions of operational workflows while routing exceptions to people.',
      considerations: [
        'Idempotent integration design so retries never duplicate business transactions',
        'Confidence-based exception queues for ambiguous or incomplete submissions',
        'Practical operator visibility to review, correct, and approve edge cases',
      ],
      outcomes: [
        'Fewer manual re-keying steps and cleaner cross-system consistency',
        'Traceable operational handoffs with human control over exceptions',
      ],
    },
    {
      id: 'enterprise-ai-integration',
      title: 'Enterprise AI & Systems Integration',
      businessProblem:
        'Standalone AI tools rarely stick because they sit outside existing authentication, business logic, ERP/CRM systems, and day-to-day operational interfaces.',
      approach:
        'We integrate AI services securely into existing enterprise ecosystems—covering identity providers, role-based access, REST/webhook APIs, queues, legacy database adapters, and internal application interfaces.',
      considerations: [
        'Respecting existing identity, SSO, and authorisation boundaries',
        'Designing asynchronous patterns for slower model operations',
        'Clean API contracts enabling independent updates to downstream systems',
      ],
      outcomes: [
        'AI capabilities embedded directly inside authorised business environments',
        'Lower friction for operational teams and cleaner IT maintenance',
      ],
    },
    {
      id: 'evaluation-deployment-operations',
      title: 'AI Evaluation, Deployment & Operations',
      businessProblem:
        'Without automated evaluation and monitoring, teams cannot tell whether a prompt edit, chunking change, or model upgrade improved system quality or introduced silent regressions.',
      approach:
        'We establish domain-specific evaluation suites, regression testing in CI/CD, staged deployment pipelines, observability for quality, latency, and token usage, and practical incident response playbooks.',
      considerations: [
        'Golden test datasets curated around real edge cases and failure modes',
        'Measuring groundedness, retrieval recall, structured output validity, and latency',
        'Clear fallback and rollback procedures when model providers degrade or change',
      ],
      outcomes: [
        'Evidence-based iteration replacing subjective spot-checking',
        'Safer deployments with visibility into real production behaviour',
      ],
    },
    {
      id: 'mlops-llmops',
      title: 'MLOps & LLMOps',
      businessProblem:
        'Operating AI systems reliably over months requires reproducible environments, versioned prompts and models, drift detection, access hygiene, and disciplined cost governance.',
      approach:
        'We implement pragmatic MLOps and LLMOps foundations sized appropriately to the organisation—combining infrastructure as code, experiment and prompt versioning, trace logging, alerting, and cost tracking.',
      considerations: [
        'Avoiding over-engineered platforms when lightweight managed workflows suffice',
        'Protecting sensitive prompt/response payloads inside operational logs',
        'Documentation and runbooks enabling internal teams to operate and maintain systems',
      ],
      outcomes: [
        'Repeatable, auditable lifecycle management across models and prompts',
        'Clean handover path so your engineering team retains long-term control',
      ],
    },
  ],
  possibleDeliverables: [
    {
      title: 'Production Application & API Services',
      detail: 'Containerised services, integration layers, and typed interfaces built to engineering standards.',
    },
    {
      title: 'RAG & Knowledge Pipelines',
      detail: 'Document ingestion, hybrid retrieval, permission filtering, and citation-backed response services.',
    },
    {
      title: 'Bounded Workflow Orchestration',
      detail: 'State-managed agentic and deterministic workflows with human approval and audit trails.',
    },
    {
      title: 'Data Ingestion & Indexing Jobs',
      detail: 'Reliable pipelines with schema validation, incremental updates, and error handling.',
    },
    {
      title: 'Automated Evaluation Suites',
      detail: 'Domain test sets, regression checks, and benchmark reports covering quality, latency, and cost.',
    },
    {
      title: 'Observability & Operational Runbooks',
      detail: 'Monitoring dashboards, structured trace logging, fallback procedures, and handover documentation.',
    },
  ],
  transitionNote: {
    title: 'Not Ready to Build Yet?',
    description:
      'If your organisation is still evaluating which AI use cases merit investment, assessing data readiness, or validating architecture and governance options, start with AI Consultancy to frame the right decision before committing to engineering delivery.',
    linkLabel: 'Explore AI Consultancy',
    linkHref: '/ai-consultancy',
  },
};

export const PRACTICES = [AI_CONSULTANCY, AI_ENGINEERING];

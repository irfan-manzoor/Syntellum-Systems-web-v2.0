import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../router.tsx';
import { HeroIntelligenceVisual } from '../components/home/HeroIntelligenceVisual.tsx';
import { CapabilityArchitectureMap } from '../components/home/CapabilityArchitectureMap.tsx';
import { IndustriesShowcase } from '../components/home/IndustriesShowcase.tsx';
import { InteractiveLifecycleDiagram } from '../components/home/InteractiveLifecycleDiagram.tsx';

const BUSINESS_CHALLENGES = [
  {
    number: '01',
    title: 'Identifying worthwhile AI opportunities',
    body: 'Separating genuinely valuable workflows from speculative enthusiasm before committing budget, leadership focus, or engineering capacity.',
  },
  {
    number: '02',
    title: 'Moving beyond isolated proofs of concept',
    body: 'Promising demos frequently stall when exposed to messy documents, strict permissions, latency constraints, and real operational edge cases.',
  },
  {
    number: '03',
    title: 'Integrating AI with existing systems and data',
    body: 'Standalone tools rarely stick. Lasting value requires clean connections into ERP, CRM, internal databases, identity providers, and live processes.',
  },
  {
    number: '04',
    title: 'Establishing reliable, secure, maintainable solutions',
    body: 'Production readiness depends on access controls, evaluation benchmarks, fallback logic, observability, and clear human oversight.',
  },
  {
    number: '05',
    title: 'Converting technical investment into operational value',
    body: 'Aligning architecture choices, adoption workflows, and measurable operating outcomes so systems remain useful long after launch.',
  },
];

const CONSULTANCY_CAPABILITIES = [
  'AI Strategy and Advisory',
  'AI Readiness and Opportunity Assessment',
  'AI Use-Case Identification and Prioritisation',
  'AI Solution Architecture',
  'Enterprise AI Governance',
  'AI Transformation and Adoption',
];

const ENGINEERING_CAPABILITIES = [
  'Generative AI and LLM Engineering',
  'Retrieval-Augmented Generation and Enterprise Knowledge Systems',
  'Agentic AI and Orchestrated Workflows',
  'Applied AI and Machine Learning',
  'Data Engineering for AI',
  'Intelligent Process Automation',
  'Enterprise AI Integration',
  'AI Evaluation, Deployment and Operations',
];

const FEATURED_APPLICATIONS = [
  {
    category: 'Knowledge Systems',
    title: 'Enterprise knowledge discovery',
    description:
      'Permission-aware retrieval across policies, technical manuals, contracts, and internal documentation—returning verifiable answers linked directly to approved source passages.',
    pattern: 'Hybrid RAG · Document ACL · Source citations',
    image: '/assets/aistudio/7_d07109a8.jpg',
    imageAlt: 'Scattered data points converging into structured blue retrieval pathways',
    imageClassName: 'object-cover object-center opacity-80',
  },
  {
    category: 'Document Intelligence',
    title: 'Intelligent document processing',
    description:
      'Structured extraction and cross-checking of complex RFQs, commercial invoices, shipping manifests, and disclosures, routing uncertain items directly to human review.',
    pattern: 'Layout parsing · Schema checks · Exception queue',
    image: '/assets/aistudio/9_73e26399.jpg',
    imageAlt: 'Documents, folders, and structured schemas flowing into a connected knowledge graph',
    imageClassName: 'object-cover object-center opacity-75 saturate-[0.68]',
  },
];

const SECONDARY_APPLICATIONS = [
  {
    title: 'AI-assisted decision support',
    description:
      'Synthesising structured metrics and qualitative context so analysts, estimators, and managers evaluate options faster while retaining accountable judgement.',
  },
  {
    title: 'Workflow orchestration',
    description:
      'Coordinating multi-step operational tasks across email, portals, and enterprise APIs inside explicit state rules, audit logs, and approval checkpoints.',
  },
  {
    title: 'Predictive analytics',
    description:
      'Applying fit-for-purpose statistical and machine learning models to structured operational data for forecasting, anomaly detection, and prioritisation.',
  },
  {
    title: 'Intelligent customer and operational processes',
    description:
      'Streamlining repetitive triage, case preparation, classification, and internal coordination while preserving clear escalation paths to specialist teams.',
  },
];

const WORKING_PRINCIPLES = [
  {
    number: '01',
    title: 'Business-led technology decisions',
    body: 'Every recommendation starts from the operational problem, constraints, and commercial trade-offs—not from a desire to deploy a specific model or trend.',
  },
  {
    number: '02',
    title: 'Engineering discipline',
    body: 'We treat AI components like production software: typed contracts, automated evaluation, version control, fallback paths, and transparent failure modes.',
  },
  {
    number: '03',
    title: 'Practical implementation',
    body: 'Where deterministic software, simpler rules, or cleaner data solve the problem better than a generative model, we say so plainly and build what fits.',
  },
  {
    number: '04',
    title: 'Integration with existing systems',
    body: 'Solutions are architected to operate within your current identity, data, ERP, CRM, and cloud boundaries rather than creating isolated sidecar tools.',
  },
  {
    number: '05',
    title: 'Reliability, security and maintainability',
    body: 'Least-privilege access, data minimisation, clear documentation, and realistic handover practices are treated as baseline design requirements.',
  },
  {
    number: '06',
    title: 'Focus on measurable business value',
    body: 'Success is defined through explicit evaluation criteria and verified operational utility—never inflated promises or fabricated benchmarks.',
  },
];

export function HomePage() {
  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      {/* Section 1 — Hero: Intelligence in Motion */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 border-b border-[#9BAEC1]/12 hero-arch-backdrop overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/aistudio/3_0c81c193.jpg"
            alt=""
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-right opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080E18] via-[#080E18]/86 to-[#080E18]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080E18] via-transparent to-[#080E18]/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">
                Specialised AI Consultancy &amp; Engineering
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-[-0.03em] leading-[1.05] text-[#F1F4F7]">
                Turn AI ambition into systems that work.
              </h1>

              <p className="text-base sm:text-lg text-[#9BAEC1] leading-relaxed max-w-xl">
                Syntellum Systems helps organisations identify high-value AI opportunities, architect the right solutions and engineer intelligent systems that deliver practical business value.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#080E18] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Discuss an AI Challenge</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="#two-practices"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium text-[#F1F4F7] border border-[#9BAEC1]/24 rounded-sm hover:border-[#4DD5E5]/55 hover:text-[#4DD5E5] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <p className="pt-2 text-xs text-[#7C92A8]">
                Serving enterprise organisations and mid-market businesses · United States &amp; Europe
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroIntelligenceVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — The Business Challenge (Asymmetric Editorial Narrative) */}
      <section className="relative overflow-hidden py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/aistudio/5_f4140c3b.jpg"
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-bottom opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1422] via-[#0B1422]/82 to-[#0B1422]/68" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <p className="text-xs font-mono text-[#4DD5E5]">The business challenge</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12] text-[#F1F4F7]">
                Experimentation is easy. Production reliability is the hard part.
              </h2>
              <p className="text-base text-[#9BAEC1] leading-relaxed">
                Most organisations do not struggle to access AI models. They struggle to bridge the gap between compelling prototypes and dependable systems that integrate cleanly, stay secure, and earn trust in daily operations.
              </p>

              {/* Restrained Contrast Bar */}
              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="bg-[#080E18] border border-[#9BAEC1]/15 rounded-sm p-4 space-y-1.5">
                  <p className="text-[11px] font-mono text-[#7C92A8]">Common stall point</p>
                  <p className="text-sm font-medium text-[#CBD7E3]">Isolated PoCs</p>
                  <p className="text-xs text-[#7C92A8] leading-snug">
                    Disconnected demos without evaluation, security, or ownership.
                  </p>
                </div>
                <div className="bg-[#101B2A] border border-[#4DD5E5]/32 rounded-sm p-4 space-y-1.5">
                  <p className="text-[11px] font-mono text-[#4DD5E5]">Target state</p>
                  <p className="text-sm font-medium text-[#F1F4F7]">Production Systems</p>
                  <p className="text-xs text-[#9BAEC1] leading-snug">
                    Integrated, evaluated, governed, and built for real work.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#9BAEC1]/14 border-y border-[#9BAEC1]/14">
              {BUSINESS_CHALLENGES.map((item) => (
                <div
                  key={item.number}
                  className="py-7 grid grid-cols-12 gap-4 items-baseline group"
                >
                  <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#4DD5E5] tabular-nums">
                    {item.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-[#F1F4F7] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#9BAEC1] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Two Integrated Practices */}
      <section
        id="two-practices"
        className="py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#080E18] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5]">Two integrated practices</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
                Consultancy decides what to build. Engineering makes it work.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#9BAEC1] leading-relaxed">
              Engage AI Consultancy and AI Engineering independently or as one connected path—keeping strategic decisions grounded in real architecture and operational feasibility.
            </p>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Practice 01 — AI Consultancy */}
            <div className="lg:col-span-6 bg-[#101B2A] border border-[#568DFF]/30 rounded-lg overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/6] w-full overflow-hidden bg-[#0B1422]">
                  <img
                    src="/assets/aistudio/10_dab313ab.jpg"
                    alt="Faceted glass architectural structure viewed from below against a dark sky"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B2A] via-[#101B2A]/45 to-transparent" />
                </div>

                <div className="p-8 sm:p-10 pb-0 space-y-6">
                  <div className="space-y-2.5">
                    <p className="text-xs font-mono text-[#568DFF]">Practice 01</p>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
                      AI Consultancy
                    </h3>
                    <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed">
                      Helping organisations make informed AI decisions, identify opportunities and establish the architecture and direction required to deliver them.
                    </p>
                  </div>

                  <ul className="divide-y divide-[#9BAEC1]/12 border-t border-[#9BAEC1]/12">
                    {CONSULTANCY_CAPABILITIES.map((cap) => (
                      <li
                        key={cap}
                        className="py-2.5 text-sm text-[#CBD7E3] flex items-center justify-between gap-3"
                      >
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-8 sm:p-10 pt-8">
                <Link
                  href="/ai-consultancy"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#568DFF] hover:text-[#7DA8FF] transition-colors"
                >
                  <span>Explore AI Consultancy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Subtle Desktop Center Connector Badge */}
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#080E18] border border-[#4DD5E5]/55 text-[#4DD5E5] shadow-lg shadow-black/60"
            >
              <ArrowRight className="w-4 h-4" />
            </div>

            {/* Practice 02 — AI Engineering */}
            <div className="lg:col-span-6 bg-[#101B2A] border border-[#4DD5E5]/32 rounded-lg overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/6] w-full overflow-hidden bg-[#0B1422]">
                  <img
                    src="/assets/aistudio/12_e9965be2.jpg"
                    alt="Modular stacked glass and steel architectural blocks reflected on a dark horizon plane"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B2A] via-[#101B2A]/45 to-transparent" />
                </div>

                <div className="p-8 sm:p-10 pb-0 space-y-6">
                  <div className="space-y-2.5">
                    <p className="text-xs font-mono text-[#4DD5E5]">Practice 02</p>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
                      AI Engineering
                    </h3>
                    <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed">
                      Designing, developing, integrating and operationalising intelligent systems built for real workflows, security boundaries, and long-term maintenance.
                    </p>
                  </div>

                  <ul className="divide-y divide-[#9BAEC1]/12 border-t border-[#9BAEC1]/12">
                    {ENGINEERING_CAPABILITIES.map((cap) => (
                      <li
                        key={cap}
                        className="py-2.5 text-sm text-[#CBD7E3] flex items-center justify-between gap-3"
                      >
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-8 sm:p-10 pt-8">
                <Link
                  href="/ai-engineering"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
                >
                  <span>Explore AI Engineering</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Technical Capabilities (Interactive Connected System) */}
      <section className="py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5]">Technical capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
                How the underlying components connect to solve business problems.
              </h2>
              <p className="text-base text-[#9BAEC1] leading-relaxed max-w-2xl">
                Select a domain below to see how data, retrieval, models, orchestration, and governance operate together as a coherent system.
              </p>
            </div>

            <figure className="lg:col-span-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-[#9BAEC1]/18 bg-[#080E18]">
                <img
                  src="/assets/aistudio/4_96cd040d.jpg"
                  alt="Schematic showing multi-source inputs converging through layered processing planes into a governed output node"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080E18]/70 via-transparent to-transparent" />
              </div>
              <figcaption className="mt-2 text-[11px] font-mono text-[#7C92A8]">
                Conceptual architecture: multi-input convergence across layered system controls
              </figcaption>
            </figure>
          </div>

          <CapabilityArchitectureMap />
        </div>
      </section>

      {/* Section 5 — Applications and Business Outcomes (Varied Editorial Layout) */}
      <section className="py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#080E18]">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5]">Illustrative applications</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
                Where intelligent systems create practical operational leverage.
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#7C92A8] leading-relaxed">
              These are representative application patterns illustrating what Syntellum can design and build. They are not client case studies or completed delivery claims.
            </p>
          </div>

          {/* Two Primary Featured Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {FEATURED_APPLICATIONS.map((app) => (
              <div
                key={app.title}
                className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#080E18]">
                    <img
                      src={app.image}
                      alt={app.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${app.imageClassName}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101B2A] via-[#101B2A]/40 to-transparent" />
                  </div>

                  <div className="p-8 sm:p-10 pb-0 space-y-3">
                    <p className="text-xs font-mono text-[#4DD5E5]">{app.category}</p>
                    <h3 className="text-2xl font-semibold text-[#F1F4F7] tracking-tight">
                      {app.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed">
                      {app.description}
                    </p>
                  </div>
                </div>
                <div className="p-8 sm:p-10 pt-6">
                  <p className="pt-4 border-t border-[#9BAEC1]/12 text-xs font-mono text-[#7C92A8]">
                    {app.pattern}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Four Secondary Applications (Typographic Hairline Rows) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-2">
            {SECONDARY_APPLICATIONS.map((app) => (
              <div key={app.title} className="pt-5 border-t border-[#9BAEC1]/16 space-y-2">
                <h3 className="text-lg font-semibold text-[#F1F4F7]">{app.title}</h3>
                <p className="text-sm text-[#9BAEC1] leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — Industries (Interactive Dossier) */}
      <section className="py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5]">Industries</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
                Focused on complex, document- and workflow-intensive sectors.
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#7C92A8] leading-relaxed">
              Target application domains aligned with our capabilities—not presented as verified client sector references.
            </p>
          </div>

          <IndustriesShowcase />
        </div>
      </section>

      {/* Section 7 — Our Approach (Interactive 6-Stage Delivery Lifecycle) */}
      <section className="relative overflow-hidden py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#080E18]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/aistudio/11_159ea59b.jpg"
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080E18] via-[#080E18]/86 to-[#080E18]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Our approach</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
              Six disciplined stages from discovery to ongoing optimisation.
            </h2>
            <p className="text-base text-[#9BAEC1] leading-relaxed">
              Select any stage to inspect its purpose, primary focus, and decision gate. Engagements enter at the stage appropriate to your current readiness.
            </p>
          </div>

          <InteractiveLifecycleDiagram />
        </div>
      </section>

      {/* Section 8 — Why Syntellum (Working Principles) */}
      <section className="relative overflow-hidden py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/aistudio/8_9f6a1374.jpg"
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1422]/90 via-[#0B1422]/84 to-[#0B1422]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5]">Why Syntellum</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
                Working principles designed for long-term credibility.
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
              >
                <span>About Syntellum Systems</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {WORKING_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="pt-5 border-t border-[#9BAEC1]/18 space-y-2.5"
              >
                <span className="text-xs font-mono text-[#7C92A8] tabular-nums">
                  {principle.number}
                </span>
                <h3 className="text-lg font-semibold text-[#F1F4F7] tracking-tight">
                  {principle.title}
                </h3>
                <p className="text-sm text-[#9BAEC1] leading-relaxed">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Distinctive Closing CTA */}
      <section className="relative overflow-hidden bg-[#080E18] py-24 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/aistudio/6_5b22c27c.jpg"
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080E18] via-[#080E18]/72 to-[#080E18]/88" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,14,24,0.45),rgba(8,14,24,0.88)_75%)]" />
        </div>
        {/* Controlled luminous horizon accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#4DD5E5]/70 to-transparent horizon-accent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -bottom-32 -translate-x-1/2 w-[720px] h-[260px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(77,213,229,0.12),rgba(86,141,255,0.05)_45%,transparent_72%)] blur-2xl"
        />

        <div className="relative max-w-4xl mx-auto px-6 text-center space-y-7">
          <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">
            Start a substantive conversation
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#F1F4F7]">
            Let&apos;s turn your AI opportunity into something real.
          </h2>
          <p className="text-base sm:text-lg text-[#9BAEC1] max-w-2xl mx-auto leading-relaxed">
            Have an AI challenge, an idea worth exploring or an existing system that needs to become more intelligent? Let&apos;s discuss what can be built.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#080E18] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] transition-colors duration-150 whitespace-nowrap"
            >
              <span>Discuss an AI Challenge</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ai-consultancy"
              className="inline-flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium text-[#CBD7E3] hover:text-[#F1F4F7] transition-colors whitespace-nowrap"
            >
              <span>Explore AI Consultancy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../router.tsx';
import { HeroIntelligenceVisual } from '../components/home/HeroIntelligenceVisual.tsx';
import { HeroSpatialCanvas } from '../components/home/HeroSpatialCanvas.tsx';
import { CapabilityArchitectureMap } from '../components/home/CapabilityArchitectureMap.tsx';
import { IndustriesShowcase } from '../components/home/IndustriesShowcase.tsx';
import { InteractiveLifecycleDiagram } from '../components/home/InteractiveLifecycleDiagram.tsx';
import {
  PocToProductionVisual,
  ConsultancyFrameworkPreview,
  EngineeringPipelinePreview,
} from '../components/home/PracticeMiniVisuals.tsx';
import { RevealOnScroll } from '../components/home/RevealOnScroll.tsx';
import {
  BlueprintCornerFrame,
  StratumBridge,
  StratumLocator,
} from '../components/architecture/IntelligenceArchitectureMotif.tsx';
import { IntelligenceArchitectureExplorer } from '../components/architecture/IntelligenceArchitectureExplorer.tsx';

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

const SECONDARY_APPLICATIONS = [
  {
    index: '03',
    title: 'AI-assisted decision support',
    description:
      'Synthesising structured metrics and qualitative context so analysts, estimators, and managers evaluate options faster while retaining accountable judgement.',
  },
  {
    index: '04',
    title: 'Workflow orchestration',
    description:
      'Coordinating multi-step operational tasks across email, portals, and enterprise APIs inside explicit state rules, audit logs, and approval checkpoints.',
  },
  {
    index: '05',
    title: 'Predictive analytics',
    description:
      'Applying fit-for-purpose statistical and machine learning models to structured operational data for forecasting, anomaly detection, and prioritisation.',
  },
  {
    index: '06',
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
    <div className="bg-[#060B14] text-[#F1F4F7]">
      {/* Section 1 — Cinematic 3D Hero Environment */}
      <section className="relative min-h-[88svh] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 border-b border-[#9BAEC1]/15 hero-arch-backdrop overflow-hidden">
        {/* Atmospheric Glass Data Hall Backdrop (preserved depth & clarity on right) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/images/hero-data-hall.webp"
            alt=""
            width={1600}
            height={900}
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-right opacity-70 scale-[1.01]"
          />
          {/* Controlled asymmetric scrim: razor-sharp legibility on left, open cinematic depth on right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#060B14] via-[#060B14]/78 to-[#060B14]/28" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060B14] via-transparent to-[#060B14]/52" />
          {/* Subtle volumetric blue-cyan light shaft behind 3D architecture */}
          <div className="absolute right-[8%] top-[10%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(77,213,229,0.16),rgba(86,141,255,0.08)_45%,transparent_72%)] blur-3xl volumetric-beam" />
        </div>

        {/* Precision Architectural Canvas Light Rails */}
        <HeroSpatialCanvas />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono text-[#4DD5E5] tracking-wider">
                <span className="w-6 h-px bg-[#4DD5E5]" />
                <span>Specialised AI Consultancy &amp; Engineering</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.036em] leading-[1.02] text-[#F1F4F7]">
                Turn AI ambition into systems that work.
              </h1>

              <p className="text-base sm:text-lg text-[#C0CFDE] leading-relaxed max-w-xl">
                Syntellum Systems helps organisations identify high-value AI opportunities, architect the right solutions and engineer intelligent systems that deliver practical business value.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#060B14] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] cta-luminous whitespace-nowrap"
                >
                  <span>Discuss an AI Challenge</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="#two-practices"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium text-[#F1F4F7] bg-[#0B1525]/65 backdrop-blur-sm border border-[#9BAEC1]/30 rounded-sm hover:border-[#4DD5E5]/65 hover:text-[#4DD5E5] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <p className="pt-3 text-xs font-mono text-[#8AA0B8]">
                Enterprise &amp; mid-market · United States &amp; Europe
              </p>
            </div>

            <div className="lg:col-span-7">
              <HeroIntelligenceVisual />
            </div>
          </div>
        </div>

        {/* Bottom luminous horizon edge transitioning into Section 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#4DD5E5]/55 to-transparent"
        />
      </section>

      {/* Section 2 — The Business Challenge (Atmospheric Split Contrast Stage) */}
      <StratumBridge chapter="01" title="The Business Challenge" accent="cyan" />
      <section className="relative overflow-x-clip py-24 lg:py-32 bg-[#0A1322]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/images/challenge-architecture.webp"
            alt=""
            width={1600}
            height={1070}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-bottom opacity-42"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1322] via-[#0A1322]/78 to-[#0A1322]/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1322]/90 via-[#0A1322]/65 to-[#0A1322]/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <RevealOnScroll className="space-y-6">
                <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">The business challenge</p>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.09] text-[#F1F4F7]">
                  Experimentation is easy. Production reliability is the hard part.
                </h2>
                <p className="text-base text-[#B6C7D8] leading-relaxed">
                  Most organisations do not struggle to access AI models. They struggle to bridge the gap between compelling prototypes and dependable systems that integrate cleanly, stay secure, and earn trust in daily operations.
                </p>

                <div className="pt-2">
                  <PocToProductionVisual />
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#9BAEC1]/16 border-y border-[#9BAEC1]/16 bg-[#070E1A]/45 backdrop-blur-sm rounded-md px-5 sm:px-8">
              {BUSINESS_CHALLENGES.map((item, idx) => (
                <RevealOnScroll key={item.number} delayMs={idx * 65}>
                  <div className="py-7 grid grid-cols-12 gap-4 items-baseline group transition-colors hover:bg-[#102036]/35 -mx-5 sm:-mx-8 px-5 sm:px-8">
                    <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#4DD5E5] tabular-nums">
                      {item.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11 space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-[#F1F4F7] tracking-tight group-hover:text-[#7DE2EE] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#A9BCCD] leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Experience — The Intelligence Architecture (Progressive-Interactive 5 States) */}
      <StratumBridge chapter="02" title="The Intelligence Architecture" accent="cyan" />
      <IntelligenceArchitectureExplorer variant="full" />

      {/* Section 3 — Two Integrated Practices (Full-Width Architectural Dual Monoliths) */}
      <StratumBridge chapter="03" title="Two Integrated Practices" accent="blue" />
      <section
        id="two-practices"
        className="relative py-24 lg:py-32 bg-[#060B14] scroll-mt-16 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Two integrated practices</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
                Consultancy decides what to build. Engineering makes it work.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#A9BCCD] leading-relaxed">
              Engage AI Consultancy and AI Engineering independently or as one connected path—keeping strategic decisions grounded in real architecture and operational feasibility.
            </p>
          </RevealOnScroll>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Practice 01 — AI Consultancy Monolith (Orthographic Blueprint Dialect) */}
            <RevealOnScroll className="lg:col-span-6">
              <div className="group relative h-full rounded-sm overflow-hidden border border-[#568DFF]/42 bg-[#0C1628] flex flex-col justify-between shadow-[0_30px_80px_-28px_rgba(0,0,0,0.85)]">
                <BlueprintCornerFrame color="#568DFF" className="z-20" />
                {/* Full-height subtle background architecture + crisp drafting grid */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src="/assets/images/practice-consultancy.webp"
                    alt=""
                    width={1600}
                    height={1062}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top opacity-46 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 arch-grid-bg opacity-55" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0C1628]/46 via-[#0C1628]/88 to-[#091222]" />
                </div>

                {/* Top orthographic accent datum */}
                <div
                  aria-hidden="true"
                  className="relative z-10 h-[2px] w-full bg-gradient-to-r from-[#568DFF]/20 via-[#568DFF] to-[#568DFF]/20"
                />

                <div className="relative z-10 p-8 sm:p-10 space-y-6 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="text-xs font-mono text-[#568DFF] tracking-wider">Practice 01 · Advisory Dialect</p>
                      </div>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-[#F1F4F7] tracking-tight">
                        AI Consultancy
                      </h3>
                      <StratumLocator active={['03', '05']} dialect="blue" label="Strata" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-5xl sm:text-6xl font-display font-bold leading-none text-[#568DFF]/22 select-none"
                    >
                      01
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#C4D3E2] leading-relaxed">
                    Helping organisations make informed AI decisions, identify opportunities and establish the architecture and direction required to deliver them.
                  </p>

                  <ConsultancyFrameworkPreview />

                  <ul className="divide-y divide-[#9BAEC1]/14 border-t border-[#9BAEC1]/14 pt-1">
                    {CONSULTANCY_CAPABILITIES.map((cap) => (
                      <li
                        key={cap}
                        className="py-2.5 text-sm text-[#D6E1EC] flex items-center justify-between gap-3"
                      >
                        <span>{cap}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#568DFF]/65 shrink-0" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 px-8 sm:px-10 py-6 border-t border-[#568DFF]/20 bg-[#08101E]/75 backdrop-blur-sm">
                  <Link
                    href="/ai-consultancy"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#7DA8FF] hover:text-[#F1F4F7] transition-colors"
                  >
                    <span>Explore AI Consultancy</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </RevealOnScroll>

            {/* Center Luminous Bridge Core connecting Practice 01 → Practice 02 */}
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#060B14] border border-[#4DD5E5]/75 text-[#4DD5E5] shadow-[0_0_32px_rgba(77,213,229,0.5)]"
            >
              <ArrowRight className="w-5 h-5" />
            </div>

            {/* Practice 02 — AI Engineering Monolith */}
            <RevealOnScroll className="lg:col-span-6" delayMs={110}>
              <div className="group relative h-full rounded-xl overflow-hidden border border-[#4DD5E5]/38 bg-[#0A1826] flex flex-col justify-between shadow-[0_30px_80px_-28px_rgba(0,0,0,0.85)]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src="/assets/images/practice-engineering.webp"
                    alt=""
                    width={1600}
                    height={914}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center opacity-50 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0A1826]/38 via-[#0A1826]/86 to-[#07121E]" />
                </div>

                <div
                  aria-hidden="true"
                  className="relative z-10 h-[2px] w-full bg-gradient-to-r from-transparent via-[#4DD5E5] to-transparent"
                />

                <div className="relative z-10 p-8 sm:p-10 space-y-6 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Practice 02 · Execution Dialect</p>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-[#F1F4F7] tracking-tight">
                        AI Engineering
                      </h3>
                      <StratumLocator active={['01', '02', '03', '04']} dialect="cyan" label="Strata" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-5xl sm:text-6xl font-display font-bold leading-none text-[#4DD5E5]/22 select-none"
                    >
                      02
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#C4D3E2] leading-relaxed">
                    Designing, developing, integrating and operationalising intelligent systems built for real workflows, security boundaries, and long-term maintenance.
                  </p>

                  <EngineeringPipelinePreview />

                  <ul className="divide-y divide-[#9BAEC1]/14 border-t border-[#9BAEC1]/14 pt-1">
                    {ENGINEERING_CAPABILITIES.map((cap) => (
                      <li
                        key={cap}
                        className="py-2.5 text-sm text-[#D6E1EC] flex items-center justify-between gap-3"
                      >
                        <span>{cap}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4DD5E5]/70 shrink-0" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 px-8 sm:px-10 py-6 border-t border-[#4DD5E5]/22 bg-[#07101C]/75 backdrop-blur-sm">
                  <Link
                    href="/ai-engineering"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
                  >
                    <span>Explore AI Engineering</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Section 4 — Interactive Technical Capabilities Blueprint Suite */}
      <StratumBridge chapter="04" title="System Blueprints" accent="cyan" />
      <section className="relative py-24 lg:py-32 bg-[#091220] overflow-hidden">
        {/* Subtle volumetric background halo behind interactive diagrams */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(77,213,229,0.08),rgba(86,141,255,0.05)_45%,transparent_72%)] blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-14">
          <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Technical capabilities</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.09] text-[#F1F4F7]">
                Systems architecture explained visually—from strategy to production.
              </h2>
              <p className="text-base text-[#A9BCCD] leading-relaxed max-w-2xl">
                Explore interactive schematics across both practices to see how decision frameworks, retrieval pipelines, bounded workflows, data boundaries, and evaluation loops fit together.
              </p>
            </div>

            <figure className="lg:col-span-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#4DD5E5]/28 bg-[#060C16] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
                <img
                  src="/assets/images/capabilities-convergence.webp"
                  alt="Schematic showing multi-source inputs converging through layered processing planes into a governed output node"
                  width={1200}
                  height={630}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060C16]/65 via-transparent to-transparent" />
              </div>
              <figcaption className="mt-2.5 text-[11px] font-mono text-[#7C92A8]">
                Conceptual reference: multi-input convergence across layered system controls
              </figcaption>
            </figure>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <CapabilityArchitectureMap />
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 5 — Illustrative Applications (Alternating Cinematic Split Showcases) */}
      <StratumBridge chapter="05" title="Applied Patterns" accent="blue" />
      <section className="relative py-24 lg:py-32 bg-[#060B14] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Illustrative applications</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.09] text-[#F1F4F7]">
                Where intelligent systems create practical operational leverage.
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#7C92A8] leading-relaxed">
              Representative application patterns illustrating what Syntellum can design and build—not client case studies or completed delivery claims.
            </p>
          </RevealOnScroll>

          {/* Featured Split 01 — Image Left / Copy Right */}
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 group relative aspect-[16/9] rounded-xl overflow-hidden border border-[#4DD5E5]/28 bg-[#0A1424] shadow-[0_26px_70px_-24px_rgba(0,0,0,0.85)]">
                <img
                  src="/assets/images/pattern-knowledge-discovery.webp"
                  alt="Scattered data points converging into structured blue retrieval pathways"
                  width={1600}
                  height={1067}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center opacity-95 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#060B14]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-mono text-[#B8D0E4]">
                  <span>PATTERN 01 · UNSTRUCTURED → GROUNDED</span>
                  <span className="text-[#4DD5E5]">ACL-FILTERED</span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Knowledge Systems</p>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
                  Enterprise knowledge discovery
                </h3>
                <StratumLocator active={['01', '02', '04']} dialect="cyan" label="Activates" />
                <p className="text-sm sm:text-base text-[#A9BCCD] leading-relaxed">
                  Permission-aware retrieval across policies, technical manuals, contracts, and internal documentation—returning verifiable answers linked directly to approved source passages.
                </p>
                <div className="pt-3 border-t border-[#9BAEC1]/16 flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[#CBD7E3]">
                  <span>Hybrid RAG</span>
                  <span className="text-[#4DD5E5]">·</span>
                  <span>Document ACL</span>
                  <span className="text-[#4DD5E5]">·</span>
                  <span>Source citations</span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Featured Split 02 — Reversed Copy Left / Image Right */}
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 lg:order-1 order-2 space-y-5">
                <p className="text-xs font-mono text-[#568DFF] tracking-wider">Document Intelligence</p>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
                  Intelligent document processing
                </h3>
                <StratumLocator active={['01', '02', '03', '04']} dialect="blue" label="Activates" />
                <p className="text-sm sm:text-base text-[#A9BCCD] leading-relaxed">
                  Structured extraction and cross-checking of complex RFQs, commercial invoices, shipping manifests, and disclosures, routing uncertain items directly to human review.
                </p>
                <div className="pt-3 border-t border-[#9BAEC1]/16 flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[#CBD7E3]">
                  <span>Layout parsing</span>
                  <span className="text-[#568DFF]">·</span>
                  <span>Schema checks</span>
                  <span className="text-[#568DFF]">·</span>
                  <span>Exception queue</span>
                </div>
              </div>

              <div className="lg:col-span-7 lg:order-2 order-1 group relative aspect-[16/9] rounded-xl overflow-hidden border border-[#568DFF]/30 bg-[#0A1424] shadow-[0_26px_70px_-24px_rgba(0,0,0,0.85)]">
                <img
                  src="/assets/images/pattern-document-intelligence.webp"
                  alt="Documents, folders, and structured schemas flowing into a connected knowledge graph"
                  width={1424}
                  height={752}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center opacity-90 saturate-[0.78] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-tl from-[#060B14]/75 via-[#060B14]/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-mono text-[#B8D0E4]">
                  <span>PATTERN 02 · DOCUMENTS → STRUCTURED GRAPH</span>
                  <span className="text-[#568DFF]">HUMAN REVIEW</span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Four Secondary Applications — Open Unboxed Architectural Strip */}
          <RevealOnScroll className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 pt-4">
            {SECONDARY_APPLICATIONS.map((app) => (
              <div key={app.title} className="pt-5 border-t border-[#9BAEC1]/22 space-y-2.5 group">
                <span className="text-[11px] font-mono text-[#4DD5E5] tabular-nums">{app.index}</span>
                <h3 className="text-lg font-semibold text-[#F1F4F7] group-hover:text-[#7DE2EE] transition-colors">
                  {app.title}
                </h3>
                <p className="text-sm text-[#A9BCCD] leading-relaxed">{app.description}</p>
              </div>
            ))}
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 6 — Industries (Immersive Glass Atrium Dossier) */}
      <StratumBridge chapter="06" title="Operating Sectors" accent="cyan" />
      <section className="relative overflow-hidden py-24 lg:py-32 bg-[#0A1322]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/images/industries-glass-atrium.webp"
            alt=""
            width={1600}
            height={914}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-32"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1322] via-[#0A1322]/78 to-[#0A1322]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-12">
          <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Industries</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.09] text-[#F1F4F7]">
                Focused on complex, document- and workflow-intensive sectors.
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#8CA2B8] leading-relaxed">
              Target application domains aligned with our capabilities—not presented as verified client sector references.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <IndustriesShowcase />
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 7 — Our Approach (Vanishing-Point Corridor Stage) */}
      <StratumBridge chapter="07" title="Delivery Lifecycle" accent="blue" />
      <section className="relative overflow-hidden py-24 lg:py-32 bg-[#060B14]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/images/approach-corridor.webp"
            alt=""
            width={1289}
            height={860}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-44"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060B14] via-[#060B14]/68 to-[#060B14]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,11,20,0.22),rgba(6,11,20,0.86)_75%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-12">
          <RevealOnScroll className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Our approach</p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.09] text-[#F1F4F7]">
              Six disciplined stages from discovery to ongoing optimisation.
            </h2>
            <p className="text-base text-[#C0CFDE] leading-relaxed">
              Select any stage to inspect its purpose, primary focus, and decision gate. Engagements enter at the stage appropriate to your current readiness.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <InteractiveLifecycleDiagram />
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 8 — Why Syntellum (Illuminated Pavilion Manifesto) */}
      <StratumBridge chapter="08" title="Engineering Standards" accent="cyan" />
      <section className="relative overflow-x-clip py-24 lg:py-32 bg-[#0A1322]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/images/standards-pavilion.webp"
            alt=""
            width={1505}
            height={860}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-36"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1322] via-[#0A1322]/78 to-[#0A1322]/64" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1322] via-transparent to-[#0A1322]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <RevealOnScroll className="space-y-6">
                <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Why Syntellum</p>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.09] text-[#F1F4F7]">
                  Working principles designed for long-term credibility.
                </h2>
                <p className="text-base text-[#B8C9DA] leading-relaxed">
                  Serious AI engineering relies on candor, clear boundaries, and systems built to endure real operational scrutiny—not hype cycles or brittle demonstrations.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
                  >
                    <span>About Syntellum Systems</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {WORKING_PRINCIPLES.map((principle, idx) => (
                <RevealOnScroll key={principle.number} delayMs={idx * 55}>
                  <div className="h-full pt-5 border-t border-[#4DD5E5]/28 bg-[#070E1A]/42 backdrop-blur-sm p-5 rounded-b-md space-y-2.5 group hover:border-[#4DD5E5]/70 transition-colors">
                    <span className="text-xs font-mono text-[#4DD5E5] tabular-nums">
                      {principle.number}
                    </span>
                    <h3 className="text-lg font-semibold text-[#F1F4F7] tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-[#B0C2D4] leading-relaxed">{principle.body}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 — Cinematic Horizon Closing CTA */}
      <StratumBridge chapter="09" title="Next Decision" accent="cyan" />
      <section className="relative overflow-hidden bg-[#060B14] py-28 lg:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/images/closing-horizon.webp"
            alt=""
            width={1600}
            height={727}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-62"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060B14] via-[#060B14]/60 to-[#060B14]/88" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,11,20,0.34),rgba(6,11,20,0.88)_74%)]" />
        </div>

        {/* Controlled luminous horizon sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
        >
          <div className="w-full h-full bg-gradient-to-r from-transparent via-[#4DD5E5]/85 to-transparent horizon-accent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/75 to-transparent horizon-sweep" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -bottom-28 -translate-x-1/2 w-[820px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(77,213,229,0.2),rgba(86,141,255,0.08)_46%,transparent_72%)] blur-3xl volumetric-beam"
        />

        <RevealOnScroll className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
          <p className="text-xs font-mono text-[#4DD5E5] tracking-[0.18em] uppercase">
            Start a substantive conversation
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F1F4F7]">
            Let&apos;s turn your AI opportunity into something real.
          </h2>
          <p className="text-base sm:text-lg text-[#C4D3E2] max-w-2xl mx-auto leading-relaxed">
            Have an AI challenge, an idea worth exploring or an existing system that needs to become more intelligent? Let&apos;s discuss what can be built.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-[#060B14] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] cta-luminous whitespace-nowrap"
            >
              <span>Discuss an AI Challenge</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ai-consultancy"
              className="inline-flex items-center gap-1.5 px-6 py-4 text-sm font-medium text-[#F1F4F7] bg-[#0B1525]/65 backdrop-blur-sm border border-[#9BAEC1]/28 rounded-sm hover:border-[#4DD5E5]/60 hover:text-[#4DD5E5] transition-colors whitespace-nowrap"
            >
              <span>Explore AI Consultancy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}

import React, { useId, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../router.tsx';
import { AI_ENGINEERING } from '../content/practices.ts';
import {
  RagPipelineDiagram,
  AgentOrchestrationDiagram,
  EvaluationOpsDiagram,
} from '../components/diagrams/ArchitectureDiagrams.tsx';
import { Breadcrumbs, CtaBand, PageHeroBackdrop } from '../components/PagePrimitives.tsx';
import { PracticeSignatureMark } from '../components/architecture/IntelligenceArchitectureMotif.tsx';

type DiagramTab = 'rag' | 'agents' | 'eval';

const DIAGRAM_TABS: {
  id: DiagramTab;
  label: string;
  caption: string;
  detail: string;
}[] = [
  {
    id: 'rag',
    label: 'RAG & Knowledge',
    caption: 'Permission-aware retrieval-augmented generation pipeline',
    detail:
      'Every query filters against document-level access permissions before combining lexical and vector retrieval, re-ranking evidence, and generating cited answers with explicit refusal rules when evidence is missing.',
  },
  {
    id: 'agents',
    label: 'Agent Orchestration',
    caption: 'Bounded workflow orchestration with explicit human gates',
    detail:
      'Deterministic workflow steps manage state, tool access, and execution caps. Low-confidence or high-impact actions pause automatically inside a human approval queue with a full audit log.',
  },
  {
    id: 'eval',
    label: 'Evaluation & LLMOps',
    caption: 'Continuous evaluation, deployment, and monitoring loop',
    detail:
      'Curated domain test cases run in CI/CD before prompt or model changes reach production. Live failures feed back into the benchmark suite so reliability improves systematically over time.',
  },
];

export function EngineeringPage() {
  const p = AI_ENGINEERING;
  const uid = useId();
  const [activeTab, setActiveTab] = useState<DiagramTab>('rag');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const currentTab = DIAGRAM_TABS.find((t) => t.id === activeTab) || DIAGRAM_TABS[0];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = DIAGRAM_TABS.length;
    let nextIndex = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = count - 1;
    }
    if (nextIndex !== -1) {
      e.preventDefault();
      setActiveTab(DIAGRAM_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/practice-engineering.webp" objectPosition="object-center" opacityClass="opacity-45" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'AI Engineering', path: '/ai-engineering' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">{p.eyebrow}</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
              {p.headline}
            </h1>
            <p className="text-lg text-[#9BAEC1] leading-relaxed">{p.summary}</p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={p.ctaHref}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#080E18] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] transition-colors"
              >
                <span>{p.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/ai-consultancy"
                className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-[#9BAEC1] hover:text-[#F1F4F7] transition-colors"
              >
                <span>See Practice 01: AI Consultancy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 max-w-4xl">
            <PracticeSignatureMark dialect="engineering" />
          </div>
        </div>
      </section>

      {/* Interactive Engineering Patterns Diagram */}
      <section className="py-16 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-[#4DD5E5]">Reference patterns</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7]">
                How we engineer reliability into probabilistic systems.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Engineering architecture diagrams"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#101B2A] border border-[#9BAEC1]/18 rounded-sm self-start"
            >
              {DIAGRAM_TABS.map((tab, index) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`${uid}-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DD5E5] focus-visible:ring-offset-1 focus-visible:ring-offset-[#101B2A] ${
                      selected
                        ? 'bg-[#182940] border-[#4DD5E5]/60 text-[#F1F4F7] ring-1 ring-[#4DD5E5]/25'
                        : 'border-transparent text-[#9BAEC1] hover:text-[#F1F4F7] hover:border-[#9BAEC1]/20'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`${uid}-panel-${currentTab.id}`}
            aria-labelledby={`${uid}-tab-${currentTab.id}`}
            className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-5 sm:p-8 space-y-5"
          >
            {activeTab === 'rag' && <RagPipelineDiagram />}
            {activeTab === 'agents' && <AgentOrchestrationDiagram />}
            {activeTab === 'eval' && <EvaluationOpsDiagram />}

            <div className="pt-4 border-t border-[#9BAEC1]/12 grid grid-cols-1 lg:grid-cols-12 gap-4">
              <p className="lg:col-span-4 text-xs font-mono text-[#4DD5E5]">{currentTab.caption}</p>
              <p className="lg:col-span-8 text-sm text-[#9BAEC1] leading-relaxed">
                {currentTab.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering Disciplines */}
      <section className="py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#080E18]">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5]">Engineering scope</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
                Systems built for integration, evaluation, and long-term operation.
              </h2>
              <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed max-w-2xl">
                We do not treat every capability as a packaged product or push unnecessary complexity. Each engagement applies the architecture and technologies best suited to the business problem and operating constraints.
              </p>
            </div>

            <figure className="lg:col-span-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-[#9BAEC1]/18 bg-[#0B1422]">
                <img
                  src="/assets/images/engineering-telemetry-flow.webp"
                  alt="Conceptual flow from operational analytics and charts through a structured grid pipeline into a connected model network"
                  width={1541}
                  height={860}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080E18]/65 via-transparent to-transparent" />
              </div>
              <figcaption className="mt-2 text-[11px] font-mono text-[#7C92A8]">
                Conceptual flow: structured telemetry and data pipelines feeding applied models
              </figcaption>
            </figure>
          </div>

          <div className="divide-y divide-[#9BAEC1]/14 border-y border-[#9BAEC1]/14">
            {p.capabilities.map((cap, idx) => (
              <article
                key={cap.id}
                id={cap.id}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-xs font-mono text-[#4DD5E5] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-2xl font-semibold text-[#F1F4F7] tracking-tight">
                    {cap.title}
                  </h3>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Problem addressed</h4>
                      <p className="text-sm text-[#9BAEC1] leading-relaxed">{cap.businessProblem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Engineering approach</h4>
                      <p className="text-sm text-[#F1F4F7]/90 leading-relaxed">{cap.approach}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Architecture considerations</h4>
                      <ul className="space-y-1.5 text-sm text-[#9BAEC1]">
                        {cap.considerations.map((c) => (
                          <li key={c} className="leading-relaxed">
                            — {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Operational outcomes</h4>
                      <ul className="space-y-1.5 text-sm text-[#F1F4F7]/90">
                        {cap.outcomes.map((o) => (
                          <li key={o} className="leading-relaxed">
                            — {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Maintainability Standards */}
      <section className="py-20 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Possible engineering outputs</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#F1F4F7]">
              Delivered with maintainability and governance built in.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {p.possibleDeliverables.map((d) => (
              <div
                key={d.title}
                className="bg-[#101B2A] border border-[#9BAEC1]/15 rounded-md p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-[#F1F4F7]">{d.title}</h3>
                <p className="text-sm text-[#9BAEC1] leading-relaxed">{d.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[#9BAEC1]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#9BAEC1] max-w-2xl leading-relaxed">
              {p.transitionNote.description}
            </p>
            <Link
              href={p.transitionNote.linkHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors shrink-0"
            >
              <span>{p.transitionNote.linkLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to engineer an AI system for production?"
        description="Share your architecture context, data environment, and operational objectives to start a focused technical discussion."
        primaryLabel="Discuss an AI Engineering Project"
        primaryHref="/contact"
        secondaryLabel="Review Privacy & Security"
        secondaryHref="/privacy"
      />
    </div>
  );
}

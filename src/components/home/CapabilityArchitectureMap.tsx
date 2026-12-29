import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router.tsx';

interface CapabilityCluster {
  id: 'knowledge' | 'workflows' | 'data' | 'reliability';
  number: string;
  label: string;
  headline: string;
  accomplish: string;
  href: string;
  linkLabel: string;
  nodes: { code: string; name: string; role: string }[];
  flowCaption: string;
}

const CLUSTERS: CapabilityCluster[] = [
  {
    id: 'knowledge',
    number: '01',
    label: 'Knowledge & Reasoning',
    headline: 'Turn fragmented internal documents into verifiable answers.',
    accomplish:
      'We build retrieval-augmented generation (RAG) and LLM services that respect existing document permissions, ground every output in approved source material, and refuse unsupported speculation.',
    href: '/ai-engineering',
    linkLabel: 'Explore AI Engineering',
    nodes: [
      { code: 'IN', name: 'Document Parsing', role: 'Tables, PDFs & manuals' },
      { code: 'IX', name: 'Permission Index', role: 'Hybrid search + RBAC' },
      { code: 'LM', name: 'Model Gateway', role: 'Routing & grounding' },
      { code: 'CT', name: 'Cited Output', role: 'Traceable references' },
    ],
    flowCaption: 'Connected pipeline enforcing source attribution and access control at query time.',
  },
  {
    id: 'workflows',
    number: '02',
    label: 'Workflows & Automation',
    headline: 'Automate repeatable multi-step operations without losing control.',
    accomplish:
      'By pairing deterministic process orchestration with bounded AI components, teams eliminate manual re-keying and document triage while routing uncertain or high-value actions to human review.',
    href: '/ai-engineering',
    linkLabel: 'Explore AI Engineering',
    nodes: [
      { code: 'TR', name: 'Trigger & Intake', role: 'Email, portal & queues' },
      { code: 'EX', name: 'Structured Extraction', role: 'Schema-checked fields' },
      { code: 'GT', name: 'Confidence Gate', role: 'Policy & human triage' },
      { code: 'SY', name: 'System Sync', role: 'ERP, CRM & audit log' },
    ],
    flowCaption: 'Bounded workflow orchestration combining AI reasoning with deterministic business rules.',
  },
  {
    id: 'data',
    number: '03',
    label: 'Data & Integration',
    headline: 'Build the dependable foundations intelligent systems require.',
    accomplish:
      'AI applications fail without clean, current, well-governed data and reliable integration layers. We design validated pipelines and API contracts connecting operational systems cleanly.',
    href: '/ai-engineering',
    linkLabel: 'Explore AI Engineering',
    nodes: [
      { code: 'SR', name: 'Core Systems', role: 'Databases & SaaS APIs' },
      { code: 'PL', name: 'Data Pipelines', role: 'Validation & lineage' },
      { code: 'PR', name: 'Privacy Boundary', role: 'VPC & minimisation' },
      { code: 'AP', name: 'Typed Interfaces', role: 'Clean service contracts' },
    ],
    flowCaption: 'Reliable data supply and integration architecture keeping AI connected to live reality.',
  },
  {
    id: 'reliability',
    number: '04',
    label: 'Strategy, Governance & Ops',
    headline: 'Make decisions with evidence and operate systems safely over time.',
    accomplish:
      'From initial readiness assessments and architecture blueprints through automated regression evaluation, observability, and human oversight, we ensure solutions remain transparent and maintainable.',
    href: '/ai-consultancy',
    linkLabel: 'Explore AI Consultancy',
    nodes: [
      { code: 'AS', name: 'Readiness & Scope', role: 'Feasibility & value' },
      { code: 'GV', name: 'Governance Design', role: 'Risk & data policy' },
      { code: 'EV', name: 'Evaluation Suite', role: 'Regression benchmarks' },
      { code: 'OP', name: 'Live Operations', role: 'Monitoring & fallback' },
    ],
    flowCaption: 'Continuous discipline connecting executive decisions to ongoing production reliability.',
  },
];

export function CapabilityArchitectureMap() {
  const [activeId, setActiveId] = useState<CapabilityCluster['id']>('knowledge');
  const current = CLUSTERS.find((c) => c.id === activeId) || CLUSTERS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Left Interactive Selector */}
      <div
        role="tablist"
        aria-label="Technical capability areas"
        className="lg:col-span-4 flex flex-col divide-y divide-[#9BAEC1]/14 border-y border-[#9BAEC1]/14"
      >
        {CLUSTERS.map((cluster) => {
          const isActive = cluster.id === activeId;
          return (
            <button
              key={cluster.id}
              type="button"
              role="tab"
              id={`cap-tab-${cluster.id}`}
              aria-selected={isActive}
              aria-controls={`cap-panel-${cluster.id}`}
              onClick={() => setActiveId(cluster.id)}
              className={`group text-left py-5 px-4 transition-colors duration-150 cursor-pointer flex items-baseline justify-between gap-4 ${
                isActive
                  ? 'bg-[#101B2A] text-[#F1F4F7]'
                  : 'bg-transparent text-[#9BAEC1] hover:bg-[#101B2A]/45 hover:text-[#F1F4F7]'
              }`}
            >
              <span className="flex items-baseline gap-3">
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-[#4DD5E5]' : 'text-[#7C92A8]'
                  }`}
                >
                  {cluster.number}
                </span>
                <span className="text-base font-semibold tracking-tight">{cluster.label}</span>
              </span>
              <ArrowRight
                className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                  isActive
                    ? 'text-[#4DD5E5] translate-x-0.5'
                    : 'text-[#7C92A8] opacity-60 group-hover:opacity-100'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Connected Flow & Explanation Panel */}
      <div
        role="tabpanel"
        id={`cap-panel-${current.id}`}
        aria-labelledby={`cap-tab-${current.id}`}
        key={current.id}
        className="lg:col-span-8 bg-[#101B2A] border border-[#9BAEC1]/16 rounded-lg p-6 sm:p-9 flex flex-col justify-between gap-8 panel-reveal"
      >
        <div className="space-y-4">
          <p className="text-xs font-mono text-[#4DD5E5]">
            Capability Domain {current.number} · {current.label}
          </p>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight leading-snug">
            {current.headline}
          </h3>
          <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed max-w-2xl">
            {current.accomplish}
          </p>
        </div>

        {/* Connected Architectural Flow */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative">
            {current.nodes.map((node, i) => (
              <div
                key={node.code}
                className="relative bg-[#080E18] border border-[#9BAEC1]/18 rounded-sm p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#4DD5E5]">{node.code}</span>
                  {i < current.nodes.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:inline-block text-xs text-[#568DFF]"
                    >
                      →
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-[#F1F4F7] leading-tight">{node.name}</p>
                <p className="text-xs text-[#7C92A8] leading-snug">{node.role}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#7C92A8]">{current.flowCaption}</p>
        </div>

        <div className="pt-4 border-t border-[#9BAEC1]/12 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={current.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
          >
            <span>{current.linkLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <span className="text-xs font-mono text-[#7C92A8]">
            Tailored to existing enterprise stacks
          </span>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../router.tsx';
import { AI_CONSULTANCY } from '../content/practices.ts';
import { ConsultancyToEngineeringDiagram } from '../components/diagrams/ArchitectureDiagrams.tsx';
import { Breadcrumbs, CtaBand, PageHeroBackdrop } from '../components/PagePrimitives.tsx';
import { PracticeSignatureMark } from '../components/architecture/IntelligenceArchitectureMotif.tsx';

export function ConsultancyPage() {
  const p = AI_CONSULTANCY;

  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/practice-consultancy.webp" objectPosition="object-center" opacityClass="opacity-40" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'AI Consultancy', path: '/ai-consultancy' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#568DFF] tracking-wider">{p.eyebrow}</p>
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
                href="/ai-engineering"
                className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-[#9BAEC1] hover:text-[#F1F4F7] transition-colors"
              >
                <span>See Practice 02: AI Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 max-w-4xl">
            <PracticeSignatureMark dialect="consultancy" />
          </div>
        </div>
      </section>

      {/* Who Should Engage */}
      <section className="py-16 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">When to engage</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F1F4F7]">
              Who AI Consultancy serves.
            </h2>
          </div>
          <ul className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {p.whoEngages.map((item, idx) => (
              <li key={item} className="pt-4 border-t border-[#9BAEC1]/16 space-y-2">
                <span className="text-xs font-mono text-[#7C92A8] tabular-nums">0{idx + 1}</span>
                <p className="text-sm text-[#9BAEC1] leading-relaxed">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core Consultancy Areas */}
      <section className="py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#080E18]">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Advisory scope</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
              Six strategic and technical consulting disciplines.
            </h2>
          </div>

          <div className="divide-y divide-[#9BAEC1]/14 border-y border-[#9BAEC1]/14">
            {p.capabilities.map((cap, idx) => (
              <article
                key={cap.id}
                id={cap.id}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-xs font-mono text-[#568DFF] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-2xl font-semibold text-[#F1F4F7] tracking-tight">
                    {cap.title}
                  </h3>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Business problem</h4>
                      <p className="text-sm text-[#9BAEC1] leading-relaxed">{cap.businessProblem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Consulting approach</h4>
                      <p className="text-sm text-[#F1F4F7]/90 leading-relaxed">{cap.approach}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Key considerations</h4>
                      <ul className="space-y-1.5 text-sm text-[#9BAEC1]">
                        {cap.considerations.map((c) => (
                          <li key={c} className="leading-relaxed">
                            — {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-[#7C92A8] mb-1.5">Decision outcomes</h4>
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

      {/* Possible Deliverables */}
      <section className="py-20 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Possible engagement deliverables</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#F1F4F7]">
              Tangible outputs designed to support real decisions.
            </h2>
            <p className="text-sm text-[#9BAEC1] leading-relaxed">
              Deliverables are scoped to match the specific engagement objective and organisation—not bundled rigidly as guaranteed inclusions in every mandate.
            </p>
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
        </div>
      </section>

      {/* Connection to Engineering */}
      <section className="py-20 lg:py-24 bg-[#080E18]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-[#4DD5E5]">Connected execution</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7]">
                {p.transitionNote.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed">
                {p.transitionNote.description}
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                href={p.transitionNote.linkHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
              >
                <span>{p.transitionNote.linkLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <ConsultancyToEngineeringDiagram />
        </div>
      </section>

      <CtaBand
        title="Need clarity before committing to an AI build?"
        description="Start with a focused consultancy conversation to frame objectives, assess feasibility, and agree sensible next steps."
        primaryLabel="Discuss an AI Challenge"
        primaryHref="/contact"
        secondaryLabel="View Our Approach"
        secondaryHref="/approach"
      />
    </div>
  );
}

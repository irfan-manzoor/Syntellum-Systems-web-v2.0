import React from 'react';
import { INDUSTRY_DOMAINS } from '../content/industries.ts';
import { Breadcrumbs, CtaBand, PageHeroBackdrop } from '../components/PagePrimitives.tsx';

export function IndustriesPage() {
  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/industries-glass-atrium.webp" objectPosition="object-center" opacityClass="opacity-38" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Industries & Applications', path: '/industries' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">
              Target Industries &amp; Application Domains
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
              Practical AI applications across complex operating environments.
            </h1>
            <p className="text-lg text-[#9BAEC1] leading-relaxed">
              We focus on four priority domains where document complexity, operational coordination, technical rigor, and security expectations create clear demand for engineering-led AI.
            </p>
            <p className="text-xs text-[#7C92A8] pt-1 leading-relaxed max-w-2xl">
              Note: The domains and workflows below represent target application areas and illustrative engineering patterns—not verified client case studies or completed sector deployments.
            </p>
          </div>
        </div>
      </section>

      {/* Jump Links */}
      <div className="border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-x-8 gap-y-2 text-xs font-mono">
          {INDUSTRY_DOMAINS.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="text-[#9BAEC1] hover:text-[#4DD5E5] transition-colors whitespace-nowrap"
            >
              {ind.number}. {ind.shortName}
            </a>
          ))}
        </div>
      </div>

      {/* Industry Sections */}
      <div className="divide-y divide-[#9BAEC1]/12">
        {INDUSTRY_DOMAINS.map((ind, idx) => (
          <section
            key={ind.id}
            id={ind.id}
            className={`py-20 lg:py-24 scroll-mt-20 ${idx % 2 === 0 ? 'bg-[#080E18]' : 'bg-[#0B1422]'}`}
          >
            <div className="max-w-7xl mx-auto px-6 space-y-12">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#4DD5E5] tabular-nums">
                  Domain {ind.number}
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
                  {ind.name}
                </h2>
                <p className="text-base text-[#9BAEC1] leading-relaxed">{ind.headline}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <h3 className="text-xs font-mono text-[#7C92A8]">Common business challenges</h3>
                  <ul className="space-y-3 text-sm text-[#9BAEC1]">
                    {ind.challenges.map((c) => (
                      <li key={c} className="pt-3 border-t border-[#9BAEC1]/14 leading-relaxed">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-mono text-[#7C92A8]">Relevant AI opportunities</h3>
                  <ul className="space-y-3 text-sm text-[#F1F4F7]/90">
                    {ind.opportunities.map((o) => (
                      <li key={o} className="pt-3 border-t border-[#9BAEC1]/14 leading-relaxed">
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs font-mono text-[#4DD5E5]">
                    Illustrative application patterns
                  </h3>
                  <span className="text-xs text-[#7C92A8]">
                    Representative designs, not client engagements
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {ind.patterns.map((pat) => (
                    <div
                      key={pat.title}
                      className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-7 space-y-4"
                    >
                      <h4 className="text-lg font-semibold text-[#F1F4F7]">{pat.title}</h4>
                      <div className="space-y-3 text-sm leading-relaxed">
                        <p className="text-[#9BAEC1]">
                          <span className="text-[#F1F4F7] font-medium">Problem: </span>
                          {pat.problem}
                        </p>
                        <p className="text-[#9BAEC1]">
                          <span className="text-[#F1F4F7] font-medium">Pattern: </span>
                          {pat.pattern}
                        </p>
                        <p className="text-[#9BAEC1]">
                          <span className="text-[#F1F4F7] font-medium">Key controls: </span>
                          {pat.keyControls}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs font-mono text-[#7C92A8] pt-2">
                  Typical architectural focus: {ind.architectureNotes.join(' · ')}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBand
        title="Operating in one of these domains?"
        description="Discuss the specific operational workflow, document type, or data environment you are evaluating."
        primaryLabel="Discuss an AI Challenge"
        primaryHref="/contact"
        secondaryLabel="Explore AI Consultancy"
        secondaryHref="/ai-consultancy"
      />
    </div>
  );
}

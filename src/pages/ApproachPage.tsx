import React from 'react';
import { DELIVERY_LIFECYCLE } from '../content/approach.ts';
import { DeliveryLifecycleDiagram } from '../components/diagrams/ArchitectureDiagrams.tsx';
import { Breadcrumbs, CtaBand, PageHeroBackdrop } from '../components/PagePrimitives.tsx';

export function ApproachPage() {
  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/approach-corridor.webp" objectPosition="object-center" opacityClass="opacity-38" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Our Approach', path: '/approach' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Delivery Lifecycle</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
              Six disciplined stages from problem framing to production operation.
            </h1>
            <p className="text-lg text-[#9BAEC1] leading-relaxed">
              Every organisation enters at a different level of readiness. Our lifecycle provides clear decision gates, shared accountability, and candid feasibility checks—without forcing every engagement into a rigid, identical process.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6">
          <DeliveryLifecycleDiagram />
        </div>
      </section>

      <section className="py-20 lg:py-28 border-b border-[#9BAEC1]/12 bg-[#080E18]">
        <div className="max-w-7xl mx-auto px-6 divide-y divide-[#9BAEC1]/14 border-y border-[#9BAEC1]/14">
          {DELIVERY_LIFECYCLE.map((stage) => (
            <article
              key={stage.slug}
              id={stage.slug}
              className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="text-xs font-mono text-[#4DD5E5] tabular-nums">
                  Stage {stage.number}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
                  {stage.name}
                </h2>
                <p className="text-sm text-[#9BAEC1] leading-relaxed pt-1">
                  {stage.summary}
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-xs font-mono text-[#7C92A8]">Primary activities</h3>
                  <ul className="space-y-2 text-sm text-[#9BAEC1]">
                    {stage.focus.map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono text-[#7C92A8]">Possible outputs</h3>
                    <ul className="space-y-1.5 text-sm text-[#F1F4F7]/90">
                      {stage.possibleOutputs.map((out) => (
                        <li key={out} className="leading-relaxed">
                          — {out}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-sm p-4 space-y-1">
                    <p className="text-xs font-mono text-[#4DD5E5]">Decision gate</p>
                    <p className="text-sm text-[#F1F4F7]/90 leading-relaxed">
                      {stage.decisionGate}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#F1F4F7]">Engagement flexibility</h2>
            <p className="text-sm text-[#9BAEC1] leading-relaxed">
              Some organisations need only stages 01–03 (discovery, readiness, and architecture) to guide an internal build. Others arrive with clear requirements and begin directly at architecture or engineering. Scope is adapted to actual constraints and maturity.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#F1F4F7]">Shared responsibility</h2>
            <p className="text-sm text-[#9BAEC1] leading-relaxed">
              Successful delivery requires operational stakeholders alongside technical practitioners. Client teams bring domain judgement, system access, and data ownership; Syntellum brings architecture, evaluation discipline, and engineering execution.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Unsure which stage fits your current initiative?"
        description="Outline where you are today—from early opportunity framing to an existing prototype that needs production rigor."
        primaryLabel="Discuss an AI Challenge"
        primaryHref="/contact"
      />
    </div>
  );
}

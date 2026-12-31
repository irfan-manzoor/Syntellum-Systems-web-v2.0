import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router.tsx';
import { Breadcrumbs, CtaBand, PageHeroBackdrop } from '../components/PagePrimitives.tsx';

export function AboutPage() {
  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/standards-pavilion.webp" objectPosition="object-center" opacityClass="opacity-45" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'About Syntellum', path: '/about' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">About Syntellum Systems</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
              An engineering-led AI consultancy built around judgement and execution.
            </h1>
            <p className="text-lg text-[#9BAEC1] leading-relaxed">
              Syntellum Systems is a specialised AI consultancy and engineering firm serving enterprise organisations and mid-market businesses across the United States and Europe.
            </p>
          </div>
        </div>
      </section>

      {/* Purpose & Philosophy */}
      <section className="py-20 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono text-[#4DD5E5] mb-3">Why we exist</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
              Strategy and engineering belong in the same conversation.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base text-[#9BAEC1] leading-relaxed max-w-2xl">
            <p>
              Organisations investing in artificial intelligence often encounter a divide: strategic advisors who stop at slide decks without confronting data readiness or integration reality, and implementation vendors who build brittle prototypes without verifying whether the underlying business case holds.
            </p>
            <p>
              Syntellum Systems bridges that gap through two integrated practices—AI Consultancy and AI Engineering. Advisory work is grounded in real architectural and engineering judgement; engineering work stays accountable to operational outcomes, governance boundaries, and maintainability.
            </p>
            <p>
              We are not a generic software outsourcing firm, recruitment agency, chatbot vendor, or AI-hype marketing practice. Our role is to help organisations identify where AI genuinely fits, architect appropriate systems, and engineer reliable solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Two-Practice Structure */}
      <section className="py-20 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#080E18]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Operating model</p>
            <h2 className="text-3xl font-semibold text-[#F1F4F7] tracking-tight">
              Exactly two customer-facing practices.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-8 space-y-4">
              <p className="text-xs font-mono text-[#568DFF]">Practice 01</p>
              <h3 className="text-2xl font-semibold text-[#F1F4F7]">AI Consultancy</h3>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                Helps leadership teams evaluate AI opportunities, assess readiness and feasibility, define solution architecture, and establish proportionate governance before committing major capital.
              </p>
              <Link
                href="/ai-consultancy"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
              >
                <span>Explore AI Consultancy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-8 space-y-4">
              <p className="text-xs font-mono text-[#4DD5E5]">Practice 02</p>
              <h3 className="text-2xl font-semibold text-[#F1F4F7]">AI Engineering</h3>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                Designs, builds, integrates, evaluates, and operationalises LLM services, RAG knowledge systems, bounded agentic workflows, applied ML models, data pipelines, and process automation.
              </p>
              <Link
                href="/ai-engineering"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
              >
                <span>Explore AI Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Standards & Leadership Transparency */}
      <section className="py-20 lg:py-24 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Engineering standards</p>
            <h2 className="text-3xl font-semibold text-[#F1F4F7] tracking-tight">
              How we judge the quality of our work.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="pt-5 border-t border-[#9BAEC1]/18 space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">Direct candor</h3>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                When an AI initiative is uneconomic, premature, or better served by simpler software, we say so directly.
              </p>
            </div>
            <div className="pt-5 border-t border-[#9BAEC1]/18 space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">Measurable reliability</h3>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                Systems are evaluated against representative domain test cases and edge modes rather than cherry-picked demonstrations.
              </p>
            </div>
            <div className="pt-5 border-t border-[#9BAEC1]/18 space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">Clean ownership</h3>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                Deliverables are documented for clarity, maintainability, and client control—avoiding unnecessary lock-in.
              </p>
            </div>
            <div className="pt-5 border-t border-[#9BAEC1]/18 space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">Substantiated claims</h3>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                We communicate transparently about capabilities, maturity, and evidence—never publishing fabricated metrics or credentials.
              </p>
            </div>
          </div>

          <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-6 sm:p-8 max-w-3xl space-y-2">
            <p className="text-xs font-mono text-[#7C92A8]">Leadership &amp; credentials note</p>
            <p className="text-sm text-[#9BAEC1] leading-relaxed">
              Detailed leadership biographies, verified client references, and engagement credentials are shared directly during confidential introductory discussions upon request. Syntellum Systems does not list unverified testimonials, client logos, awards, or third-party certifications on this website.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Speak directly with Syntellum Systems."
        description="Start a confidential conversation about your organisation's AI priorities, technical constraints, or next architecture decision."
        primaryLabel="Discuss an AI Challenge"
        primaryHref="/contact"
        secondaryLabel="Review Privacy & Security"
        secondaryHref="/privacy"
      />
    </div>
  );
}

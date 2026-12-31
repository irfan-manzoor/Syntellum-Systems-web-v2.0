import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router.tsx';
import { EDITORIAL_FOCUS, INSIGHT_TOPICS, PUBLISHED_ARTICLES } from '../content/insights.ts';
import { CASE_STUDY_TEMPLATE } from '../content/industries.ts';
import { Breadcrumbs, CtaBand, PageHeroBackdrop } from '../components/PagePrimitives.tsx';

export function InsightsPage() {
  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/pattern-knowledge-discovery.webp" objectPosition="object-right" opacityClass="opacity-42" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Insights &amp; Perspectives</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
              Practical engineering writing on enterprise AI—when it earns publication.
            </h1>
            <p className="text-lg text-[#9BAEC1] leading-relaxed">
              This editorial index is reserved for substantive technical notes, architectural briefings, and verified project lessons across AI strategy, engineering, data foundations, and responsible AI.
            </p>
          </div>
        </div>
      </section>

      {/* Published Articles Index (clean honest empty state) */}
      <section className="py-20 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#9BAEC1]/14 pb-4">
            <h2 className="text-2xl font-semibold text-[#F1F4F7]">Published articles</h2>
            <p className="text-xs font-mono text-[#7C92A8]">
              Topics: {INSIGHT_TOPICS.join(' · ')}
            </p>
          </div>

          {PUBLISHED_ARTICLES.length === 0 ? (
            <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-8 sm:p-12 space-y-4 max-w-3xl">
              <p className="text-xs font-mono text-[#4DD5E5]">Editorial queue open</p>
              <h3 className="text-xl font-semibold text-[#F1F4F7]">
                No articles published yet.
              </h3>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                Rather than filling this index with generic summaries or placeholder posts, Syntellum publishes articles only once they contain original, technically reviewed guidance worth a practitioner&apos;s time. If you are evaluating a specific question today, reach out directly.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
                >
                  <span>Discuss a technical question</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PUBLISHED_ARTICLES.map((article) => (
                <article
                  key={article.slug}
                  className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-7 space-y-3"
                >
                  <p className="text-xs font-mono text-[#7C92A8]">
                    {article.topic} · {article.publishedAt} · {article.readTimeMinutes} min read
                  </p>
                  <h3 className="text-xl font-semibold text-[#F1F4F7]">{article.title}</h3>
                  <p className="text-sm text-[#9BAEC1] leading-relaxed">{article.summary}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Planned Editorial Focus Areas */}
      <section className="py-20 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#080E18]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono text-[#4DD5E5]">Editorial scope</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7]">
              Subject areas covered in this publication.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {EDITORIAL_FOCUS.map((item) => (
              <div key={item.topic} className="pt-5 border-t border-[#9BAEC1]/16 space-y-2">
                <h3 className="text-lg font-semibold text-[#F1F4F7]">{item.topic}</h3>
                <p className="text-sm text-[#9BAEC1] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Verified Case-Study Structure */}
      <section className="py-20 lg:py-24 bg-[#0B1422]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Evidence standard</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7]">
              Case-study reporting format for future verified work.
            </h2>
            <p className="text-sm text-[#9BAEC1] leading-relaxed">
              When client engagements are approved for public disclosure, every published case study follows this eight-part structure—separating constraints and lessons clearly from measured outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CASE_STUDY_TEMPLATE.map((field, idx) => (
              <div
                key={field.stage}
                className="bg-[#101B2A] border border-[#9BAEC1]/15 rounded-md p-5 space-y-2"
              >
                <span className="text-xs font-mono text-[#7C92A8] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-[#F1F4F7]">{field.stage}</h3>
                <p className="text-xs text-[#9BAEC1] leading-relaxed">{field.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Have an architecture or strategy topic you are evaluating?"
        description="Reach out to share your context directly with Syntellum Systems."
        primaryLabel="Discuss an AI Challenge"
        primaryHref="/contact"
      />
    </div>
  );
}

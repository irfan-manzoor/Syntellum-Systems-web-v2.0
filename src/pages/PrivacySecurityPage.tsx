import React from 'react';
import { Breadcrumbs, CtaBand, PageHeroBackdrop } from '../components/PagePrimitives.tsx';
import { SITE } from '../content/site.ts';

const POSTURE_MATRIX = [
  {
    category: 'Principles Syntellum advocates',
    detail:
      'Data minimisation, least-privilege access, clear separation between deterministic business rules and probabilistic model outputs, documented human oversight, and evidence-based evaluation before release.',
  },
  {
    category: 'Architecture we can design or implement',
    detail:
      'Private VPC / client-controlled deployment patterns, role-based vector and API access control, zero-data-retention API routing where supported by chosen providers, input/output validation, audit logging, and confidence-based human escalation.',
  },
  {
    category: 'Controls agreed per engagement',
    detail:
      'Specific data-handling terms, non-disclosure obligations, retention windows, approved model providers, environment access rules, and intellectual-property clauses are defined contractually for each client engagement.',
  },
  {
    category: 'Formal certifications & attestations',
    detail:
      'Syntellum Systems does not claim ISO 27001, SOC 2, HIPAA, or GDPR certification on this website. Any regulatory alignment requirements are assessed specifically against the target system architecture and client compliance programme.',
  },
];

export function PrivacySecurityPage() {
  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/challenge-architecture.webp" objectPosition="object-bottom" opacityClass="opacity-38" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Privacy & Security', path: '/privacy' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Privacy, Security &amp; Governance</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
              Security and privacy treated as engineering discipline.
            </h1>
            <p className="text-lg text-[#9BAEC1] leading-relaxed">
              This page describes how this website handles enquiry data and clearly distinguishes between our engineering principles, implementable architecture controls, engagement-specific terms, and formal certifications.
            </p>
          </div>
        </div>
      </section>

      {/* Honest Security Posture Distinction */}
      <section id="security" className="py-20 lg:py-24 border-b border-[#9BAEC1]/12 bg-[#0B1422] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#4DD5E5]">Security &amp; responsible AI posture</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7]">
              Four clear distinctions—no vague compliance claims.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POSTURE_MATRIX.map((item, idx) => (
              <div
                key={item.category}
                className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-7 space-y-3"
              >
                <span className="text-xs font-mono text-[#4DD5E5] tabular-nums">0{idx + 1}</span>
                <h3 className="text-lg font-semibold text-[#F1F4F7]">{item.category}</h3>
                <p className="text-sm text-[#9BAEC1] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Website Privacy Policy (consistent with actual data collection) */}
      <section id="privacy-policy" className="py-20 lg:py-24 bg-[#080E18] scroll-mt-20">
        <div className="max-w-3xl mx-auto px-6 space-y-10">
          <div className="space-y-3 border-b border-[#9BAEC1]/14 pb-6">
            <p className="text-xs font-mono text-[#4DD5E5]">Website privacy notice</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7]">
              How syntellum.si collects and uses enquiry information.
            </h2>
          </div>

          <div className="space-y-8 text-sm text-[#9BAEC1] leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">1. Information submitted through the contact form</h3>
              <p>
                When you submit the enquiry form on this website, we collect the details you provide: full name, business email address, organisation name, optional role or position, selected area of interest, and your project overview or challenge description.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">2. Purpose of processing</h3>
              <p>
                Submitted information is transmitted directly to <span className="font-mono text-[#F1F4F7]">{SITE.email}</span> strictly to evaluate your enquiry, respond to your request, and conduct requested business correspondence. We do not sell, rent, or use enquiry submissions for third-party advertising or model training.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">3. Cookies, tracking, and analytics</h3>
              <p>
                This website does not deploy invasive advertising pixels or third-party behavioural tracking scripts by default. Standard web server logs (such as IP address, request timestamp, and browser agent) may be processed temporarily by our hosting infrastructure for security, rate limiting, and operational reliability.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">4. Data security and retention</h3>
              <p>
                Enquiry transport uses HTTPS encryption. Form handling enforces server-side input validation, header-injection protection, and abuse rate limiting. Enquiries are retained only as long as reasonably necessary to respond, evaluate potential collaboration, or satisfy applicable record-keeping requirements.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-[#F1F4F7]">5. Your privacy enquiries</h3>
              <p>
                To request access to, correction of, or deletion of personal information you have submitted through this website, email{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-mono text-[#4DD5E5] hover:text-[#7DE2EE] underline underline-offset-4"
                >
                  {SITE.email}
                </a>
                . Formal contractual data-processing terms are established separately when entering into a client engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions about data boundaries or architecture controls?"
        description="Contact us directly to discuss technical security requirements before sharing sensitive project materials."
        primaryLabel="Discuss an AI Challenge"
        primaryHref="/contact"
      />
    </div>
  );
}

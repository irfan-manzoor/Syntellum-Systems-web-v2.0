import React from 'react';
import { ContactForm } from '../components/ContactForm.tsx';
import { Breadcrumbs, PageHeroBackdrop } from '../components/PagePrimitives.tsx';
import { SITE } from '../content/site.ts';

export function ContactPage() {
  return (
    <div className="bg-[#080E18] text-[#F1F4F7]">
      <section className="relative overflow-hidden pt-28 pb-14 lg:pt-36 lg:pb-16 border-b border-[#9BAEC1]/12 arch-grid-bg">
        <PageHeroBackdrop src="/assets/images/closing-horizon.webp" objectPosition="object-center" opacityClass="opacity-45" />
        <div className="relative max-w-7xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">Contact</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F1F4F7]">
              Discuss an AI challenge.
            </h1>
            <p className="text-lg text-[#9BAEC1] leading-relaxed">
              Share your business problem, technical context, or architecture question. Enquiries are reviewed directly to determine whether Syntellum Systems is a good fit.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <div className="pt-5 border-t border-[#9BAEC1]/16 space-y-2">
              <h2 className="text-xs font-mono text-[#7C92A8]">Direct email</h2>
              <a
                href={`mailto:${SITE.email}`}
                className="text-lg font-mono text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors block"
              >
                {SITE.email}
              </a>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                Prefer email? Send a concise note outlining your organisation, role, and topic of discussion.
              </p>
            </div>

            <div className="pt-5 border-t border-[#9BAEC1]/16 space-y-3">
              <h2 className="text-xs font-mono text-[#7C92A8]">What happens next</h2>
              <ol className="space-y-3 text-sm text-[#9BAEC1] leading-relaxed">
                <li>
                  <span className="font-mono text-[#4DD5E5] mr-2">01.</span>
                  Direct review of your problem statement and context.
                </li>
                <li>
                  <span className="font-mono text-[#4DD5E5] mr-2">02.</span>
                  An honest initial response—either proposing an introductory technical discussion or advising if we are not the right fit.
                </li>
                <li>
                  <span className="font-mono text-[#4DD5E5] mr-2">03.</span>
                  Optional NDA prior to deeper architecture, data, or commercial discussions.
                </li>
              </ol>
            </div>

            <div className="pt-5 border-t border-[#9BAEC1]/16 space-y-2">
              <h2 className="text-xs font-mono text-[#7C92A8]">Markets served</h2>
              <p className="text-sm text-[#9BAEC1] leading-relaxed">
                Enterprise organisations and mid-market businesses across the United States and Europe.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

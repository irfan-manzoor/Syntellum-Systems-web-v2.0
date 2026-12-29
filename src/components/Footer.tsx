import React from 'react';
import { Link } from '../router.tsx';
import { Logo } from './Logo.tsx';
import { SITE } from '../content/site.ts';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#9BAEC1]/15 bg-[#080E18] text-[#9BAEC1]">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#9BAEC1]/12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Logo size="md" />
            <p className="text-sm text-[#9BAEC1] max-w-sm leading-relaxed">
              Specialised AI consultancy and engineering helping organisations in the United States and Europe turn AI ambition into production systems that work.
            </p>
            <div className="pt-1 text-sm">
              <a
                href={`mailto:${SITE.email}`}
                className="font-mono text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
              >
                {SITE.email}
              </a>
            </div>
          </div>

          {/* Practices */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono text-[#F1F4F7] tracking-wider">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/ai-consultancy" className="hover:text-[#F1F4F7] transition-colors">
                  AI Consultancy
                </Link>
              </li>
              <li>
                <Link href="/ai-engineering" className="hover:text-[#F1F4F7] transition-colors">
                  AI Engineering
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-[#F1F4F7] transition-colors">
                  Industries &amp; Applications
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:text-[#F1F4F7] transition-colors">
                  Our Approach
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono text-[#F1F4F7] tracking-wider">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#F1F4F7] transition-colors">
                  About Syntellum
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#F1F4F7] transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#F1F4F7] transition-colors">
                  Privacy &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F1F4F7] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Action */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono text-[#F1F4F7] tracking-wider">
              Start a Discussion
            </h3>
            <p className="text-sm text-[#9BAEC1] leading-relaxed">
              Share a problem statement or technical constraint directly with practice leadership.
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-block text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] underline underline-offset-4 transition-colors"
              >
                Discuss an AI Challenge
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7C92A8]">
          <p>© {year} Syntellum Systems. All rights reserved.</p>
          <p>
            <span>syntellum.si</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>United States &amp; Europe</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

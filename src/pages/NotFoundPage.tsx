import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router.tsx';

export function NotFoundPage() {
  return (
    <section className="pt-32 pb-28 lg:pt-44 lg:pb-36 bg-[#080E18] text-[#F1F4F7]">
      <div className="max-w-3xl mx-auto px-6 space-y-6">
        <p className="text-xs font-mono text-[#4DD5E5] tabular-nums">404 · Page not found</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F1F4F7]">
          This page could not be found.
        </h1>
        <p className="text-base text-[#9BAEC1] leading-relaxed">
          The URL you requested does not exist or has been retired as part of our focus on AI Consultancy and AI Engineering.
        </p>

        <div className="pt-4 flex flex-wrap gap-6 text-sm font-medium">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/ai-consultancy"
            className="text-[#9BAEC1] hover:text-[#F1F4F7] transition-colors"
          >
            AI Consultancy
          </Link>
          <Link
            href="/ai-engineering"
            className="text-[#9BAEC1] hover:text-[#F1F4F7] transition-colors"
          >
            AI Engineering
          </Link>
          <Link
            href="/contact"
            className="text-[#9BAEC1] hover:text-[#F1F4F7] transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}

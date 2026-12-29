import React from 'react';
import { Link } from '../router.tsx';
import { ArrowUpRight } from 'lucide-react';

export function PageHeroBackdrop({
  src,
  objectPosition = 'object-right',
  opacityClass = 'opacity-40',
  tintClass = 'bg-[#080E18]/30',
}: {
  src: string;
  objectPosition?: string;
  opacityClass?: string;
  tintClass?: string;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src={src}
        alt=""
        referrerPolicy="no-referrer"
        fetchPriority="high"
        decoding="async"
        className={`w-full h-full object-cover ${objectPosition} ${opacityClass}`}
      />
      <div className={`absolute inset-0 ${tintClass}`} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080E18] via-[#080E18]/88 to-[#080E18]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080E18] via-transparent to-[#080E18]/55" />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7C92A8]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span className="text-[#9BAEC1]" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="hover:text-[#F1F4F7] transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function CtaBand({
  title,
  description,
  primaryLabel = 'Discuss an AI Challenge',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="border-t border-[#9BAEC1]/14 bg-[#101B2A]">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F4F7]">
            {title}
          </h2>
          <p className="text-base text-[#9BAEC1] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#080E18] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] transition-colors duration-150 whitespace-nowrap"
          >
            <span>{primaryLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#F1F4F7] border border-[#9BAEC1]/25 rounded-sm hover:border-[#9BAEC1]/50 transition-colors duration-150 whitespace-nowrap"
            >
              <span>{secondaryLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

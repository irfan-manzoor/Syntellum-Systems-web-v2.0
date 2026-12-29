import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router.tsx';
import { INDUSTRY_DOMAINS } from '../../content/industries.ts';

export function IndustriesShowcase() {
  const [activeId, setActiveId] = useState(INDUSTRY_DOMAINS[0].id);
  const current = INDUSTRY_DOMAINS.find((d) => d.id === activeId) || INDUSTRY_DOMAINS[0];

  return (
    <div className="space-y-8">
      {/* Horizontal Architectural Selector */}
      <div
        role="tablist"
        aria-label="Target industry domains"
        className="flex flex-wrap gap-x-2 gap-y-2 border-b border-[#9BAEC1]/15 pb-3"
      >
        {INDUSTRY_DOMAINS.map((ind) => {
          const isSelected = ind.id === activeId;
          return (
            <button
              key={ind.id}
              type="button"
              role="tab"
              id={`ind-tab-${ind.id}`}
              aria-selected={isSelected}
              aria-controls={`ind-panel-${ind.id}`}
              onClick={() => setActiveId(ind.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-[#142235] text-[#F1F4F7] border border-[#4DD5E5]/45'
                  : 'text-[#9BAEC1] hover:text-[#F1F4F7] border border-transparent'
              }`}
            >
              <span className="font-mono text-[11px] text-[#7C92A8] mr-2 tabular-nums">
                {ind.number}
              </span>
              {ind.shortName}
            </button>
          );
        })}
      </div>

      {/* Selected Industry Dossier */}
      <div
        role="tabpanel"
        id={`ind-panel-${current.id}`}
        aria-labelledby={`ind-tab-${current.id}`}
        key={current.id}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start panel-reveal"
      >
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-mono text-[#4DD5E5]">
            Target Application Domain · {current.number}
          </p>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
            {current.name}
          </h3>
          <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed">
            {current.headline}
          </p>
          <div className="pt-2">
            <Link
              href={`/industries#${current.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
            >
              <span>View domain patterns</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-[#7C92A8]">Common challenges</h4>
            <ul className="space-y-2.5 text-sm text-[#9BAEC1]">
              {current.challenges.map((ch) => (
                <li key={ch} className="pt-2.5 border-t border-[#9BAEC1]/14 leading-relaxed">
                  {ch}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono text-[#7C92A8]">Illustrative AI applications</h4>
            <ul className="space-y-2.5 text-sm text-[#F1F4F7]/90">
              {current.opportunities.map((op) => (
                <li key={op} className="pt-2.5 border-t border-[#9BAEC1]/14 leading-relaxed">
                  {op}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

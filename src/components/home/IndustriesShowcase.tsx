import React, { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router.tsx';
import { INDUSTRY_DOMAINS } from '../../content/industries.ts';
import { StratumLocator, type StratumId } from '../architecture/IntelligenceArchitectureMotif.tsx';

const DOMAIN_STRATA: Record<string, StratumId[]> = {
  'financial-services': ['01', '02', '03', '05'],
  manufacturing: ['01', '02', '04'],
  'logistics-supply-chain': ['01', '03', '04'],
  'software-technology': ['02', '03', '04', '05'],
};

export function IndustriesShowcase() {
  const uid = useId().replace(/:/g, '');
  const [activeId, setActiveId] = useState(INDUSTRY_DOMAINS[0].id);
  const current = INDUSTRY_DOMAINS.find((d) => d.id === activeId) || INDUSTRY_DOMAINS[0];

  const getTabId = (id: string) => `ind-${uid}-tab-${id}`;
  const getPanelId = (id: string) => `ind-${uid}-panel-${id}`;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const total = INDUSTRY_DOMAINS.length;
    let next = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      next = (idx + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      next = (idx - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = total - 1;
    } else {
      return;
    }
    const nextId = INDUSTRY_DOMAINS[next].id;
    setActiveId(nextId);
    document.getElementById(getTabId(nextId))?.focus();
  };

  return (
    <div className="space-y-10">
      {/* Illuminated Architectural Tab Rail */}
      <div
        role="tablist"
        aria-label="Target industry domains"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {INDUSTRY_DOMAINS.map((ind, idx) => {
          const isSelected = ind.id === activeId;
          return (
            <button
              key={ind.id}
              type="button"
              role="tab"
              id={getTabId(ind.id)}
              aria-selected={isSelected}
              aria-controls={getPanelId(ind.id)}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(ind.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`group relative text-left px-5 py-4 rounded-md border transition-all duration-200 cursor-pointer overflow-hidden ${
                isSelected
                  ? 'bg-[#102138] border-[#4DD5E5]/75 text-[#F1F4F7] ring-1 ring-[#4DD5E5]/35 shadow-[0_0_28px_-12px_rgba(77,213,229,0.55)]'
                  : 'bg-[#091220]/70 border-[#9BAEC1]/15 text-[#9BAEC1] hover:border-[#9BAEC1]/35 hover:text-[#F1F4F7]'
              }`}
            >
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#4DD5E5] to-transparent"
                />
              )}
              <span
                className={`flex items-center justify-between text-[11px] font-mono tabular-nums mb-1 ${
                  isSelected ? 'text-[#4DD5E5]' : 'text-[#7C92A8]'
                }`}
              >
                <span>{ind.number}</span>
                {isSelected && (
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#4DD5E5]" />
                )}
              </span>
              <span className="block text-sm sm:text-base font-semibold tracking-tight">
                {ind.shortName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Elevated Dossier Stage with Oversized Faint Background Index */}
      <div
        role="tabpanel"
        id={getPanelId(current.id)}
        aria-labelledby={getTabId(current.id)}
        key={current.id}
        className="relative arch-frame rounded-lg p-7 sm:p-10 lg:p-12 overflow-hidden panel-reveal"
      >
        {/* Oversized Typographic Backdrop Index */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 right-6 text-[130px] sm:text-[180px] font-display font-bold leading-none text-[#4DD5E5]/[0.045] tracking-tighter"
        >
          {current.number}
        </span>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-mono text-[#4DD5E5] tracking-wider">
                Target Application Domain · {current.number}
              </p>
            </div>
            <h3 className="text-2xl sm:text-4xl font-semibold text-[#F1F4F7] tracking-tight leading-[1.12]">
              {current.name}
            </h3>
            <p className="text-sm sm:text-base text-[#CBD7E3]/90 leading-relaxed">
              {current.headline}
            </p>
            <div className="pt-1">
              <StratumLocator
                active={DOMAIN_STRATA[current.id] || ['01', '02', '03']}
                dialect="mixed"
                label="Primary strata"
              />
            </div>

            {/* Typical architectural focus chips */}
            <div className="pt-2 flex flex-wrap gap-2">
              {current.architectureNotes.map((note) => (
                <span
                  key={note}
                  className="px-2.5 py-1 text-[11px] font-mono text-[#B8D0E4] bg-[#081220]/90 border border-[#9BAEC1]/20 rounded-sm"
                >
                  {note}
                </span>
              ))}
            </div>

            <div className="pt-3">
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
            <div className="space-y-4">
              <h4 className="text-xs font-mono text-[#7C92A8] tracking-wider uppercase">
                Common challenges
              </h4>
              <ul className="space-y-3 text-sm text-[#9BAEC1]">
                {current.challenges.map((ch) => (
                  <li
                    key={ch}
                    className="pt-3 border-t border-[#9BAEC1]/16 leading-relaxed"
                  >
                    {ch}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-mono text-[#4DD5E5] tracking-wider uppercase">
                Illustrative AI applications
              </h4>
              <ul className="space-y-3 text-sm text-[#F1F4F7]/92">
                {current.opportunities.map((op) => (
                  <li
                    key={op}
                    className="pt-3 border-t border-[#4DD5E5]/24 leading-relaxed"
                  >
                    {op}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

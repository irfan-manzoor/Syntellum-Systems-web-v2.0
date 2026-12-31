import React, { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router.tsx';
import { DELIVERY_LIFECYCLE } from '../../content/approach.ts';

export function InteractiveLifecycleDiagram() {
  const uid = useId().replace(/:/g, '');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeStage = DELIVERY_LIFECYCLE[selectedIdx];
  const isEngineering = selectedIdx >= 3;
  const progressPercent = (selectedIdx / (DELIVERY_LIFECYCLE.length - 1)) * 100;

  const getTabId = (slug: string) => `stage-${uid}-tab-${slug}`;
  const getPanelId = (slug: string) => `stage-${uid}-panel-${slug}`;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const total = DELIVERY_LIFECYCLE.length;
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
    setSelectedIdx(next);
    document.getElementById(getTabId(DELIVERY_LIFECYCLE[next].slug))?.focus();
  };

  return (
    <div className="arch-frame rounded-lg overflow-hidden">
      {/* Top Animated 6-Stage Track */}
      <div className="p-6 sm:p-10 border-b border-[#9BAEC1]/14 bg-[#070E19]/75 backdrop-blur-sm">
        <div className="relative">
          {/* Connecting Baseline + Active Luminous Progress Conduit + Animated Signal */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-10 right-10 top-[22px] h-[2px] bg-[#9BAEC1]/18 pointer-events-none"
          >
            <div
              className="h-full bg-gradient-to-r from-[#568DFF] to-[#4DD5E5] transition-all duration-500 ease-out shadow-[0_0_12px_rgba(77,213,229,0.65)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 12"
            preserveAspectRatio="none"
            className="hidden md:block absolute left-10 right-10 top-[17px] h-3 w-[calc(100%-5rem)] pointer-events-none"
          >
            <line
              x1="0"
              y1="6"
              x2="1000"
              y2="6"
              stroke="#4DD5E5"
              strokeWidth="2.4"
              className="lifecycle-signal"
            />
          </svg>

          <div
            role="tablist"
            aria-label="Six-stage delivery lifecycle"
            className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4"
          >
            {DELIVERY_LIFECYCLE.map((stage, idx) => {
              const selected = idx === selectedIdx;
              const completed = idx < selectedIdx;
              const engStage = idx >= 3;
              const accentColor = engStage ? '#4DD5E5' : '#568DFF';
              return (
                <button
                  key={stage.slug}
                  type="button"
                  role="tab"
                  id={getTabId(stage.slug)}
                  aria-selected={selected}
                  aria-controls={getPanelId(stage.slug)}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="group flex flex-col items-center text-center gap-3 rounded-sm py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DD5E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070E19] cursor-pointer"
                >
                  <span
                    className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center font-mono text-xs tabular-nums transition-all duration-200 ${
                      selected
                        ? engStage
                          ? 'bg-[#4DD5E5] border-[#4DD5E5] text-[#080E18] font-bold scale-110 ring-2 ring-[#4DD5E5]/45 ring-offset-2 ring-offset-[#070E19] shadow-[0_0_24px_rgba(77,213,229,0.65)]'
                          : 'bg-[#568DFF] border-[#568DFF] text-[#080E18] font-bold scale-110 ring-2 ring-[#568DFF]/45 ring-offset-2 ring-offset-[#070E19] shadow-[0_0_24px_rgba(86,141,255,0.65)]'
                        : completed
                          ? 'bg-[#12263F] border-[#4DD5E5]/60 text-[#4DD5E5]'
                          : 'bg-[#080E18] border-[#9BAEC1]/28 text-[#9BAEC1] group-hover:border-[#4DD5E5] group-hover:text-[#F1F4F7]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <div className="space-y-0.5">
                    <span
                      className={`block text-sm font-semibold transition-colors ${
                        selected
                          ? 'text-[#F1F4F7] underline underline-offset-4 decoration-[#4DD5E5]'
                          : 'text-[#9BAEC1] group-hover:text-[#F1F4F7]'
                      }`}
                    >
                      {stage.name}
                    </span>
                    <span
                      className="block text-[10px] font-mono tracking-wide"
                      style={{ color: selected ? accentColor : '#7C92A8' }}
                    >
                      {engStage ? 'Engineering' : 'Consultancy'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Stage Details Panel */}
      <div
        role="tabpanel"
        id={getPanelId(activeStage.slug)}
        aria-labelledby={getTabId(activeStage.slug)}
        key={activeStage.slug}
        className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start bg-[#0A1322]/85 backdrop-blur-sm panel-reveal"
      >
        <div className="lg:col-span-5 space-y-3">
          <p
            className={`text-xs font-mono tracking-wider ${
              isEngineering ? 'text-[#4DD5E5]' : 'text-[#568DFF]'
            }`}
          >
            Stage {activeStage.number} · {isEngineering ? 'AI Engineering Focus' : 'AI Consultancy Focus'}
          </p>
          <h3 className="text-2xl sm:text-4xl font-semibold text-[#F1F4F7] tracking-tight">
            {activeStage.name}
          </h3>
          <p className="text-sm sm:text-base text-[#CBD7E3]/90 leading-relaxed">
            {activeStage.summary}
          </p>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-mono text-[#7C92A8] tracking-wider uppercase">Core focus</p>
          <ul className="space-y-2.5 text-sm text-[#9BAEC1]">
            {activeStage.focus.map((f) => (
              <li key={f} className="leading-relaxed pt-2 border-t border-[#9BAEC1]/12 first:border-t-0 first:pt-0">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-5">
          <div
            className={`rounded-md p-5 space-y-1.5 border ${
              isEngineering
                ? 'bg-[#0D2131] border-[#4DD5E5]/38'
                : 'bg-[#101F3A] border-[#568DFF]/38'
            }`}
          >
            <p
              className="text-[11px] font-mono tracking-wider"
              style={{ color: isEngineering ? '#4DD5E5' : '#568DFF' }}
            >
              Decision gate
            </p>
            <p className="text-xs sm:text-sm text-[#F1F4F7]/92 leading-relaxed">
              {activeStage.decisionGate}
            </p>
          </div>
          <Link
            href="/approach"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] transition-colors"
          >
            <span>View full lifecycle</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

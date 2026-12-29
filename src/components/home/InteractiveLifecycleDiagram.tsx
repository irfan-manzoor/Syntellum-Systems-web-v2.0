import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router.tsx';
import { DELIVERY_LIFECYCLE } from '../../content/approach.ts';

export function InteractiveLifecycleDiagram() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeStage = DELIVERY_LIFECYCLE[selectedIdx];
  const isEngineering = selectedIdx >= 3;

  return (
    <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-lg overflow-hidden">
      {/* Top Animated 6-Stage Track (Desktop) */}
      <div className="p-5 sm:p-8 border-b border-[#9BAEC1]/12">
        <div className="relative">
          {/* Connecting Baseline + Traveling Signal */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 12"
            preserveAspectRatio="none"
            className="hidden md:block absolute left-8 right-8 top-5 h-3 w-[calc(100%-4rem)] pointer-events-none"
          >
            <line x1="0" y1="6" x2="1000" y2="6" stroke="#9BAEC1" strokeOpacity="0.2" strokeWidth="1.5" />
            <line
              x1="0"
              y1="6"
              x2="1000"
              y2="6"
              stroke="#4DD5E5"
              strokeWidth="2"
              className="lifecycle-signal"
            />
          </svg>

          <div
            role="tablist"
            aria-label="Six-stage delivery lifecycle"
            className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3"
          >
            {DELIVERY_LIFECYCLE.map((stage, idx) => {
              const selected = idx === selectedIdx;
              const engStage = idx >= 3;
              return (
                <button
                  key={stage.slug}
                  type="button"
                  role="tab"
                  id={`stage-tab-${stage.slug}`}
                  aria-selected={selected}
                  aria-controls={`stage-panel-${stage.slug}`}
                  onClick={() => setSelectedIdx(idx)}
                  className="group flex flex-col items-center text-center gap-2.5 focus:outline-none cursor-pointer"
                >
                  <span
                    className={`relative z-10 w-11 h-11 rounded-full border flex items-center justify-center font-mono text-xs tabular-nums transition-colors duration-150 ${
                      selected
                        ? engStage
                          ? 'bg-[#4DD5E5] border-[#4DD5E5] text-[#080E18] font-semibold'
                          : 'bg-[#568DFF] border-[#568DFF] text-[#080E18] font-semibold'
                        : 'bg-[#080E18] border-[#9BAEC1]/28 text-[#9BAEC1] group-hover:border-[#4DD5E5] group-hover:text-[#F1F4F7]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      selected ? 'text-[#F1F4F7]' : 'text-[#9BAEC1] group-hover:text-[#F1F4F7]'
                    }`}
                  >
                    {stage.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#7C92A8]">
                    {engStage ? 'Engineering' : 'Consultancy'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Stage Details Panel */}
      <div
        role="tabpanel"
        id={`stage-panel-${activeStage.slug}`}
        aria-labelledby={`stage-tab-${activeStage.slug}`}
        key={activeStage.slug}
        className="p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#0C1524]/70 panel-reveal"
      >
        <div className="lg:col-span-5 space-y-3">
          <p
            className={`text-xs font-mono ${
              isEngineering ? 'text-[#4DD5E5]' : 'text-[#568DFF]'
            }`}
          >
            Stage {activeStage.number} · {isEngineering ? 'AI Engineering Focus' : 'AI Consultancy Focus'}
          </p>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#F1F4F7] tracking-tight">
            {activeStage.name}
          </h3>
          <p className="text-sm sm:text-base text-[#9BAEC1] leading-relaxed">
            {activeStage.summary}
          </p>
        </div>

        <div className="lg:col-span-4 space-y-2.5">
          <p className="text-xs font-mono text-[#7C92A8]">Core focus</p>
          <ul className="space-y-2 text-sm text-[#9BAEC1]">
            {activeStage.focus.map((f) => (
              <li key={f} className="leading-relaxed">
                — {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-5">
          <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-sm p-4 space-y-1.5">
            <p className="text-[11px] font-mono text-[#4DD5E5]">Decision gate</p>
            <p className="text-xs sm:text-sm text-[#F1F4F7]/90 leading-relaxed">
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

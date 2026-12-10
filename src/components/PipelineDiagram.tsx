import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PIPELINE_STEPS } from '../data/expertPromptData';

export const PipelineDiagram: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeStep = PIPELINE_STEPS[activeIndex];

  const handleSelectStep = (idx: number) => {
    setAutoPlay(false);
    setActiveIndex(idx);
  };

  return (
    <section id="pipeline" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header + Stepper Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
              Architecture Comparison · 2023 vs. 2026
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
              02. How the 2026 Prompt Breaks the Framing Lock
            </h2>
            <p className="text-base text-zinc-600 mt-2 leading-relaxed">
              Instead of accepting your novice request at face value, the upgraded prompt forces a backward detour to root causes before designing the simplest path forward.
            </p>
          </div>

          {/* Interactive Stepper Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectStep(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous pipeline step"
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-white border border-zinc-200 rounded-lg text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                autoPlay
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-800 border-zinc-200 hover:bg-zinc-50'
              }`}
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause Tour</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Walk Through</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                handleSelectStep(Math.min(PIPELINE_STEPS.length - 1, activeIndex + 1))
              }
              disabled={activeIndex === PIPELINE_STEPS.length - 1}
              aria-label="Next pipeline step"
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-white border border-zinc-200 rounded-lg text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Visual Canvas */}
        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
          {/* Top Track: 2023 Naive / Persona Trap */}
          <div className="pb-6 mb-6 border-b border-zinc-100">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#C2410C]">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>OLD PATH · “Act like an expert” (2023)</span>
              </div>
              <span className="text-xs text-zinc-500">
                Locks onto your initial wording
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
              <div className="px-4 py-3 rounded-lg bg-[#FAF7F5] border border-orange-200/80 text-xs text-zinc-800">
                <span className="font-mono text-[11px] text-[#C2410C] block mb-0.5">
                  INPUT
                </span>
                Your Rough Premise
              </div>
              <div className="px-4 py-3 rounded-lg bg-[#FAF7F5] border border-orange-200/80 text-xs text-zinc-800">
                <span className="font-mono text-[11px] text-[#C2410C] block mb-0.5">
                  LOCKED IN
                </span>
                Surface Persona Tone
              </div>
              <div className="px-4 py-3 rounded-lg bg-[#FAF7F5] border border-orange-200/80 text-xs text-zinc-800">
                <span className="font-mono text-[11px] text-[#C2410C] block mb-0.5">
                  OUTPUT
                </span>
                Polishes Wrong Problem
              </div>
              <div className="px-4 py-3 rounded-lg bg-[#FAF7F5] border border-orange-200/80 text-xs text-zinc-900 font-medium">
                <span className="font-mono text-[11px] text-[#C2410C] block mb-0.5">
                  RESULT
                </span>
                “Is this good or not?”
              </div>
            </div>
          </div>

          {/* Bottom Track: 2026 Root-Cause Interactive Pipeline */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1D4ED8]">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>UPGRADED PATH · 2026 Root-Cause Expert Prompt</span>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                Step {activeStep.stepNumber} of 05 · Click any node to inspect
              </span>
            </div>

            {/* 5 Interactive Pipeline Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {PIPELINE_STEPS.map((step, idx) => {
                const isSelected = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className={`relative text-left p-4 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F4F7FD] border-[#1D4ED8] shadow-xs'
                        : isCompleted
                          ? 'bg-zinc-50 border-zinc-300 text-zinc-800'
                          : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isSelected ? 'text-[#1D4ED8]' : 'text-zinc-400'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      {idx < PIPELINE_STEPS.length - 1 && (
                        <ArrowRight
                          className={`w-3.5 h-3.5 hidden md:block ${
                            isSelected ? 'text-[#1D4ED8]' : 'text-zinc-300'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="text-sm font-semibold text-zinc-900 leading-snug">
                      {step.shortLabel}
                    </div>
                    <div className="text-xs text-zinc-500 mt-1">{step.role}</div>
                  </button>
                );
              })}
            </div>

            {/* Step Detail Inspector */}
            <div className="mt-6 pt-6 border-t border-zinc-100 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#1D4ED8] tabular-nums">
                  <span>STEP {activeStep.stepNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>VIDEO {activeStep.timestamp}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-zinc-900">
                  {activeStep.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  {activeStep.description}
                </p>
                <blockquote className="pt-2 text-sm italic font-serif text-zinc-600">
                  {activeStep.videoQuote}
                </blockquote>
              </div>

              <div className="lg:col-span-5 p-5 rounded-lg bg-[#FAF7F5] border border-orange-200/70">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#C2410C] mb-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>What the old prompt gets wrong here</span>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {activeStep.naiveContrast}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

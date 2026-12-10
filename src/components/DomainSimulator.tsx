import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  CheckCircle2,
  Compass,
  Layers,
  Wrench,
} from 'lucide-react';
import { DOMAIN_EXAMPLES, DomainExample } from '../data/expertPromptData';

interface DomainSimulatorProps {
  onSendToComposer: (domain: string, goal: string) => void;
}

export const DomainSimulator: React.FC<DomainSimulatorProps> = ({
  onSendToComposer,
}) => {
  const [selectedId, setSelectedId] = useState<DomainExample['id']>('design');

  const activeDomain =
    DOMAIN_EXAMPLES.find((d) => d.id === selectedId) || DOMAIN_EXAMPLES[0];

  return (
    <section id="domains" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Domain Selector Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
              Concrete Scenarios · Personal & Professional
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
              03. Outside Your Skill Set: Four Real Examples
            </h2>
            <p className="text-base text-zinc-600 mt-2 leading-relaxed">
              Explore how the exact same domain request shifts from an un-evaluatable trap into a transparent, root-cause solution.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg shrink-0"
            role="tablist"
            aria-label="Select a domain scenario"
          >
            {DOMAIN_EXAMPLES.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(item.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Naive Framing & 2023 Trap */}
          <div className="lg:col-span-5 bg-[#FAF7F5] border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-zinc-200/80">
                <div className="flex items-center gap-2 text-xs font-medium text-[#C2410C]">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>THE FRAMING TRAP</span>
                </div>
                <span className="text-xs text-zinc-500">
                  {activeDomain.nonExpertRole}
                </span>
              </div>

              <div className="mt-5 space-y-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-2">
                    What a Non-Expert Types
                  </div>
                  <p className="font-serif text-lg text-zinc-900 leading-relaxed">
                    {activeDomain.naiveUserPrompt}
                  </p>
                </div>

                <div className="pt-5 border-t border-zinc-200/70">
                  <div className="text-xs font-mono uppercase tracking-wide text-[#C2410C] mb-1.5">
                    Why 2023 Prompting Fails Here
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-900 mb-1.5">
                    {activeDomain.framingTrapTitle}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {activeDomain.naiveAiResponse}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-200/80">
              <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1.5">
                The Evaluation Blindspot
              </div>
              <p className="text-sm italic font-serif text-zinc-800">
                {activeDomain.evaluationDilemma}
              </p>
            </div>
          </div>

          {/* RIGHT: 2026 Root-Cause Expert Output */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-100">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1D4ED8]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>2026 ROOT-CAUSE RESPONSE</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onSendToComposer(
                      activeDomain.label,
                      activeDomain.customGoalSeed
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Load into Prompt Builder</span>
                  <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 divide-y divide-zinc-100">
                {/* 1. Root Cause */}
                <div className="pb-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    <span>01 · Root-Cause Redefinition</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-800 leading-relaxed">
                    {activeDomain.rootCauseDiagnosis}
                  </p>
                </div>

                {/* 2. Simplest Solution */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>02 · Simplest Possible Solution</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-800 leading-relaxed">
                    {activeDomain.simplestSolution}
                  </p>
                </div>

                {/* 3. Tools & Skills */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-zinc-500 mb-2.5">
                    <Wrench className="w-3.5 h-3.5 text-zinc-700" aria-hidden="true" />
                    <span>03 · Minimal Configuration of Tools & Skills</span>
                  </div>
                  <ul className="space-y-1.5">
                    {activeDomain.toolsAndSkills.map((tool, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-zinc-700"
                      >
                        <span className="font-mono text-xs text-zinc-400 mt-0.5 tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Full Proposal */}
                <div className="pt-5">
                  <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1.5">
                    04 · Full Verifiable Solution Proposal
                  </div>
                  <p className="text-sm sm:text-base text-zinc-900 font-medium leading-relaxed">
                    {activeDomain.fullProposalSummary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

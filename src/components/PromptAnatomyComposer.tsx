import React, { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  PROMPT_CLAUSES,
  buildComposedPrompt,
} from '../data/expertPromptData';

interface PromptAnatomyComposerProps {
  domainInput: string;
  goalInput: string;
  onDomainChange: (val: string) => void;
  onGoalChange: (val: string) => void;
  onReset: () => void;
}

const ACCENT_MAP = {
  cobalt: {
    border: 'border-[#1D4ED8]',
    bg: 'bg-[#F4F7FD]',
    text: 'text-[#1D4ED8]',
  },
  teal: {
    border: 'border-[#0F766E]',
    bg: 'bg-[#F2FAF9]',
    text: 'text-[#0F766E]',
  },
  amber: {
    border: 'border-[#B45309]',
    bg: 'bg-[#FDF8F2]',
    text: 'text-[#B45309]',
  },
  ink: {
    border: 'border-zinc-900',
    bg: 'bg-zinc-100',
    text: 'text-zinc-900',
  },
};

export const PromptAnatomyComposer: React.FC<PromptAnatomyComposerProps> = ({
  domainInput,
  goalInput,
  onDomainChange,
  onGoalChange,
  onReset,
}) => {
  const [activeClauseId, setActiveClauseId] = useState<string>(
    PROMPT_CLAUSES[0].id
  );
  const [copied, setCopied] = useState<boolean>(false);

  const composedText = buildComposedPrompt(domainInput, goalInput);
  const activeClause =
    PROMPT_CLAUSES.find((c) => c.id === activeClauseId) || PROMPT_CLAUSES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="composer" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Anatomy & Live Template
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            04. The Anatomy of the 2026 Expert Prompt
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Inspect the four structural clauses that dismantle novice framing bias, then tailor the live template to your own unfamiliar domain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Interactive 4-Clause Structural Anatomy */}
          <div className="lg:col-span-6 space-y-3">
            {PROMPT_CLAUSES.map((clause) => {
              const isSelected = clause.id === activeClauseId;
              const palette = ACCENT_MAP[clause.accentColor];
              return (
                <button
                  key={clause.id}
                  type="button"
                  onClick={() => setActiveClauseId(clause.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? `${palette.bg} ${palette.border} shadow-xs`
                      : 'bg-white border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-mono font-medium uppercase tracking-wide ${
                        isSelected ? palette.text : 'text-zinc-500'
                      }`}
                    >
                      Clause {clause.index} · {clause.label}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-900 leading-relaxed font-medium">
                    “{clause.clauseText}”
                  </p>
                </button>
              );
            })}

            {/* Clause Explanation Readout */}
            <div className="p-5 bg-white border border-zinc-200 rounded-xl mt-4">
              <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1">
                Why Clause {activeClause.index} Matters
              </div>
              <p className="text-sm text-zinc-800 leading-relaxed mb-3">
                {activeClause.cognitiveShift}
              </p>
              <div className="pt-3 border-t border-zinc-100 text-xs text-zinc-600">
                <span className="font-semibold text-zinc-900">
                  Failure prevented:{' '}
                </span>
                {activeClause.preventsFailure}
              </div>
            </div>
          </div>

          {/* RIGHT: Live Prompt Builder */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
              <div>
                <h3 className="font-serif text-xl font-medium text-zinc-900">
                  Tailor Your Prompt
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Fill in any unfamiliar domain and rough problem statement
                </p>
              </div>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 border border-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="composer-domain"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  Unfamiliar Domain or Skill Set
                </label>
                <input
                  id="composer-domain"
                  type="text"
                  value={domainInput}
                  onChange={(e) => onDomainChange(e.target.value)}
                  placeholder="e.g., Real Estate Valuation, UI Design, Strength Training"
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="composer-goal"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  Your Rough Goal or Dilemma (No Expertise Needed)
                </label>
                <textarea
                  id="composer-goal"
                  rows={2}
                  value={goalInput}
                  onChange={(e) => onGoalChange(e.target.value)}
                  placeholder="Describe what you're trying to solve in plain words..."
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors resize-none"
                />
              </div>
            </div>

            {/* Live Generated Prompt Output */}
            <div className="mt-6 pt-5 border-t border-zinc-100">
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <span className="text-xs font-mono uppercase tracking-wide text-zinc-500">
                  Ready-to-Use 2026 Prompt
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-zinc-900 text-white rounded-md hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 bg-[#F7F6F2] border border-zinc-200/90 rounded-lg text-xs sm:text-[13px] font-mono text-zinc-800 leading-relaxed whitespace-pre-wrap break-words">
                {composedText}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import {
  BRIDGE_SCENARIOS,
  MATH_PILLARS,
  PillarId,
} from '../data/sixMathData';

interface BridgeExplorerProps {
  onJumpToPillar: (id: PillarId) => void;
}

export const BridgeExplorer: React.FC<BridgeExplorerProps> = ({
  onJumpToPillar,
}) => {
  const [scenarioId, setScenarioId] = useState<string>(BRIDGE_SCENARIOS[0].id);

  const active =
    BRIDGE_SCENARIOS.find((s) => s.id === scenarioId) || BRIDGE_SCENARIOS[0];

  return (
    <section id="interconnections" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
              Interlocking Toolkit · Real-World Synthesis
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
              03. Why the Six Essentials Never Work Alone
            </h2>
            <p className="text-base text-zinc-600 mt-2 leading-relaxed">
              In practice, big problems combine several branches at once. Select a real challenge to trace how individual pillars lock together.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg shrink-0"
            role="tablist"
            aria-label="Select a synthesis scenario"
          >
            {BRIDGE_SCENARIOS.map((item) => {
              const isSelected = item.id === scenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setScenarioId(item.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
          {/* Active Pillar Rail */}
          <div className="pb-6 mb-6 border-b border-zinc-100">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
              <div>
                <h3 className="font-serif text-2xl font-medium text-zinc-900">
                  {active.title}
                </h3>
                <p className="text-sm text-zinc-600 mt-1">{active.context}</p>
              </div>
              <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                {active.pillarsUsed.length} of 6 Essentials Active
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {MATH_PILLARS.map((pillar) => {
                const isUsed = active.pillarsUsed.includes(pillar.id);
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => onJumpToPillar(pillar.id)}
                    className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      isUsed
                        ? 'bg-[#F4F7FD] border-[#1D4ED8] text-zinc-900'
                        : 'bg-zinc-50/70 border-zinc-200/70 text-zinc-400 hover:text-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isUsed ? 'text-[#1D4ED8] font-medium' : 'text-zinc-400'
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span className="text-[11px] font-mono">
                        {isUsed ? 'ACTIVE' : 'IDLE'}
                      </span>
                    </div>
                    <div
                      className={`text-sm font-semibold mt-1.5 ${
                        isUsed ? 'text-zinc-900' : 'text-zinc-500'
                      }`}
                    >
                      {pillar.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contribution Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-wide text-zinc-500">
                What Each Active Essential Contributes
              </div>
              <div className="divide-y divide-zinc-100">
                {active.pillarsUsed.map((pid) => {
                  const pillar = MATH_PILLARS.find((p) => p.id === pid);
                  if (!pillar) return null;
                  return (
                    <div key={pid} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-900">
                          {pillar.index}. {pillar.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => onJumpToPillar(pid)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Inspect</span>
                          <ArrowDownRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm text-zinc-700 mt-1 leading-relaxed">
                        {active.contributions[pid]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF7F5] border border-zinc-200/80">
              <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-2">
                Combined Outcome
              </div>
              <p className="font-serif text-xl text-zinc-900 leading-relaxed">
                {active.synthesisOutcome}
              </p>
              <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                Seeing how these tools interlock is what transforms memorized school chapters into creative problem-solving.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

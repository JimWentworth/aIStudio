import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMPACT_DOMAINS } from './pVsNpData';

const REDUCTION_CHAIN = [
  { id: 'sat', name: 'Boolean SAT', desc: 'Satisfying logical clauses' },
  { id: 'color', name: 'Graph 3-Coloring', desc: 'No adjacent nodes share a color' },
  { id: 'subset', name: 'Subset Sum', desc: 'Picking numbers adding to Target' },
  { id: 'tsp', name: 'Traveling Salesperson', desc: 'Shortest loop visiting all cities' },
];

export const ReductionsAndImpact: React.FC = () => {
  const [unlockedProblem, setUnlockedProblem] = useState<string | null>(null);
  const [activeDomainId, setActiveDomainId] = useState<string>(IMPACT_DOMAINS[0].id);

  const activeDomain =
    IMPACT_DOMAINS.find((d) => d.id === activeDomainId) || IMPACT_DOMAINS[0];

  return (
    <section id="impact" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            NP-Completeness &amp; Real-World Stakes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            04. Reductions &amp; What Changes If P = NP
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Thousands of seemingly unrelated puzzles translate into one another in polynomial time. Solve any single NP-Complete domino fast, and every problem in NP falls with it.
          </p>
        </div>

        <div className="space-y-8">
          {/* Domino Reduction Strip */}
          <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
              <div>
                <h3 className="font-serif text-xl font-medium text-zinc-900">
                  Polynomial-Time Reductions (The Domino Effect)
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Click any NP-Complete problem to simulate discovering a polynomial-time solver for it
                </p>
              </div>
              {unlockedProblem && (
                <button
                  type="button"
                  onClick={() => setUnlockedProblem(null)}
                  className="text-xs font-medium text-zinc-600 hover:text-zinc-900 underline cursor-pointer"
                >
                  Reset dominoes
                </button>
              )}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {REDUCTION_CHAIN.map((item, idx) => {
                const isCollapsed = unlockedProblem !== null;
                const isSource = unlockedProblem === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setUnlockedProblem(item.id)}
                    className={`text-left p-4 rounded-lg border transition-all cursor-pointer ${
                      isSource
                        ? 'bg-[#1D4ED8] border-[#1E40AF] text-white'
                        : isCollapsed
                          ? 'bg-[#F4F7FD] border-[#1D4ED8] text-zinc-900'
                          : 'bg-white border-zinc-200 hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono text-[11px] ${
                          isSource
                            ? 'text-blue-100'
                            : isCollapsed
                              ? 'text-[#1D4ED8]'
                              : 'text-zinc-400'
                        }`}
                      >
                        {isCollapsed ? 'NOW IN P' : 'NP-COMPLETE'}
                      </span>
                      {idx < REDUCTION_CHAIN.length - 1 && (
                        <ArrowRight
                          className={`w-3.5 h-3.5 ${
                            isSource ? 'text-blue-100' : 'text-zinc-300'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="text-sm font-semibold">{item.name}</div>
                    <p
                      className={`text-xs mt-1 ${
                        isSource ? 'text-blue-100' : 'text-zinc-500'
                      }`}
                    >
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-zinc-600 mt-4 pt-4 border-t border-zinc-100">
              {unlockedProblem
                ? `Because every NP problem reduces to ${REDUCTION_CHAIN.find((r) => r.id === unlockedProblem)?.name} in polynomial time, solving that one node fast turns all four—and every problem in NP—polynomial.`
                : 'Today, none of these four have a known polynomial solver. Click any card to see how Cook-Levin reductions link their fates.'}
            </p>
          </div>

          {/* World Impact Matrix */}
          <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-100">
              <h3 className="font-serif text-xl font-medium text-zinc-900">
                Real-World Consequences
              </h3>
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                role="tablist"
                aria-label="Select impact domain"
              >
                {IMPACT_DOMAINS.map((dom) => (
                  <button
                    key={dom.id}
                    type="button"
                    role="tab"
                    aria-selected={dom.id === activeDomainId}
                    onClick={() => setActiveDomainId(dom.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      dom.id === activeDomainId
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {dom.title.split(' & ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-lg bg-[#F7F6F2] border border-zinc-200/80">
                <div className="text-xs font-mono uppercase text-zinc-500 mb-2">
                  Our World Today (Presumed P ≠ NP)
                </div>
                <p className="text-sm text-zinc-800 leading-relaxed">
                  {activeDomain.todayStatus}
                </p>
              </div>
              <div className="p-5 rounded-lg bg-[#FAF7F5] border border-orange-200/80">
                <div className="text-xs font-mono uppercase text-[#C2410C] mb-2">
                  If P = NP Were Proven Practically
                </div>
                <p className="text-sm text-zinc-900 leading-relaxed font-medium">
                  {activeDomain.ifPEqualsNP}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

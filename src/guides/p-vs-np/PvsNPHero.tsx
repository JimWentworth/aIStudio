import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  COMPLEXITY_CLASSES,
  ComplexityClassId,
  CORE_THESIS_CARDS,
  YOUTUBE_EMBED_URL,
  YOUTUBE_WATCH_URL,
} from './pVsNpData';

type WorldHypothesis = 'neq' | 'eq';

export const PvsNPHero: React.FC = () => {
  const [hypothesis, setHypothesis] = useState<WorldHypothesis>('neq');
  const [selectedClass, setSelectedClass] = useState<ComplexityClassId>('np-complete');

  const activeSpec =
    COMPLEXITY_CLASSES.find((c) => c.id === selectedClass) || COMPLEXITY_CLASSES[0];

  return (
    <section id="universe" className="pt-10 pb-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-3">
            Commingled Bits · Computational Complexity
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 leading-[1.12] mb-4">
            Is finding a solution always harder than checking whether one works?
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            That question—whether <strong>P = NP</strong> or <strong>P ≠ NP</strong>—sits at the center of computer science, shaping everything from internet encryption to how fast we can optimize routes, fold proteins, or discover proofs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT STAGE: Interactive Complexity Universe Euler Diagram */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-xl font-medium text-zinc-900">
                    01. The Complexity Landscape
                  </h2>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    Toggle hypotheses or click a region to inspect what belongs inside.
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                  role="group"
                  aria-label="Toggle P vs NP hypothesis"
                >
                  <button
                    type="button"
                    onClick={() => setHypothesis('neq')}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      hypothesis === 'neq'
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    If P ≠ NP
                  </button>
                  <button
                    type="button"
                    onClick={() => setHypothesis('eq')}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      hypothesis === 'eq'
                        ? 'bg-white text-[#C2410C] shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    If P = NP
                  </button>
                </div>
              </div>

              <div className="mt-4">
                {hypothesis === 'neq' ? (
                  <svg
                    viewBox="0 0 540 310"
                    className="w-full h-auto select-none"
                    role="img"
                    aria-label="Euler diagram of P, NP, NP-Complete, and NP-Hard assuming P does not equal NP"
                  >
                    {/* NP-Hard upper zone */}
                    <g
                      onClick={() => setSelectedClass('np-hard')}
                      className="cursor-pointer"
                    >
                      <rect
                        x="70"
                        y="18"
                        width="400"
                        height="136"
                        rx="68"
                        fill={selectedClass === 'np-hard' ? '#FAF7F5' : '#FAFAFA'}
                        stroke={selectedClass === 'np-hard' ? '#C2410C' : '#D4D4D8'}
                        strokeWidth={selectedClass === 'np-hard' ? 2.5 : 1.5}
                      />
                      <text x="270" y="50" textAnchor="middle" className="fill-zinc-800 text-xs font-mono font-semibold">
                        NP-Hard (Halting, Optimal n×n Chess)
                      </text>
                    </g>

                    {/* NP ellipse */}
                    <g
                      onClick={() => setSelectedClass('np')}
                      className="cursor-pointer"
                    >
                      <ellipse
                        cx="270"
                        cy="192"
                        rx="200"
                        ry="102"
                        fill={selectedClass === 'np' ? '#F2FAF9' : '#FFFFFF'}
                        stroke={selectedClass === 'np' ? '#0F766E' : '#A1A1AA'}
                        strokeWidth={selectedClass === 'np' ? 2.5 : 1.75}
                      />
                      <text x="115" y="196" className="fill-[#0F766E] text-xs font-mono font-semibold">
                        NP
                      </text>
                    </g>

                    {/* NP-Complete intersection band */}
                    <g
                      onClick={() => setSelectedClass('np-complete')}
                      className="cursor-pointer"
                    >
                      <ellipse
                        cx="270"
                        cy="126"
                        rx="128"
                        ry="32"
                        fill={selectedClass === 'np-complete' ? '#FFEDD5' : '#FFF7ED'}
                        stroke="#C2410C"
                        strokeWidth={selectedClass === 'np-complete' ? 2.5 : 1.5}
                      />
                      <text x="270" y="130" textAnchor="middle" className="fill-[#9A3412] text-xs font-mono font-semibold">
                        NP-Complete (SAT, TSP, Subset Sum)
                      </text>
                    </g>

                    {/* P circle inside NP */}
                    <g
                      onClick={() => setSelectedClass('p')}
                      className="cursor-pointer"
                    >
                      <ellipse
                        cx="270"
                        cy="236"
                        rx="105"
                        ry="42"
                        fill={selectedClass === 'p' ? '#DBEAFE' : '#F4F7FD'}
                        stroke="#1D4ED8"
                        strokeWidth={selectedClass === 'p' ? 2.5 : 1.75}
                      />
                      <text x="270" y="234" textAnchor="middle" className="fill-[#1E40AF] text-sm font-mono font-semibold">
                        P
                      </text>
                      <text x="270" y="250" textAnchor="middle" className="fill-zinc-600 text-[10px]">
                        Sorting, Shortest Path
                      </text>
                    </g>
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 540 310"
                    className="w-full h-auto select-none"
                    role="img"
                    aria-label="Collapsed Euler diagram assuming P equals NP"
                  >
                    <g
                      onClick={() => setSelectedClass('np-hard')}
                      className="cursor-pointer"
                    >
                      <rect
                        x="70"
                        y="22"
                        width="400"
                        height="160"
                        rx="76"
                        fill={selectedClass === 'np-hard' ? '#FAF7F5' : '#FAFAFA'}
                        stroke={selectedClass === 'np-hard' ? '#C2410C' : '#D4D4D8'}
                        strokeWidth={selectedClass === 'np-hard' ? 2.5 : 1.5}
                      />
                      <text x="270" y="56" textAnchor="middle" className="fill-zinc-800 text-xs font-mono font-semibold">
                        NP-Hard (Beyond NP: e.g., Undecidable Problems)
                      </text>
                    </g>

                    <g
                      onClick={() => setSelectedClass('np-complete')}
                      className="cursor-pointer"
                    >
                      <ellipse
                        cx="270"
                        cy="202"
                        rx="192"
                        ry="86"
                        fill="#DBEAFE"
                        stroke="#1D4ED8"
                        strokeWidth="2.5"
                      />
                      <text x="270" y="192" textAnchor="middle" className="fill-[#1E40AF] text-base font-mono font-semibold">
                        P = NP = NP-Complete
                      </text>
                      <text x="270" y="214" textAnchor="middle" className="fill-zinc-700 text-xs">
                        Every verifiable puzzle collapses into polynomial solvability
                      </text>
                    </g>
                  </svg>
                )}
              </div>
            </div>

            {/* Selected Class Detail Readout */}
            <div className="mt-4 pt-5 border-t border-zinc-100">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-sm font-semibold text-[#1D4ED8]">
                    {activeSpec.label}
                  </span>
                  <span className="font-serif text-lg font-medium text-zinc-900">
                    — {activeSpec.formalName}
                  </span>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {activeSpec.timeBehavior}
                </span>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed mb-3">
                {activeSpec.summary}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
                <span className="font-medium text-zinc-700">Examples:</span>
                {activeSpec.examples.map((ex, i) => (
                  <span key={i}>· {ex}</span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT STAGE: Embedded Commingled Bits Video + Core Thesis */}
          <div
            id="lecture-video"
            className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-lg font-medium text-zinc-900">
                    Source Video: p vs np
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Commingled Bits (@CommingledBits)
                  </p>
                </div>
                <a
                  href={YOUTUBE_WATCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-900 border border-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 aspect-video w-full bg-zinc-950 rounded-lg overflow-hidden border border-zinc-200">
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title="p vs np — Commingled Bits"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="mt-5 divide-y divide-zinc-100">
              {CORE_THESIS_CARDS.map((card) => (
                <div key={card.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    {card.label}
                  </div>
                  <div className="text-sm font-semibold text-zinc-900 mt-0.5">
                    {card.title}
                  </div>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    {card.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

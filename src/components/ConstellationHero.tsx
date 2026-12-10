import React from 'react';
import { ArrowDownRight, ExternalLink } from 'lucide-react';
import {
  MATH_PILLARS,
  PillarId,
  TALK_HIGHLIGHTS,
  YOUTUBE_EMBED_URL,
  YOUTUBE_WATCH_URL,
} from '../data/sixMathData';

interface ConstellationHeroProps {
  selectedPillar: PillarId;
  onSelectPillar: (id: PillarId) => void;
  onOpenInSandbox: (id: PillarId) => void;
}

export const ConstellationHero: React.FC<ConstellationHeroProps> = ({
  selectedPillar,
  onSelectPillar,
  onOpenInSandbox,
}) => {
  const active =
    MATH_PILLARS.find((p) => p.id === selectedPillar) || MATH_PILLARS[0];

  // Build unique undirected edge pairs for the constellation SVG
  const edges: Array<[typeof active, typeof active]> = [];
  const seen = new Set<string>();
  for (const p of MATH_PILLARS) {
    for (const targetId of p.connectedTo) {
      const key = [p.id, targetId].sort().join('--');
      if (seen.has(key)) continue;
      seen.add(key);
      const target = MATH_PILLARS.find((x) => x.id === targetId);
      if (target) edges.push([p, target]);
    }
  }

  return (
    <section id="pillars" className="pt-10 pb-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Editorial Hero Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-3">
            Harvard Science Book Talks · Terence Tao &amp; Lauren K. Williams
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 leading-[1.12] mb-4">
            Six foundational lenses for reasoning beyond direct human senses.
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            In <em>Six Math Essentials</em>, Fields Medalist Terence Tao reframes mathematics not as intimidating symbol-pushing, but as six interconnected mental tools—and explores how AI transforms mathematical discovery into Math 2.0.
          </p>
        </div>

        {/* Two-Zone Split: Interactive Constellation (7 cols) + Embedded Talk (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Interactive 6-Pillar Constellation */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-xl font-medium text-zinc-900">
                    01. The Six-Pillar Constellation
                  </h2>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    Click any node to inspect how the six branches reinforce each other.
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {active.index} / 06 Selected
                </span>
              </div>

              {/* SVG Constellation Map */}
              <div className="mt-4">
                <svg
                  viewBox="0 0 520 370"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Interactive network diagram of Terence Tao's Six Math Essentials"
                >
                  {/* Subtle guide ring */}
                  <circle
                    cx="260"
                    cy="185"
                    r="134"
                    fill="none"
                    stroke="#F4F4F5"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Connecting Edges */}
                  {edges.map(([a, b]) => {
                    const isHighlighted =
                      a.id === selectedPillar || b.id === selectedPillar;
                    return (
                      <line
                        key={`${a.id}-${b.id}`}
                        x1={a.cx}
                        y1={a.cy}
                        x2={b.cx}
                        y2={b.cy}
                        stroke={isHighlighted ? '#1D4ED8' : '#E4E4E7'}
                        strokeWidth={isHighlighted ? 2.25 : 1.25}
                        strokeOpacity={isHighlighted ? 0.85 : 0.75}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {MATH_PILLARS.map((pillar) => {
                    const isSelected = pillar.id === selectedPillar;
                    const isNeighbor = active.connectedTo.includes(pillar.id);

                    return (
                      <g
                        key={pillar.id}
                        onClick={() => onSelectPillar(pillar.id)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${pillar.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectPillar(pillar.id);
                          }
                        }}
                      >
                        <circle
                          cx={pillar.cx}
                          cy={pillar.cy}
                          r={isSelected ? 32 : 26}
                          fill={
                            isSelected
                              ? '#1D4ED8'
                              : isNeighbor
                                ? '#F4F7FD'
                                : '#FFFFFF'
                          }
                          stroke={
                            isSelected
                              ? '#1E40AF'
                              : isNeighbor
                                ? '#1D4ED8'
                                : '#D4D4D8'
                          }
                          strokeWidth={isSelected ? 2.5 : 1.5}
                        />
                        <text
                          x={pillar.cx}
                          y={pillar.cy - 3}
                          textAnchor="middle"
                          className={`text-[10px] font-mono tabular-nums ${
                            isSelected
                              ? 'fill-blue-100'
                              : isNeighbor
                                ? 'fill-[#1D4ED8]'
                                : 'fill-zinc-400'
                          }`}
                        >
                          {pillar.index}
                        </text>
                        <text
                          x={pillar.cx}
                          y={pillar.cy + 11}
                          textAnchor="middle"
                          className={`text-[11px] font-semibold ${
                            isSelected ? 'fill-white' : 'fill-zinc-900'
                          }`}
                        >
                          {pillar.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Active Node Detail Readout */}
            <div className="mt-4 pt-5 border-t border-zinc-100">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                <div>
                  <span className="font-mono text-xs text-[#1D4ED8] mr-2 tabular-nums">
                    {active.index}
                  </span>
                  <span className="font-serif text-xl font-medium text-zinc-900">
                    {active.name}
                  </span>
                  <span className="text-sm text-zinc-500 ml-2">
                    — {active.tagline}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInSandbox(active.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Try in Interactive Sandbox</span>
                  <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">
                {active.coreIdea}
              </p>
              <p className="text-xs text-zinc-500 mt-2">
                <span className="font-medium text-zinc-700">
                  How it connects:{' '}
                </span>
                {active.bridgeNote}
              </p>
            </div>
          </div>

          {/* RIGHT: Embedded Harvard Science Book Talk + Key Themes */}
          <div
            id="talk-video"
            className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-lg font-medium text-zinc-900">
                    Harvard Science Book Talk
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Terence Tao · Nov 2026 Lecture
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

              {/* 16:9 Responsive YouTube Embed */}
              <div className="mt-4 aspect-video w-full bg-zinc-950 rounded-lg overflow-hidden border border-zinc-200">
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title="Terence Tao, Six Math Essentials — Harvard Science Book Talks"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Key Lecture Arcs */}
            <div className="mt-5 divide-y divide-zinc-100">
              {TALK_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    {item.label}
                  </div>
                  <div className="text-sm font-semibold text-zinc-900 mt-0.5">
                    {item.title}
                  </div>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    {item.summary}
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

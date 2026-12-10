import React, { useState } from 'react';
import { ACTIVATIONS, ActivationId } from './deepLearningData';

type BoundaryMode = 'linear' | 'nonlinear';

// Deterministic ring dataset: inner cluster vs outer ring
const RING_POINTS = Array.from({ length: 36 }, (_, idx) => {
  const isInner = idx < 18;
  const angle = ((idx % 18) / 18) * Math.PI * 2 + (isInner ? 0.12 : 0.28);
  const r = isInner ? 36 + (idx % 3) * 8 : 88 + (idx % 3) * 10;
  return {
    id: idx,
    cx: 150 + r * Math.cos(angle),
    cy: 135 + r * Math.sin(angle),
    isInner,
  };
});

export const ActivationBoundary: React.FC = () => {
  const [boundaryMode, setBoundaryMode] = useState<BoundaryMode>('nonlinear');
  const [selectedActId, setSelectedActId] = useState<ActivationId>('relu');

  const activeAct = ACTIVATIONS.find((a) => a.id === selectedActId) || ACTIVATIONS[2];

  // Plot activation curve across z in [-4, 4]
  const buildCurvePath = (fn: (z: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const z = -4 + (i / 40) * 8;
      const val = fn(z);
      const px = 42 + (i / 40) * 436;
      const clampedVal = Math.max(-1.2, Math.min(4.0, val));
      // Normalize y onto [24..190]
      const yMin = selectedActId === 'tanh' ? -1.2 : -0.3;
      const yMax = selectedActId === 'relu' ? 4.0 : 1.2;
      const py = 190 - ((clampedVal - yMin) / (yMax - yMin)) * 162;
      pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <section id="activations" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Why Non-Linearity Matters
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            02. Activation Functions &amp; Bending Decision Space
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Without non-linear activations, any stack of neural layers collapses into a single straight line. Non-linear functions let deep networks wrap around complex boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Linear vs Non-Linear Decision Boundary */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-zinc-100">
                <h3 className="font-serif text-lg font-medium text-zinc-900">
                  Separating Curved Data
                </h3>
                <div
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                  role="group"
                  aria-label="Decision boundary type"
                >
                  <button
                    type="button"
                    onClick={() => setBoundaryMode('linear')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      boundaryMode === 'linear'
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    Linear Only
                  </button>
                  <button
                    type="button"
                    onClick={() => setBoundaryMode('nonlinear')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      boundaryMode === 'nonlinear'
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    Hidden + ReLU
                  </button>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <svg
                  viewBox="0 0 300 265"
                  className="w-full max-w-[320px] h-auto select-none"
                  role="img"
                  aria-label="Comparison of linear vs non-linear neural network decision boundary"
                >
                  <rect x="16" y="14" width="268" height="238" rx="8" fill="#FAFAFA" stroke="#E4E4E7" />

                  {boundaryMode === 'linear' ? (
                    <g>
                      <line
                        x1="36"
                        y1="230"
                        x2="264"
                        y2="36"
                        stroke="#C2410C"
                        strokeWidth="2.5"
                        strokeDasharray="6 4"
                      />
                      <text x="150" y="244" textAnchor="middle" className="fill-[#C2410C] text-[10px] font-medium">
                        Straight line cannot isolate the inner ring (50% accuracy)
                      </text>
                    </g>
                  ) : (
                    <g>
                      <circle
                        cx="150"
                        cy="135"
                        r="64"
                        fill="rgba(29, 78, 216, 0.08)"
                        stroke="#1D4ED8"
                        strokeWidth="2.5"
                      />
                      <text x="150" y="244" textAnchor="middle" className="fill-[#1D4ED8] text-[10px] font-medium">
                        Non-linear hidden layer wraps cleanly around class A
                      </text>
                    </g>
                  )}

                  {RING_POINTS.map((pt) => (
                    <circle
                      key={pt.id}
                      cx={pt.cx}
                      cy={pt.cy}
                      r="5"
                      fill={pt.isInner ? '#1D4ED8' : '#C2410C'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  ))}
                </svg>
              </div>
            </div>

            <p className="text-xs text-zinc-600 mt-3 pt-3 border-t border-zinc-100 leading-relaxed">
              Blue points sit inside the inner core; orange points form the outer ring. Only non-linear activations let hidden layers fold space to separate them.
            </p>
          </div>

          {/* RIGHT: Activation Curve Comparison */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h3 className="font-serif text-lg font-medium text-zinc-900">
                    Common Activation Curves
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Inspect output range and gradient behavior
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                  role="tablist"
                  aria-label="Inspect activation function"
                >
                  {ACTIVATIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedActId === item.id}
                      onClick={() => setSelectedActId(item.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedActId === item.id
                          ? 'bg-white text-zinc-900 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <svg
                  viewBox="0 0 520 220"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label={`${activeAct.name} activation function curve`}
                >
                  {/* Vertical zero axis */}
                  <line x1="260" y1="20" x2="260" y2="195" stroke="#E4E4E7" strokeWidth="1.25" />
                  {/* Horizontal zero line */}
                  <line
                    x1="42"
                    y1={selectedActId === 'tanh' ? 109 : 170}
                    x2="478"
                    y2={selectedActId === 'tanh' ? 109 : 170}
                    stroke="#E4E4E7"
                    strokeWidth="1.25"
                  />

                  <path
                    d={buildCurvePath(activeAct.fn)}
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <text x="42" y="212" className="fill-zinc-400 text-[10px] font-mono">
                    z = −4
                  </text>
                  <text x="260" y="212" textAnchor="middle" className="fill-zinc-500 text-[10px] font-mono">
                    z = 0
                  </text>
                  <text x="478" y="212" textAnchor="end" className="fill-zinc-400 text-[10px] font-mono">
                    z = +4
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <div className="font-mono uppercase text-zinc-400 mb-1">Formula &amp; Range</div>
                <div className="font-mono text-zinc-900 font-medium">{activeAct.formula}</div>
                <div className="font-mono text-zinc-500 mt-0.5">Range: {activeAct.range}</div>
              </div>
              <div>
                <div className="font-mono uppercase text-[#0F766E] mb-1">Why Use It</div>
                <p className="text-zinc-700 leading-relaxed">{activeAct.strength}</p>
              </div>
              <div>
                <div className="font-mono uppercase text-[#C2410C] mb-1">Trade-off</div>
                <p className="text-zinc-700 leading-relaxed">{activeAct.caution}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

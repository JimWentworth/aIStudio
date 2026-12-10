import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MATH_ERA_SHIFTS } from '../data/sixMathData';

export const MathTwoVisualizer: React.FC = () => {
  // 0 = Historical Proof Scarcity (Math 1.0), 100 = AI Proof Abundance (Math 2.0)
  const [aiIntensity, setAiIntensity] = useState<number>(75);

  // Effort allocation model across 3 human activities (sums to 100%)
  const manualGrinding = Math.round(70 - 0.56 * aiIntensity);
  const formalChecking = Math.round(8 + 0.24 * aiIntensity);
  const framingAndMeaning = 100 - manualGrinding - formalChecking;

  // Curve data for Proof Volume vs. Human Digestion Capacity
  const padL = 52;
  const padR = 24;
  const padT = 24;
  const padB = 42;
  const plotW = 520 - padL - padR;
  const plotH = 250 - padT - padB;

  const toX = (t: number) => padL + (t / 100) * plotW;
  const toY = (v: number) => padT + ((100 - v) / 100) * plotH;

  const supplyFn = (t: number) => 12 + 0.0085 * t * t;
  const capacityFn = () => 38;

  const supplyPath = (() => {
    const pts: string[] = [];
    for (let t = 0; t <= 100; t += 4) {
      pts.push(
        `${t === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(Math.min(98, supplyFn(t))).toFixed(1)}`
      );
    }
    return pts.join(' ');
  })();

  const currentSupply = Math.min(98, Math.round(supplyFn(aiIntensity)));
  const isAbundanceEra = currentSupply > capacityFn();

  return (
    <section id="math-two" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            The Harvard Talk’s Closing Thesis · AI &amp; Mathematics
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            04. From Proof Scarcity to Math 2.0
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            When AI makes candidate proofs abundant rather than scarce, the bottleneck shifts from generating derivations to verifying logic and interpreting human meaning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Interactive Scarcity -> Abundance Curve & Effort Shift */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h3 className="font-serif text-xl font-medium text-zinc-900">
                    The Proof Bottleneck Shift
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Slide from manual era to frontier AI-assisted discovery
                  </p>
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                    isAbundanceEra ? 'text-[#1D4ED8]' : 'text-[#C2410C]'
                  }`}
                >
                  {isAbundanceEra ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Proof Abundance</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Proof Scarcity</span>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <svg
                  viewBox="0 0 520 250"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Graph showing candidate proof volume overtaking human reading capacity as AI scales"
                >
                  {[0, 50, 100].map((v) => (
                    <line
                      key={v}
                      x1={padL}
                      y1={toY(v)}
                      x2={520 - padR}
                      y2={toY(v)}
                      stroke="#F4F4F5"
                    />
                  ))}
                  <line
                    x1={padL}
                    y1={padT}
                    x2={padL}
                    y2={250 - padB}
                    stroke="#D4D4D8"
                  />
                  <line
                    x1={padL}
                    y1={250 - padB}
                    x2={520 - padR}
                    y2={250 - padB}
                    stroke="#D4D4D8"
                  />

                  {/* Human Digestion Capacity Ceiling */}
                  <line
                    x1={padL}
                    y1={toY(capacityFn())}
                    x2={520 - padR}
                    y2={toY(capacityFn())}
                    stroke="#0F766E"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <text
                    x={padL + 8}
                    y={toY(capacityFn()) - 7}
                    className="fill-[#0F766E] text-[10px] font-medium"
                  >
                    Human Manual Reading &amp; Checking Limit
                  </text>

                  {/* Candidate Proof Supply Curve */}
                  <path
                    d={supplyPath}
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="2.75"
                  />
                  <text
                    x={toX(66)}
                    y={toY(78)}
                    className="fill-[#1D4ED8] text-[10px] font-semibold"
                  >
                    Candidate Proofs Generated
                  </text>

                  {/* Active Crosshair */}
                  <line
                    x1={toX(aiIntensity)}
                    y1={padT}
                    x2={toX(aiIntensity)}
                    y2={250 - padB}
                    stroke="#18181B"
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx={toX(aiIntensity)}
                    cy={toY(currentSupply)}
                    r="6"
                    fill="#1D4ED8"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />

                  <text
                    x={padL + plotW / 2}
                    y={236}
                    textAnchor="middle"
                    className="fill-zinc-500 text-[11px]"
                  >
                    Math 1.0 (Manual Era) ──────────→ Math 2.0 (AI Era)
                  </text>
                </svg>
              </div>
            </div>

            {/* Slider + Reallocated Human Effort Bar */}
            <div className="mt-4 pt-4 border-t border-zinc-100 space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="ai-era-slider" className="font-medium text-zinc-800">
                    AI Proof-Generation Capability
                  </label>
                  <span className="font-mono text-zinc-900 tabular-nums">
                    {aiIntensity}% · {isAbundanceEra ? 'Math 2.0 Regime' : 'Math 1.0 Regime'}
                  </span>
                </div>
                <input
                  id="ai-era-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={aiIntensity}
                  onChange={(e) => setAiIntensity(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              <div>
                <div className="text-xs font-medium text-zinc-700 mb-2">
                  Where Human Mathematicians Spend Time
                </div>
                <div className="h-3 w-full rounded-full overflow-hidden flex bg-zinc-100">
                  <div
                    style={{ width: `${manualGrinding}%` }}
                    className="bg-[#C2410C] transition-all"
                    title={`Manual Derivation: ${manualGrinding}%`}
                  />
                  <div
                    style={{ width: `${formalChecking}%` }}
                    className="bg-[#0F766E] transition-all"
                    title={`Formal Proof Checking (Lean): ${formalChecking}%`}
                  />
                  <div
                    style={{ width: `${framingAndMeaning}%` }}
                    className="bg-[#1D4ED8] transition-all"
                    title={`Framing & Interpretation: ${framingAndMeaning}%`}
                  />
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-[#C2410C] font-medium block">
                      Derivation Grinding
                    </span>
                    <span className="font-mono text-zinc-900 tabular-nums">
                      {manualGrinding}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[#0F766E] font-medium block">
                      Formal Verification
                    </span>
                    <span className="font-mono text-zinc-900 tabular-nums">
                      {formalChecking}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[#1D4ED8] font-medium block">
                      Framing &amp; Meaning
                    </span>
                    <span className="font-mono text-zinc-900 tabular-nums">
                      {framingAndMeaning}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Structured Math 1.0 vs Math 2.0 Shift Matrix */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="pb-4 border-b border-zinc-100">
                <h3 className="font-serif text-xl font-medium text-zinc-900">
                  How Mathematical Practice Evolves
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Four structural shifts highlighted in Tao’s Harvard presentation
                </p>
              </div>

              <div className="mt-4 divide-y divide-zinc-100">
                {MATH_ERA_SHIFTS.map((row) => (
                  <div key={row.dimension} className="py-4 first:pt-1 last:pb-1">
                    <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-2">
                      {row.dimension}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-[#FAF7F5] border border-zinc-200/70">
                        <div className="text-[11px] font-mono text-[#C2410C] mb-1">
                          MATH 1.0
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                          {row.math1}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#F4F7FD] border border-blue-200/70">
                        <div className="text-[11px] font-mono text-[#1D4ED8] mb-1">
                          MATH 2.0
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-900 leading-relaxed">
                          {row.math2}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';

function formatDuration(ops: number): string {
  // Assume 1 billion (1e9) operations per second
  const seconds = ops / 1e9;
  if (seconds < 1e-6) return `${(seconds * 1e9).toFixed(0)} ns`;
  if (seconds < 1e-3) return `${(seconds * 1e6).toFixed(1)} µs`;
  if (seconds < 1) return `${(seconds * 1e3).toFixed(1)} ms`;
  if (seconds < 60) return `${seconds.toFixed(1)} sec`;
  if (seconds < 3600) return `${(seconds / 60).toFixed(1)} min`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(1)} hrs`;
  if (seconds < 31536000) return `${(seconds / 86400).toFixed(1)} days`;
  const years = seconds / 31536000;
  if (years < 1000) return `${years.toFixed(0)} yrs`;
  return `${years.toExponential(1)} yrs`;
}

export const ScalingCliffChart: React.FC = () => {
  const [n, setN] = useState<number>(28);

  const polyOps = n * n;
  const expOps = Math.pow(2, n);

  // Log-scaled SVG chart across n = 4..45 so both curves are readable together
  const padL = 56;
  const padR = 24;
  const padT = 24;
  const padB = 42;
  const plotW = 540 - padL - padR;
  const plotH = 240 - padT - padB;

  const maxLog = 14; // log10(2^45) ~ 13.55
  const toX = (valN: number) => padL + ((valN - 4) / (45 - 4)) * plotW;
  const toY = (ops: number) => {
    const lg = Math.min(maxLog, Math.max(0, Math.log10(Math.max(1, ops))));
    return padT + ((maxLog - lg) / maxLog) * plotH;
  };

  const buildPath = (fn: (k: number) => number) => {
    const pts: string[] = [];
    for (let k = 4; k <= 45; k += 1) {
      pts.push(`${k === 4 ? 'M' : 'L'}${toX(k).toFixed(1)},${toY(fn(k)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <section id="scaling" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Why “Polynomial” Is the Boundary of Practicality
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            03. The Polynomial vs. Exponential Cliff
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Small inputs fool us into thinking brute force is fine. Drag the problem size upward to watch exponential search explode past human timescales (log₁₀ scale below).
          </p>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 540 240"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Logarithmic comparison of polynomial n squared vs exponential 2 to the n operations"
            >
              {[0, 3, 6, 9, 12].map((lg) => {
                const y = padT + ((maxLog - lg) / maxLog) * plotH;
                return (
                  <g key={lg}>
                    <line x1={padL} y1={y} x2={540 - padR} y2={y} stroke="#F4F4F5" />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-zinc-400 text-[10px] font-mono tabular-nums"
                    >
                      10^{lg}
                    </text>
                  </g>
                );
              })}

              <line x1={padL} y1={padT} x2={padL} y2={240 - padB} stroke="#D4D4D8" />
              <line x1={padL} y1={240 - padB} x2={540 - padR} y2={240 - padB} stroke="#D4D4D8" />

              {/* 1 billion ops/sec (10^9) reference line */}
              <line
                x1={padL}
                y1={toY(1e9)}
                x2={540 - padR}
                y2={toY(1e9)}
                stroke="#0F766E"
                strokeDasharray="4 4"
              />
              <text x={padL + 8} y={toY(1e9) - 6} className="fill-[#0F766E] text-[10px] font-mono">
                1 Second on 1 GHz CPU (10⁹ ops)
              </text>

              <path d={buildPath((k) => k * k)} fill="none" stroke="#1D4ED8" strokeWidth="2.75" />
              <path d={buildPath((k) => Math.pow(2, k))} fill="none" stroke="#C2410C" strokeWidth="2.75" />

              <text x={toX(37)} y={toY(37 * 37) - 10} className="fill-[#1D4ED8] text-[11px] font-semibold">
                P: n²
              </text>
              <text x={toX(27)} y={toY(Math.pow(2, 27)) - 10} className="fill-[#C2410C] text-[11px] font-semibold">
                NP Search: 2ⁿ
              </text>

              <line
                x1={toX(n)}
                y1={padT}
                x2={toX(n)}
                y2={240 - padB}
                stroke="#18181B"
                strokeDasharray="2 3"
              />
              <circle cx={toX(n)} cy={toY(polyOps)} r="5.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx={toX(n)} cy={toY(expOps)} r="5.5" fill="#C2410C" stroke="#FFFFFF" strokeWidth="2" />

              <text x={padL + plotW / 2} y={228} textAnchor="middle" className="fill-zinc-500 text-[11px]">
                Input Size (n = 4 → 45 items)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-5 lg:border-l lg:border-zinc-100 lg:pl-7">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="scale-n" className="font-medium text-zinc-800">
                  Input Size (n)
                </label>
                <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                  n = {n}
                </span>
              </div>
              <input
                id="scale-n"
                type="range"
                min={4}
                max={45}
                step={1}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="w-full precision-slider"
              />
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-[#F4F7FD] border border-blue-200/70">
                <div className="flex items-center justify-between text-xs font-mono text-[#1D4ED8]">
                  <span>POLYNOMIAL (n²)</span>
                  <span className="tabular-nums">{formatDuration(polyOps)}</span>
                </div>
                <div className="font-mono text-lg font-semibold text-zinc-900 mt-1 tabular-nums">
                  {polyOps.toLocaleString()} steps
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF7F5] border border-orange-200/70">
                <div className="flex items-center justify-between text-xs font-mono text-[#C2410C]">
                  <span>EXPONENTIAL (2ⁿ)</span>
                  <span className="tabular-nums">{formatDuration(expOps)}</span>
                </div>
                <div className="font-mono text-lg font-semibold text-zinc-900 mt-1 tabular-nums">
                  {expOps.toLocaleString()} steps
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed">
              Every extra item (+1 to n) adds a tiny bump to n², but completely doubles 2ⁿ.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

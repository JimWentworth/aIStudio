import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Play, RotateCcw, StepForward } from 'lucide-react';

// Smooth non-convex 1D loss surface with a shallow local dip + deeper global valley
function lossFn(w: number): number {
  return 0.14 * (w * w) - 0.18 * w + 0.55 * Math.cos(1.85 * w) + 0.72;
}

function lossGrad(w: number): number {
  return 0.28 * w - 0.18 - 0.55 * 1.85 * Math.sin(1.85 * w);
}

export const GradientDescentLab: React.FC = () => {
  const [learningRate, setLearningRate] = useState<number>(0.22);
  const [startW, setStartW] = useState<number>(-2.4);
  const [trajectory, setTrajectory] = useState<number[]>([-2.4]);

  const currentW = trajectory[trajectory.length - 1];
  const currentLoss = lossFn(currentW);
  const currentGrad = lossGrad(currentW);

  const stepOnce = () => {
    setTrajectory((prev) => {
      const last = prev[prev.length - 1];
      const next = Math.max(-3.1, Math.min(3.1, last - learningRate * lossGrad(last)));
      return [...prev, next];
    });
  };

  const runTenSteps = () => {
    setTrajectory((prev) => {
      const nextList = [...prev];
      let cur = nextList[nextList.length - 1];
      for (let i = 0; i < 10; i++) {
        cur = Math.max(-3.1, Math.min(3.1, cur - learningRate * lossGrad(cur)));
        nextList.push(cur);
      }
      return nextList;
    });
  };

  const resetTrace = (newStart = startW) => {
    setTrajectory([newStart]);
  };

  // Plot coordinates inside 560x260 SVG
  const padL = 52;
  const padR = 24;
  const padT = 24;
  const padB = 42;
  const plotW = 560 - padL - padR;
  const plotH = 260 - padT - padB;

  const toX = (w: number) => padL + ((w + 3.2) / 6.4) * plotW;
  const toY = (l: number) => padT + ((2.6 - Math.min(2.6, Math.max(0, l))) / 2.6) * plotH;

  const lossCurvePath = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const w = -3.2 + (i / 80) * 6.4;
      pts.push(`${i === 0 ? 'M' : 'L'}${toX(w).toFixed(1)},${toY(lossFn(w)).toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const regimeStatus =
    learningRate > 0.72
      ? { label: 'Overshooting / Oscillating', color: 'text-[#C2410C]', unstable: true }
      : learningRate < 0.08
        ? { label: 'Slow Convergence (Tiny Steps)', color: 'text-zinc-600', unstable: false }
        : { label: 'Smooth Descent', color: 'text-[#0F766E]', unstable: false };

  return (
    <section id="gradient-descent" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
              Loss Optimization · w ← w − η · ∂L/∂w
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
              03. Loss Landscapes &amp; Gradient Descent
            </h2>
            <p className="text-base text-zinc-600 mt-2 leading-relaxed">
              Neural networks learn by computing how loss changes with each weight and stepping downhill. Choose a learning rate carefully: too small crawls, too large overshoots the valley.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={stepOnce}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-zinc-200 rounded-lg text-zinc-800 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <StepForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Step Once</span>
            </button>
            <button
              type="button"
              onClick={runTenSteps}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Run 10 Steps</span>
            </button>
            <button
              type="button"
              onClick={() => resetTrace(startW)}
              aria-label="Reset optimizer trajectory"
              className="p-2 border border-zinc-200 rounded-lg bg-white text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <svg
                viewBox="0 0 560 260"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Loss curve showing gradient descent optimization steps"
              >
                {[0, 0.5, 1.0, 1.5, 2.0, 2.5].map((tick) => (
                  <g key={tick}>
                    <line x1={padL} y1={toY(tick)} x2={560 - padR} y2={toY(tick)} stroke="#F4F4F5" />
                    <text
                      x={padL - 8}
                      y={toY(tick) + 4}
                      textAnchor="end"
                      className="fill-zinc-400 text-[10px] font-mono tabular-nums"
                    >
                      {tick.toFixed(1)}
                    </text>
                  </g>
                ))}

                <line x1={padL} y1={padT} x2={padL} y2={260 - padB} stroke="#D4D4D8" />
                <line x1={padL} y1={260 - padB} x2={560 - padR} y2={260 - padB} stroke="#D4D4D8" />

                {/* Loss landscape curve */}
                <path d={lossCurvePath} fill="none" stroke="#A1A1AA" strokeWidth="2.25" />

                {/* Optimizer breadcrumb path */}
                {trajectory.length > 1 && (
                  <polyline
                    fill="none"
                    stroke={regimeStatus.unstable ? '#C2410C' : '#1D4ED8'}
                    strokeWidth="2"
                    strokeDasharray="4 3"
                    points={trajectory
                      .map((w) => `${toX(w).toFixed(1)},${toY(lossFn(w)).toFixed(1)}`)
                      .join(' ')}
                  />
                )}

                {trajectory.map((w, idx) => {
                  const isLast = idx === trajectory.length - 1;
                  return (
                    <circle
                      key={idx}
                      cx={toX(w)}
                      cy={toY(lossFn(w))}
                      r={isLast ? 7 : 3.5}
                      fill={
                        isLast
                          ? regimeStatus.unstable
                            ? '#C2410C'
                            : '#1D4ED8'
                          : '#FFFFFF'
                      }
                      stroke={regimeStatus.unstable ? '#C2410C' : '#1D4ED8'}
                      strokeWidth={isLast ? 2.5 : 1.5}
                    />
                  );
                })}

                <text x={padL + plotW / 2} y={248} textAnchor="middle" className="fill-zinc-500 text-[11px]">
                  Weight Parameter (w) · Step {trajectory.length - 1}
                </text>
                <text
                  x="14"
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 14 ${padT + plotH / 2})`}
                  className="fill-zinc-500 text-[11px]"
                >
                  Loss L(w)
                </text>
              </svg>
            </div>

            {/* Optimizer Controls & Telemetry */}
            <div className="lg:col-span-4 space-y-5 pt-4 lg:pt-0 lg:border-l lg:border-zinc-100 lg:pl-7">
              <div className="flex items-center gap-1.5 text-xs font-medium">
                {regimeStatus.unstable ? (
                  <AlertTriangle className="w-4 h-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                )}
                <span className={regimeStatus.color}>{regimeStatus.label}</span>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="gd-lr" className="font-medium text-zinc-800">
                    Learning Rate (η)
                  </label>
                  <span className="font-mono text-zinc-900 tabular-nums">{learningRate.toFixed(2)}</span>
                </div>
                <input
                  id="gd-lr"
                  type="range"
                  min={0.02}
                  max={0.95}
                  step={0.02}
                  value={learningRate}
                  onChange={(e) => setLearningRate(Number(e.target.value))}
                  className="w-full precision-slider"
                />
                <div className="flex justify-between text-[11px] text-zinc-400 mt-1">
                  <span>0.02 (Too small)</span>
                  <span>0.25 (Balanced)</span>
                  <span>0.95 (Overshoot)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="gd-start" className="font-medium text-zinc-800">
                    Initial Weight (w₀)
                  </label>
                  <span className="font-mono text-zinc-900 tabular-nums">{startW.toFixed(1)}</span>
                </div>
                <input
                  id="gd-start"
                  type="range"
                  min={-2.8}
                  max={2.8}
                  step={0.2}
                  value={startW}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setStartW(val);
                    resetTrace(val);
                  }}
                  className="w-full precision-slider"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-100">
                <div className="p-3 rounded-lg bg-[#F7F6F2]">
                  <div className="text-[11px] font-mono text-zinc-500">Current Loss</div>
                  <div className="font-mono text-base font-semibold text-zinc-900 mt-0.5 tabular-nums">
                    {currentLoss.toFixed(3)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#F7F6F2]">
                  <div className="text-[11px] font-mono text-zinc-500">Gradient ∂L/∂w</div>
                  <div className="font-mono text-base font-semibold text-zinc-900 mt-0.5 tabular-nums">
                    {currentGrad >= 0 ? '+' : ''}
                    {currentGrad.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

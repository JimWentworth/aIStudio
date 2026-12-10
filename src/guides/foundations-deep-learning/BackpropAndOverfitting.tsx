import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { BACKPROP_STAGES } from './deepLearningData';

type PassDirection = 'forward' | 'backward';

export const BackpropAndOverfitting: React.FC = () => {
  const [direction, setDirection] = useState<PassDirection>('backward');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  // Overfitting vs Regularization slider: Training Epochs / Capacity (10..100)
  const [epochs, setEpochs] = useState<number>(48);
  const [regularizationOn, setRegularizationOn] = useState<boolean>(false);

  const stage = BACKPROP_STAGES[activeStageIdx];

  // Training vs Validation loss curves
  const trainLossFn = (e: number) => 0.92 * Math.exp(-e / 26) + 0.05;
  const valLossFn = (e: number, reg: boolean) => {
    const base = 0.94 * Math.exp(-e / 24) + 0.14;
    const overfitPenalty = reg
      ? Math.max(0, (e - 56) * 0.0022)
      : Math.max(0, (e - 42) * 0.0095);
    return base + overfitPenalty;
  };

  const currentTrain = trainLossFn(epochs);
  const currentVal = valLossFn(epochs, regularizationOn);

  const regime =
    epochs < 26
      ? 'Underfitting (Too Simple / Too Early)'
      : currentVal - currentTrain > 0.22
        ? 'Overfitting (Memorizing Training Noise)'
        : 'Ideal Generalization';

  const buildPath = (fn: (e: number) => number) => {
    const pts: string[] = [];
    for (let e = 5; e <= 100; e += 5) {
      const x = 44 + ((e - 5) / 95) * 412;
      const y = 24 + (1 - Math.min(1.05, fn(e))) * 156;
      pts.push(`${e === 5 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <section id="backprop" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Credit Assignment &amp; Generalization
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            04. Backpropagation &amp; Avoiding Overfitting
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Backpropagation routes error signals backward through the chain rule so every weight learns, while regularization stops the network from memorizing training noise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Backpropagation Forward vs Backward Chain Rule */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h3 className="font-serif text-xl font-medium text-zinc-900">
                    Chain-Rule Signal Flow
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Toggle direction or click any stage to trace equations
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                  role="group"
                  aria-label="Signal flow direction"
                >
                  <button
                    type="button"
                    onClick={() => setDirection('forward')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      direction === 'forward'
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    <span>Forward</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDirection('backward')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      direction === 'backward'
                        ? 'bg-white text-[#C2410C] shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                    <span>Backprop</span>
                  </button>
                </div>
              </div>

              {/* 3 Interactive Stage Nodes */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {BACKPROP_STAGES.map((item, idx) => {
                  const selected = idx === activeStageIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`text-left p-3.5 rounded-lg border transition-all cursor-pointer ${
                        selected
                          ? direction === 'backward'
                            ? 'bg-[#FAF7F5] border-[#C2410C]'
                            : 'bg-[#F4F7FD] border-[#1D4ED8]'
                          : 'bg-white border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      <div
                        className={`text-[11px] font-mono ${
                          selected
                            ? direction === 'backward'
                              ? 'text-[#C2410C]'
                              : 'text-[#1D4ED8]'
                            : 'text-zinc-400'
                        }`}
                      >
                        {direction === 'forward' ? `PASS ${idx + 1} →` : `← STEP ${3 - idx}`}
                      </div>
                      <div className="text-sm font-semibold text-zinc-900 mt-1">
                        {item.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-100 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wide text-zinc-500">
                {direction === 'forward'
                  ? `Forward Pass · ${stage.label}`
                  : `Backward Gradient · ${stage.label}`}
              </div>
              <div
                className={`p-4 rounded-lg font-mono text-xs sm:text-sm border ${
                  direction === 'backward'
                    ? 'bg-[#FAF7F5] border-orange-200/80 text-[#9A3412]'
                    : 'bg-[#F4F7FD] border-blue-200/80 text-[#1E40AF]'
                }`}
              >
                {direction === 'forward' ? stage.forwardExpr : stage.backwardExpr}
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">
                {direction === 'forward' ? stage.forwardMeaning : stage.backwardMeaning}
              </p>
            </div>
          </div>

          {/* RIGHT: Overfitting vs Generalization */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h3 className="font-serif text-xl font-medium text-zinc-900">
                    Generalization vs. Overfitting
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Toggle dropout/regularization and scrub training epochs
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setRegularizationOn((r) => !r)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    regularizationOn
                      ? 'bg-[#F2FAF9] border-[#0F766E] text-[#0F766E]'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{regularizationOn ? 'Dropout + Early Stop: ON' : 'Enable Regularization'}</span>
                </button>
              </div>

              <div className="mt-4">
                <svg
                  viewBox="0 0 480 205"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Training vs validation loss curves showing overfitting"
                >
                  <line x1="44" y1="24" x2="44" y2="180" stroke="#D4D4D8" />
                  <line x1="44" y1="180" x2="456" y2="180" stroke="#D4D4D8" />

                  <path
                    d={buildPath(trainLossFn)}
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="2.5"
                  />
                  <path
                    d={buildPath((e) => valLossFn(e, regularizationOn))}
                    fill="none"
                    stroke="#C2410C"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />

                  <line
                    x1={44 + ((epochs - 5) / 95) * 412}
                    y1="24"
                    x2={44 + ((epochs - 5) / 95) * 412}
                    y2="180"
                    stroke="#18181B"
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx={44 + ((epochs - 5) / 95) * 412}
                    cy={24 + (1 - Math.min(1.05, currentTrain)) * 156}
                    r="5"
                    fill="#1D4ED8"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={44 + ((epochs - 5) / 95) * 412}
                    cy={24 + (1 - Math.min(1.05, currentVal)) * 156}
                    r="5"
                    fill="#C2410C"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />

                  <text x="60" y="40" className="fill-[#C2410C] text-[10px] font-medium">
                    Validation Error (Unseen Data)
                  </text>
                  <text x="320" y="166" className="fill-[#1D4ED8] text-[10px] font-medium">
                    Training Error
                  </text>
                  <text x="250" y="198" textAnchor="middle" className="fill-zinc-500 text-[10px]">
                    Training Epochs / Complexity ({epochs})
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-100 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="epochs-slider" className="font-medium text-zinc-800">
                    Training Progress (Epochs)
                  </label>
                  <span className="font-mono text-zinc-900 tabular-nums">{regime}</span>
                </div>
                <input
                  id="epochs-slider"
                  type="range"
                  min={5}
                  max={100}
                  step={1}
                  value={epochs}
                  onChange={(e) => setEpochs(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-[#F4F7FD]">
                  <span className="text-[#1D4ED8] font-medium">Train Loss: </span>
                  <span className="font-mono text-zinc-900 tabular-nums">{currentTrain.toFixed(2)}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF7F5]">
                  <span className="text-[#C2410C] font-medium">Validation Loss: </span>
                  <span className="font-mono text-zinc-900 tabular-nums">{currentVal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

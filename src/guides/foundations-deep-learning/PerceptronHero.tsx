import React, { useState } from 'react';
import { ExternalLink, RotateCcw } from 'lucide-react';
import {
  ACTIVATIONS,
  ActivationId,
  LECTURE_ARCS,
  YOUTUBE_EMBED_URL,
  YOUTUBE_WATCH_URL,
} from './deepLearningData';

export const PerceptronHero: React.FC = () => {
  const [x1, setX1] = useState<number>(1.2);
  const [x2, setX2] = useState<number>(-0.6);
  const [w1, setW1] = useState<number>(1.4);
  const [w2, setW2] = useState<number>(-1.1);
  const [bias, setBias] = useState<number>(0.25);
  const [activationId, setActivationId] = useState<ActivationId>('sigmoid');

  const act = ACTIVATIONS.find((a) => a.id === activationId) || ACTIVATIONS[0];
  const z = w1 * x1 + w2 * x2 + bias;
  const yHat = act.fn(z);

  const handleReset = () => {
    setX1(1.2);
    setX2(-0.6);
    setW1(1.4);
    setW2(-1.1);
    setBias(0.25);
    setActivationId('sigmoid');
  };

  const weightStrokeWidth = (w: number) => Math.max(1.5, Math.min(6, Math.abs(w) * 2.2));
  const weightColor = (w: number) => (w >= 0 ? '#1D4ED8' : '#C2410C');

  return (
    <section id="perceptron" className="pt-10 pb-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-3">
            MIT 6.S191 · Lecture 1 · Alexander Amini
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 leading-[1.12] mb-4">
            From a single weighted neuron to deep learning systems that learn from data.
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            Every neural network starts with one elementary computation—multiplying inputs by weights, applying non-linearity, and shifting weights downhill along a loss surface via backpropagation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT STAGE: Interactive Single Perceptron */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-xl font-medium text-zinc-900">
                    01. The Perceptron (Single Neuron)
                  </h2>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    Adjust inputs, weights, and activation to observe forward computation live.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                    role="group"
                    aria-label="Select activation function"
                  >
                    {ACTIVATIONS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivationId(item.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activationId === item.id
                            ? 'bg-white text-zinc-900 shadow-xs'
                            : 'text-zinc-600 hover:text-zinc-900'
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset perceptron values"
                    className="p-2 border border-zinc-200 rounded-lg text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Perceptron SVG Diagram */}
              <div className="mt-4">
                <svg
                  viewBox="0 0 560 245"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Interactive perceptron diagram showing inputs, weights, bias, summation, activation, and output"
                >
                  {/* Weighted Edges */}
                  <line
                    x1="96"
                    y1="70"
                    x2="255"
                    y2="125"
                    stroke={weightColor(w1)}
                    strokeWidth={weightStrokeWidth(w1)}
                    strokeOpacity="0.85"
                  />
                  <line
                    x1="96"
                    y1="180"
                    x2="255"
                    y2="125"
                    stroke={weightColor(w2)}
                    strokeWidth={weightStrokeWidth(w2)}
                    strokeOpacity="0.85"
                  />
                  <line
                    x1="280"
                    y1="42"
                    x2="280"
                    y2="92"
                    stroke="#0F766E"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <line x1="312" y1="125" x2="392" y2="125" stroke="#18181B" strokeWidth="2" />
                  <line x1="452" y1="125" x2="500" y2="125" stroke="#1D4ED8" strokeWidth="2.5" />

                  {/* Weight Labels */}
                  <rect x="142" y="72" width="76" height="22" rx="4" fill="#FFFFFF" stroke="#E4E4E7" />
                  <text
                    x="180"
                    y="87"
                    textAnchor="middle"
                    className="text-[11px] font-mono tabular-nums"
                    fill={weightColor(w1)}
                  >
                    w₁ = {w1.toFixed(1)}
                  </text>

                  <rect x="142" y="156" width="76" height="22" rx="4" fill="#FFFFFF" stroke="#E4E4E7" />
                  <text
                    x="180"
                    y="171"
                    textAnchor="middle"
                    className="text-[11px] font-mono tabular-nums"
                    fill={weightColor(w2)}
                  >
                    w₂ = {w2.toFixed(1)}
                  </text>

                  {/* Bias Node */}
                  <rect x="242" y="16" width="76" height="26" rx="6" fill="#F2FAF9" stroke="#0F766E" />
                  <text x="280" y="33" textAnchor="middle" className="fill-[#0F766E] text-[11px] font-mono tabular-nums">
                    b = {bias.toFixed(2)}
                  </text>

                  {/* Input Nodes */}
                  <circle cx="72" cy="70" r="24" fill="#FAFAFA" stroke="#D4D4D8" strokeWidth="1.5" />
                  <text x="72" y="66" textAnchor="middle" className="fill-zinc-400 text-[10px] font-mono">
                    x₁
                  </text>
                  <text x="72" y="81" textAnchor="middle" className="fill-zinc-900 text-xs font-mono font-semibold tabular-nums">
                    {x1.toFixed(1)}
                  </text>

                  <circle cx="72" cy="180" r="24" fill="#FAFAFA" stroke="#D4D4D8" strokeWidth="1.5" />
                  <text x="72" y="176" textAnchor="middle" className="fill-zinc-400 text-[10px] font-mono">
                    x₂
                  </text>
                  <text x="72" y="191" textAnchor="middle" className="fill-zinc-900 text-xs font-mono font-semibold tabular-nums">
                    {x2.toFixed(1)}
                  </text>

                  {/* Summation Node */}
                  <circle cx="280" cy="125" r="32" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
                  <text x="280" y="119" textAnchor="middle" className="fill-zinc-500 text-[10px] font-mono">
                    Σ wᵢxᵢ + b
                  </text>
                  <text x="280" y="136" textAnchor="middle" className="fill-zinc-900 text-xs font-mono font-semibold tabular-nums">
                    z = {z.toFixed(2)}
                  </text>

                  {/* Activation Block */}
                  <rect x="392" y="95" width="60" height="60" rx="10" fill="#F4F7FD" stroke="#1D4ED8" strokeWidth="2" />
                  <text x="422" y="121" textAnchor="middle" className="fill-[#1D4ED8] text-[11px] font-mono font-semibold">
                    g(z)
                  </text>
                  <text x="422" y="138" textAnchor="middle" className="fill-zinc-600 text-[10px]">
                    {act.name}
                  </text>

                  {/* Final Output */}
                  <circle cx="524" cy="125" r="24" fill="#1D4ED8" />
                  <text x="524" y="120" textAnchor="middle" className="fill-blue-100 text-[10px] font-mono">
                    ŷ
                  </text>
                  <text x="524" y="135" textAnchor="middle" className="fill-white text-xs font-mono font-semibold tabular-nums">
                    {yHat.toFixed(2)}
                  </text>

                  {/* Bottom Equation */}
                  <text x="280" y="232" textAnchor="middle" className="fill-zinc-600 text-xs font-mono tabular-nums">
                    ŷ = {act.name}({w1.toFixed(1)}·{x1.toFixed(1)} + {w2.toFixed(1)}·{x2.toFixed(1)} + {bias.toFixed(2)}) = {yHat.toFixed(3)}
                  </text>
                </svg>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="p-x1" className="font-medium text-zinc-700">x₁</label>
                  <span className="font-mono tabular-nums">{x1.toFixed(1)}</span>
                </div>
                <input
                  id="p-x1"
                  type="range"
                  min={-2}
                  max={2}
                  step={0.1}
                  value={x1}
                  onChange={(e) => setX1(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="p-w1" className="font-medium text-zinc-700">w₁</label>
                  <span className="font-mono tabular-nums">{w1.toFixed(1)}</span>
                </div>
                <input
                  id="p-w1"
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={w1}
                  onChange={(e) => setW1(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="p-x2" className="font-medium text-zinc-700">x₂</label>
                  <span className="font-mono tabular-nums">{x2.toFixed(1)}</span>
                </div>
                <input
                  id="p-x2"
                  type="range"
                  min={-2}
                  max={2}
                  step={0.1}
                  value={x2}
                  onChange={(e) => setX2(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="p-w2" className="font-medium text-zinc-700">w₂</label>
                  <span className="font-mono tabular-nums">{w2.toFixed(1)}</span>
                </div>
                <input
                  id="p-w2"
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={w2}
                  onChange={(e) => setW2(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="p-bias" className="font-medium text-zinc-700">Bias b</label>
                  <span className="font-mono tabular-nums">{bias.toFixed(2)}</span>
                </div>
                <input
                  id="p-bias"
                  type="range"
                  min={-2}
                  max={2}
                  step={0.05}
                  value={bias}
                  onChange={(e) => setBias(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>
            </div>
          </div>

          {/* RIGHT STAGE: Embedded MIT 6.S191 Lecture */}
          <div
            id="lecture-video"
            className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-lg font-medium text-zinc-900">
                    MIT 6.S191 Lecture 1
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Foundations of Deep Learning · Alexander Amini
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
                  title="MIT Introduction to Deep Learning | 6.S191"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="mt-5 divide-y divide-zinc-100">
              {LECTURE_ARCS.map((arc) => (
                <div key={arc.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    {arc.label}
                  </div>
                  <div className="text-sm font-semibold text-zinc-900 mt-0.5">
                    {arc.title}
                  </div>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    {arc.summary}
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

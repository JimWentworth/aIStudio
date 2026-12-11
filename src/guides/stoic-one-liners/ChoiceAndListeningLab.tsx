import React, { useState } from 'react';
import { CHOICE_PAIRS } from './stoicData';

export const ChoiceAndListeningLab: React.FC = () => {
  // Epictetus: toggle each of 3 choice pairs between 'easy' and 'beautiful'
  const [choices, setChoices] = useState<Record<string, 'easy' | 'beautiful'>>({
    effort: 'beautiful',
    kindness: 'beautiful',
    gratification: 'beautiful',
  });

  // Zeno listening ratio: percentage of conversation spent listening (0..100, ideal Stoic ~67% = 2:1)
  const [listenPct, setListenPct] = useState<number>(67);

  // Marcus self-trust vs external opinion weight (0..100 = external approval)
  const [externalWeight, setExternalWeight] = useState<number>(25);

  const beautifulCount = Object.values(choices).filter((v) => v === 'beautiful').length;
  const speakPct = 100 - listenPct;
  const selfTrustPct = 100 - externalWeight;

  const toggleChoice = (id: string, mode: 'easy' | 'beautiful') => {
    setChoices((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section id="choices" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Epictetus, Marcus Aurelius &amp; Zeno · Daily Ratios
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            03. Character Choices, Self-Trust &amp; the 2:1 Listening Rule
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Stoic philosophy turns abstract virtue into concrete daily ratios: choosing effort over ease, self-trust over crowd approval, and listening over talking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Epictetus Beautiful Choices Matrix */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <div className="font-mono text-xs text-[#1D4ED8] mb-1">
                    EPICTETUS · ONE-LINER 01
                  </div>
                  <h3 className="font-serif text-xl font-medium text-zinc-900">
                    “Make beautiful choices”
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-600 tabular-nums shrink-0">
                  {beautifulCount} / 3 Principled
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {CHOICE_PAIRS.map((pair) => {
                  const selected = choices[pair.id];
                  return (
                    <div
                      key={pair.id}
                      className="pb-4 border-b border-zinc-100 last:border-b-0 last:pb-0"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleChoice(pair.id, 'easy')}
                          className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                            selected === 'easy'
                              ? 'bg-[#FAF7F5] border-[#C2410C] text-zinc-900'
                              : 'bg-zinc-50/70 border-zinc-200/70 text-zinc-500 hover:text-zinc-800'
                          }`}
                        >
                          <div className="text-[11px] font-mono uppercase text-[#C2410C]">
                            Easy Impulse
                          </div>
                          <div className="text-xs sm:text-sm font-semibold mt-0.5">
                            {pair.easyLabel}
                          </div>
                          <p className="text-xs text-zinc-600 mt-1">{pair.easyDetail}</p>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleChoice(pair.id, 'beautiful')}
                          className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                            selected === 'beautiful'
                              ? 'bg-[#F4F7FD] border-[#1D4ED8] text-zinc-900'
                              : 'bg-zinc-50/70 border-zinc-200/70 text-zinc-500 hover:text-zinc-800'
                          }`}
                        >
                          <div className="text-[11px] font-mono uppercase text-[#1D4ED8]">
                            Beautiful Choice
                          </div>
                          <div className="text-xs sm:text-sm font-semibold mt-0.5">
                            {pair.beautifulLabel}
                          </div>
                          <p className="text-xs text-zinc-600 mt-1">{pair.beautifulDetail}</p>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-100">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium text-zinc-700">
                  Character Integrity Meter
                </span>
                <span className="font-mono text-zinc-900 tabular-nums">
                  {Math.round((beautifulCount / 3) * 100)}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-zinc-100 overflow-hidden">
                <div
                  style={{ width: `${(beautifulCount / 3) * 100}%` }}
                  className="h-full bg-[#1D4ED8] transition-all"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Zeno's 2:1 Ratio + Marcus's Internal vs External Opinions */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            {/* Zeno Card */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-100">
                <div>
                  <div className="font-mono text-xs text-[#0F766E] mb-1">
                    ZENO · ONE-LINER 05
                  </div>
                  <h3 className="font-serif text-xl font-medium text-zinc-900">
                    “Two ears and one mouth for a reason”
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-600 tabular-nums shrink-0">
                  {listenPct}% Listen : {speakPct}% Speak
                </span>
              </div>

              <div className="mt-4">
                <div className="h-4 w-full rounded-full overflow-hidden flex bg-zinc-100">
                  <div
                    style={{ width: `${listenPct}%` }}
                    className="bg-[#0F766E] transition-all"
                  />
                  <div
                    style={{ width: `${speakPct}%` }}
                    className="bg-[#C2410C] transition-all"
                  />
                </div>
                <div className="flex justify-between text-xs mt-2">
                  <span className="text-[#0F766E] font-medium tabular-nums">
                    Listening ({listenPct}%)
                  </span>
                  <span className="text-zinc-500 font-mono">Target 2:1 = 67%</span>
                  <span className="text-[#C2410C] font-medium tabular-nums">
                    Speaking ({speakPct}%)
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="zeno-slider" className="sr-only">
                  Listening versus speaking ratio
                </label>
                <input
                  id="zeno-slider"
                  type="range"
                  min={15}
                  max={90}
                  value={listenPct}
                  onChange={(e) => setListenPct(Number(e.target.value))}
                  className="w-full precision-slider"
                />
                <p className="text-xs text-zinc-600 mt-2">
                  {listenPct >= 65
                    ? 'Aligned with Zeno’s 2:1 design—leaving room to notice context before reacting.'
                    : 'Speaking outpaces listening—easy to miss crucial details and talk past people.'}
                </p>
              </div>
            </div>

            {/* Marcus Internal vs External Card */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-100">
                <div>
                  <div className="font-mono text-xs text-[#1D4ED8] mb-1">
                    MARCUS AURELIUS · ONE-LINER 03
                  </div>
                  <h3 className="font-serif text-xl font-medium text-zinc-900">
                    “You live in here” — Self-Knowledge vs. Crowd Opinion
                  </h3>
                </div>
              </div>

              <div className="mt-4">
                <div className="h-4 w-full rounded-full overflow-hidden flex bg-zinc-100">
                  <div
                    style={{ width: `${selfTrustPct}%` }}
                    className="bg-[#1D4ED8] transition-all"
                  />
                  <div
                    style={{ width: `${externalWeight}%` }}
                    className="bg-zinc-400 transition-all"
                  />
                </div>
                <div className="flex justify-between text-xs mt-2">
                  <span className="text-[#1D4ED8] font-medium tabular-nums">
                    Your Own Values ({selfTrustPct}%)
                  </span>
                  <span className="text-zinc-600 font-medium tabular-nums">
                    Other People’s Opinions ({externalWeight}%)
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="marcus-opinion-slider" className="font-medium text-zinc-700">
                    Weight Given to Outside Approval
                  </label>
                  <span className="font-mono text-zinc-900 tabular-nums">{externalWeight}%</span>
                </div>
                <input
                  id="marcus-opinion-slider"
                  type="range"
                  min={0}
                  max={95}
                  value={externalWeight}
                  onChange={(e) => setExternalWeight(Number(e.target.value))}
                  className="w-full precision-slider"
                />
                <p className="text-xs text-zinc-600 mt-2">
                  {externalWeight <= 30
                    ? 'Grounded internally—you let your own principles set the quality of your day.'
                    : 'Outsourced compass—letting other people’s passing judgments decide your peace.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

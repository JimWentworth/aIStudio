import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { JUDGMENT_TRIGGERS } from './stoicData';

type LensMode = 'opinion' | 'objective';

export const MindFilterLab: React.FC = () => {
  // Seneca slider: anticipatory dread intensity 0..100
  const [catastrophizing, setCatastrophizing] = useState<number>(72);

  // Marcus No-Opinion filter state
  const [triggerId, setTriggerId] = useState<string>(JUDGMENT_TRIGGERS[0].id);
  const [lens, setLens] = useState<LensMode>('objective');

  const trigger =
    JUDGMENT_TRIGGERS.find((t) => t.id === triggerId) || JUDGMENT_TRIGGERS[0];

  // Seneca Timeline Curve math (t from 0 to 100, event occurs at t = 72)
  const eventT = 72;
  const imaginedFn = (t: number) => {
    const scale = catastrophizing / 100;
    if (t < eventT) {
      return 8 + scale * 78 * Math.pow(t / eventT, 1.35);
    }
    return 24 + scale * 32 * Math.exp(-(t - eventT) / 14);
  };
  const realityFn = (t: number) => {
    if (t < eventT) return 6;
    return 6 + 34 * Math.exp(-(t - eventT) / 14);
  };

  const padL = 44;
  const padR = 20;
  const padT = 22;
  const padB = 38;
  const plotW = 500 - padL - padR;
  const plotH = 220 - padT - padB;

  const toX = (t: number) => padL + (t / 100) * plotW;
  const toY = (v: number) => padT + ((100 - v) / 100) * plotH;

  const buildPath = (fn: (t: number) => number) => {
    const pts: string[] = [];
    for (let t = 0; t <= 100; t += 4) {
      pts.push(`${t === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(fn(t)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const unnecessaryArea = (() => {
    const topPts: string[] = [];
    const botPts: string[] = [];
    for (let t = 0; t <= eventT; t += 4) {
      topPts.push(`${toX(t).toFixed(1)},${toY(imaginedFn(t)).toFixed(1)}`);
      botPts.unshift(`${toX(t).toFixed(1)},${toY(realityFn(t)).toFixed(1)}`);
    }
    return `M${topPts.join(' L')} L${botPts.join(' L')} Z`;
  })();

  const imaginedLoad = Math.round(catastrophizing * 0.85);
  const realityLoad = 22;
  const excessLoad = Math.max(0, imaginedLoad - realityLoad);

  return (
    <section id="mind-filter" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Seneca &amp; Marcus Aurelius · Mental Discipline
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            02. Suffering in Imagination vs. Objective Reality
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Most distress happens before an event arrives—or from the added story we layer onto neutral facts afterward.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Seneca Anticipatory Suffering Curve */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="pb-4 border-b border-zinc-100">
                <div className="font-mono text-xs text-[#C2410C] mb-1">
                  SENECA · ONE-LINER 02
                </div>
                <h3 className="font-serif text-xl font-medium text-zinc-900">
                  “We suffer before it is necessary”
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Adjust catastrophizing intensity to see the gap between imagined dread and reality.
                </p>
              </div>

              <div className="mt-4">
                <svg
                  viewBox="0 0 500 220"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Curve comparing anticipatory imagined suffering against actual reality"
                >
                  <line x1={padL} y1={padT} x2={padL} y2={220 - padB} stroke="#D4D4D8" />
                  <line x1={padL} y1={220 - padB} x2={500 - padR} y2={220 - padB} stroke="#D4D4D8" />

                  {/* Event moment marker */}
                  <line
                    x1={toX(eventT)}
                    y1={padT}
                    x2={toX(eventT)}
                    y2={220 - padB}
                    stroke="#18181B"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={toX(eventT)}
                    y={padT - 6}
                    textAnchor="middle"
                    className="fill-zinc-700 text-[10px] font-mono"
                  >
                    Actual Event Occurs
                  </text>

                  {/* Shaded unnecessary anticipatory suffering */}
                  <path d={unnecessaryArea} fill="rgba(194, 65, 12, 0.12)" />

                  <path
                    d={buildPath(imaginedFn)}
                    fill="none"
                    stroke="#C2410C"
                    strokeWidth="2.5"
                  />
                  <path
                    d={buildPath(realityFn)}
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                  />

                  <text x={toX(22)} y={toY(imaginedFn(36)) - 8} className="fill-[#C2410C] text-[10px] font-medium">
                    Imagined Dread
                  </text>
                  <text x={toX(22)} y={toY(6) - 8} className="fill-[#0F766E] text-[10px] font-medium">
                    Present Reality
                  </text>
                  <text x={padL + plotW / 2} y={208} textAnchor="middle" className="fill-zinc-500 text-[10px]">
                    Time Leading Up to Event → Resolution
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-100 space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="seneca-slider" className="font-medium text-zinc-800">
                    Catastrophizing Intensity
                  </label>
                  <span className="font-mono text-zinc-900 tabular-nums">{catastrophizing}%</span>
                </div>
                <input
                  id="seneca-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={catastrophizing}
                  onChange={(e) => setCatastrophizing(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-[#FAF7F5]">
                  <span className="text-[#C2410C] block font-medium">Imagination</span>
                  <span className="font-mono text-base text-zinc-900 tabular-nums">{imaginedLoad}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#F2FAF9]">
                  <span className="text-[#0F766E] block font-medium">Reality</span>
                  <span className="font-mono text-base text-zinc-900 tabular-nums">{realityLoad}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-50">
                  <span className="text-zinc-600 block font-medium">Unnecessary</span>
                  <span className="font-mono text-base text-zinc-900 tabular-nums">+{excessLoad}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Marcus Aurelius "No Opinion" Filter */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <div className="font-mono text-xs text-[#1D4ED8] mb-1">
                    MARCUS AURELIUS · ONE-LINER 04
                  </div>
                  <h3 className="font-serif text-xl font-medium text-zinc-900">
                    “The power to have no opinion”
                  </h3>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                  role="group"
                  aria-label="Filter mode"
                >
                  <button
                    type="button"
                    onClick={() => setLens('opinion')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      lens === 'opinion'
                        ? 'bg-white text-[#C2410C] shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    Reactive Story
                  </button>
                  <button
                    type="button"
                    onClick={() => setLens('objective')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      lens === 'objective'
                        ? 'bg-white text-[#1D4ED8] shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    No Opinion
                  </button>
                </div>
              </div>

              {/* Trigger Selector */}
              <div className="mt-4 flex flex-wrap gap-2">
                {JUDGMENT_TRIGGERS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTriggerId(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      item.id === triggerId
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>

              {/* Event -> Filter -> Outcome Flow */}
              <div className="mt-5 space-y-4">
                <div className="p-4 rounded-lg bg-[#F7F6F2] border border-zinc-200/80">
                  <div className="text-[11px] font-mono uppercase text-zinc-500 mb-1">
                    01 · External Event (Outside You)
                  </div>
                  <p className="text-sm text-zinc-900 font-medium">{trigger.rawEvent}</p>
                </div>

                {lens === 'opinion' ? (
                  <div className="p-4 rounded-lg bg-[#FAF7F5] border border-orange-200/80 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-[#C2410C]">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>02 · Added Opinion (The Self-Inflicted Layer)</span>
                    </div>
                    <p className="font-serif italic text-base text-zinc-900">
                      {trigger.addedOpinion}
                    </p>
                    <p className="text-xs text-zinc-600 pt-2 border-t border-orange-200/60">
                      <span className="font-semibold text-zinc-800">Resulting upset: </span>
                      {trigger.emotionalCost}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-[#F4F7FD] border border-blue-200/80 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-[#1D4ED8]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>02 · Objective Observation (“Simply What It Is”)</span>
                    </div>
                    <p className="text-sm sm:text-base text-zinc-900 font-medium leading-relaxed">
                      {trigger.objectiveView}
                    </p>
                    <p className="text-xs text-zinc-600 pt-2 border-t border-blue-200/60">
                      Things are not asking to be judged by you—leaving your energy free for action.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <p className="text-xs text-zinc-500 mt-5 pt-4 border-t border-zinc-100">
              Toggle between <strong>Reactive Story</strong> and <strong>No Opinion</strong> to see how separating facts from judgment removes unnecessary agitation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

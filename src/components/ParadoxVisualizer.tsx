import React, { useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Play, Pause, RotateCcw } from 'lucide-react';
import { VIDEO_CHAPTERS, VIDEO_SRC } from '../data/expertPromptData';

type CurveMode = 'both' | 'legacy' | 'upgraded';

export const ParadoxVisualizer: React.FC = () => {
  const [expertise, setExpertise] = useState<number>(18);
  const [curveMode, setCurveMode] = useState<CurveMode>('both');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Math for the two curves on a 0..100 scale
  // Legacy / 2023 "Act as Expert": severely gated by user framing fluency
  const legacyQuality = Math.round(14 + 0.72 * expertise + 0.0012 * expertise * expertise);
  // 2026 Root-Cause Prompt: decouples from user framing, high baseline floor
  const upgradedQuality = Math.round(
    76 + 18 * (1 - Math.exp(-expertise / 38))
  );
  const leverageLift = upgradedQuality - legacyQuality;

  // SVG coordinate space: width 560, height 290
  const padL = 56;
  const padR = 24;
  const padT = 24;
  const padB = 46;
  const plotW = 560 - padL - padR;
  const plotH = 290 - padT - padB;

  const toX = (exp: number) => padL + (exp / 100) * plotW;
  const toY = (val: number) => padT + ((100 - val) / 100) * plotH;

  const buildPath = (fn: (x: number) => number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 100; x += 4) {
      const px = toX(x).toFixed(1);
      const py = toY(fn(x)).toFixed(1);
      pts.push(`${x === 0 ? 'M' : 'L'}${px},${py}`);
    }
    return pts.join(' ');
  };

  const legacyPath = buildPath((x) => 14 + 0.72 * x + 0.0012 * x * x);
  const upgradedPath = buildPath((x) => 76 + 18 * (1 - Math.exp(-x / 38)));

  // Area polygon between curves (the "Expertise Gap Recovered")
  const areaPoints = (() => {
    const topPts: string[] = [];
    const botPts: string[] = [];
    for (let x = 0; x <= 100; x += 4) {
      topPts.push(`${toX(x).toFixed(1)},${toY(76 + 18 * (1 - Math.exp(-x / 38))).toFixed(1)}`);
      botPts.unshift(`${toX(x).toFixed(1)},${toY(14 + 0.72 * x + 0.0012 * x * x).toFixed(1)}`);
    }
    return `M${topPts.join(' L')} L${botPts.join(' L')} Z`;
  })();

  const activeChapterIndex = (() => {
    let idx = 0;
    for (let i = 0; i < VIDEO_CHAPTERS.length; i++) {
      if (currentTime >= VIDEO_CHAPTERS[i].timeSeconds) {
        idx = i;
      }
    }
    return idx;
  })();

  const seekToChapter = (seconds: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = seconds;
    vid.play().catch(() => {});
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const resetVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid.pause();
    setCurrentTime(0);
  };

  return (
    <section id="paradox" className="pt-10 pb-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Editorial Hero Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-3">
            Visualizing Nate B. Jones · Upgraded Prompt Architecture
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 leading-[1.12] mb-4">
            AI doesn’t fail from lack of skill. It fails when it locks onto your novice framing.
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            When you ask AI to work outside your expertise, standard prompts trap the model inside your flawed assumptions—leaving you unable to tell if the answer is good or quietly broken.
          </p>
        </div>

        {/* Two-Zone Split: Interactive Curve Stage (left) + Synced Video Reference (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT STAGE: Interactive Expertise Gap Visualization */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-xl font-medium text-zinc-900">
                    01. The Expertise Catch-22
                  </h2>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    Drag your domain fluency to see how prompting strategies behave when you are not the expert.
                  </p>
                </div>

                {/* Interactive Segmented Mode Toggle */}
                <div
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                  role="group"
                  aria-label="Prompt strategy comparison mode"
                >
                  {(
                    [
                      { id: 'both', label: 'Compare' },
                      { id: 'legacy', label: '2023 Trap' },
                      { id: 'upgraded', label: '2026 Prompt' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCurveMode(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        curveMode === tab.id
                          ? 'bg-white text-zinc-900 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive SVG Coordinate Stage */}
              <div className="mt-5 relative">
                <svg
                  viewBox="0 0 560 290"
                  className="w-full h-auto overflow-visible select-none"
                  role="img"
                  aria-label="Graph comparing output quality across user expertise levels for 2023 vs 2026 prompting"
                >
                  {/* Horizontal Grid Lines */}
                  {[0, 25, 50, 75, 100].map((tick) => {
                    const y = toY(tick);
                    return (
                      <g key={tick}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={560 - padR}
                          y2={y}
                          stroke="#F4F4F5"
                          strokeWidth="1"
                        />
                        <text
                          x={padL - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-zinc-400 text-[10px] font-mono tabular-nums"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Vertical X-Axis Ticks */}
                  {[0, 25, 50, 75, 100].map((tick) => {
                    const x = toX(tick);
                    return (
                      <g key={tick}>
                        <line
                          x1={x}
                          y1={padT}
                          x2={x}
                          y2={290 - padB}
                          stroke="#F4F4F5"
                          strokeWidth="1"
                        />
                        <text
                          x={x}
                          y={290 - padB + 18}
                          textAnchor="middle"
                          className="fill-zinc-400 text-[10px] font-mono tabular-nums"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Axes */}
                  <line
                    x1={padL}
                    y1={padT}
                    x2={padL}
                    y2={290 - padB}
                    stroke="#D4D4D8"
                    strokeWidth="1.25"
                  />
                  <line
                    x1={padL}
                    y1={290 - padB}
                    x2={560 - padR}
                    y2={290 - padB}
                    stroke="#D4D4D8"
                    strokeWidth="1.25"
                  />

                  {/* Axis Titles */}
                  <text
                    x={padL + plotW / 2}
                    y={282}
                    textAnchor="middle"
                    className="fill-zinc-500 text-[11px] font-medium"
                  >
                    Your Pre-Existing Domain Expertise (0% Novice → 100% Expert)
                  </text>
                  <text
                    x={14}
                    y={padT + plotH / 2}
                    textAnchor="middle"
                    transform={`rotate(-90 14 ${padT + plotH / 2})`}
                    className="fill-zinc-500 text-[11px] font-medium"
                  >
                    Solution Quality & Clarity
                  </text>

                  {/* Shaded Recovered Gap when comparing both */}
                  {curveMode === 'both' && (
                    <path d={areaPoints} fill="rgba(29, 78, 216, 0.07)" />
                  )}

                  {/* Legacy Curve */}
                  {(curveMode === 'both' || curveMode === 'legacy') && (
                    <g>
                      <path
                        d={legacyPath}
                        fill="none"
                        stroke="#C2410C"
                        strokeWidth="2.5"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                      />
                      <text
                        x={toX(66)}
                        y={toY(58)}
                        className="fill-[#C2410C] text-[11px] font-semibold"
                      >
                        2023 “Act as Expert” (Framing Lock)
                      </text>
                    </g>
                  )}

                  {/* 2026 Upgraded Curve */}
                  {(curveMode === 'both' || curveMode === 'upgraded') && (
                    <g>
                      <path
                        d={upgradedPath}
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <text
                        x={toX(22)}
                        y={toY(93)}
                        className="fill-[#1D4ED8] text-[11px] font-semibold"
                      >
                        2026 Root-Cause Expert Prompt
                      </text>
                    </g>
                  )}

                  {/* Interactive Vertical Crosshair */}
                  <line
                    x1={toX(expertise)}
                    y1={padT}
                    x2={toX(expertise)}
                    y2={290 - padB}
                    stroke="#18181B"
                    strokeWidth="1.25"
                    strokeDasharray="2 3"
                  />

                  {/* Active Data Points */}
                  {(curveMode === 'both' || curveMode === 'legacy') && (
                    <g>
                      <circle
                        cx={toX(expertise)}
                        cy={toY(legacyQuality)}
                        r="6"
                        fill="#FFFFFF"
                        stroke="#C2410C"
                        strokeWidth="2.5"
                      />
                    </g>
                  )}
                  {(curveMode === 'both' || curveMode === 'upgraded') && (
                    <g>
                      <circle
                        cx={toX(expertise)}
                        cy={toY(upgradedQuality)}
                        r="6"
                        fill="#1D4ED8"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                    </g>
                  )}
                </svg>
              </div>
            </div>

            {/* Precision Slider + Dual-Coded Numeric Readouts */}
            <div className="mt-5 pt-5 border-t border-zinc-100 space-y-5">
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label
                    htmlFor="expertise-slider"
                    className="text-sm font-medium text-zinc-800"
                  >
                    Your Domain Knowledge
                  </label>
                  <span className="font-mono text-sm font-medium text-zinc-900 tabular-nums">
                    {expertise}% ·{' '}
                    {expertise < 30
                      ? 'Unfamiliar Space'
                      : expertise < 70
                        ? 'Working Familiarity'
                        : 'Domain Expert'}
                  </span>
                </div>
                <input
                  id="expertise-slider"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={expertise}
                  onChange={(e) => setExpertise(Number(e.target.value))}
                  className="w-full precision-slider"
                />
              </div>

              {/* Explicit Dual-Coded Status Metrics (Icon + Text + Value) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="p-3.5 bg-[#FAF7F5] border border-zinc-200/80 rounded-lg">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#C2410C]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>2023 Framing Lock</span>
                  </div>
                  <div className="mt-1 font-mono text-xl font-medium text-zinc-900 tabular-nums">
                    {legacyQuality}%
                  </div>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {expertise < 45
                      ? 'High risk: blind to flawed premise'
                      : 'Moderate: assisted by your priors'}
                  </p>
                </div>

                <div className="p-3.5 bg-[#F4F7FD] border border-blue-200/80 rounded-lg">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>2026 Root-Cause</span>
                  </div>
                  <div className="mt-1 font-mono text-xl font-medium text-zinc-900 tabular-nums">
                    {upgradedQuality}%
                  </div>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    Recovers expert priors + tool list
                  </p>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-200/80 rounded-lg">
                  <div className="text-xs font-medium text-zinc-600">
                    Expertise Gap Recovered
                  </div>
                  <div className="mt-1 font-mono text-xl font-medium text-zinc-900 tabular-nums">
                    +{leverageLift} pts
                  </div>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {leverageLift > 35
                      ? 'Highest value for novices'
                      : 'Refines edge cases & tools'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT STAGE: Synced Video Player & Timestamped Idea Map */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-lg font-medium text-zinc-900">
                    Source Clip & Key Moments
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Click a moment to jump directly to that idea
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-zinc-900 text-white rounded-md hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={resetVideo}
                    aria-label="Reset video to start"
                    className="p-1.5 text-zinc-600 hover:text-zinc-900 border border-zinc-200 rounded-md transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Clean Video Container */}
              <div className="mt-4 flex justify-center bg-zinc-950 rounded-lg overflow-hidden border border-zinc-200">
                <video
                  ref={videoRef}
                  src={VIDEO_SRC}
                  controls
                  playsInline
                  preload="metadata"
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full max-h-[290px] object-contain"
                />
              </div>
            </div>

            {/* Interactive Chapter List */}
            <div className="mt-4 space-y-2">
              {VIDEO_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeChapterIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => seekToChapter(chap.timeSeconds)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#F4F7FD] border-blue-200 text-zinc-900'
                        : 'bg-white border-zinc-200/80 hover:bg-zinc-50 text-zinc-700'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-zinc-900">
                        {chap.title}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isActive ? 'text-[#1D4ED8] font-medium' : 'text-zinc-400'
                        }`}
                      >
                        {chap.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                      {chap.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

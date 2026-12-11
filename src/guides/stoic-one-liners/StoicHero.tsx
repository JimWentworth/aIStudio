import React, { useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { STOIC_MAXIMS, StoicId, VIDEO_SRC } from './stoicData';

interface StoicHeroProps {
  selectedId: StoicId;
  onSelectId: (id: StoicId) => void;
}

export const StoicHero: React.FC<StoicHeroProps> = ({
  selectedId,
  onSelectId,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const activeMaxim =
    STOIC_MAXIMS.find((m) => m.id === selectedId) || STOIC_MAXIMS[0];

  const playingMaximId: StoicId = (() => {
    let found = STOIC_MAXIMS[0].id;
    for (const item of STOIC_MAXIMS) {
      if (currentTime >= item.timeSeconds) {
        found = item.id;
      }
    }
    return found;
  })();

  const jumpToTimestamp = (id: StoicId, seconds: number) => {
    onSelectId(id);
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
    <section id="compass" className="pt-10 pb-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-3">
            Ryan Holiday (@dailystoic) · Ancient Philosophy in Practice
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 leading-[1.12] mb-4">
            Five Stoic one-liners for separating reality, character, and attention from noise.
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            From Epictetus and Seneca to Marcus Aurelius and Zeno, each maxim targets a specific mental trap: taking the easy path, catastrophizing, outsourcing self-worth, adding emotional judgment, or speaking before listening.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT STAGE: Interactive 5-Spoke Stoic Compass */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-xl font-medium text-zinc-900">
                    01. The Five-Principle Compass
                  </h2>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    Select any philosopher on the dial to inspect their rule and mental discipline.
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                  {activeMaxim.index} / 05
                </span>
              </div>

              <div className="mt-4">
                <svg
                  viewBox="0 0 520 336"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Interactive five-node compass of ancient Stoic one-liners"
                >
                  {/* Concentric geometric guide rings */}
                  <circle
                    cx="260"
                    cy="176"
                    r="118"
                    fill="none"
                    stroke="#F4F4F5"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="260"
                    cy="176"
                    r="42"
                    fill="#F7F6F2"
                    stroke="#E4E4E7"
                    strokeWidth="1.25"
                  />
                  <text
                    x="260"
                    y="173"
                    textAnchor="middle"
                    className="fill-zinc-500 text-[10px] font-mono uppercase"
                  >
                    Stoic
                  </text>
                  <text
                    x="260"
                    y="187"
                    textAnchor="middle"
                    className="fill-zinc-900 text-[11px] font-serif font-medium"
                  >
                    Control
                  </text>

                  {/* Pentagon perimeter & spokes */}
                  {STOIC_MAXIMS.map((item, idx) => {
                    const next = STOIC_MAXIMS[(idx + 1) % STOIC_MAXIMS.length];
                    const isSelected = item.id === selectedId;
                    return (
                      <g key={item.id}>
                        <line
                          x1={item.cx}
                          y1={item.cy}
                          x2={next.cx}
                          y2={next.cy}
                          stroke="#E4E4E7"
                          strokeWidth="1.25"
                        />
                        <line
                          x1="260"
                          y1="176"
                          x2={item.cx}
                          y2={item.cy}
                          stroke={isSelected ? '#1D4ED8' : '#E4E4E7'}
                          strokeWidth={isSelected ? 2.25 : 1.25}
                        />
                      </g>
                    );
                  })}

                  {/* Five Maxim Nodes */}
                  {STOIC_MAXIMS.map((item) => {
                    const isSelected = item.id === selectedId;
                    return (
                      <g
                        key={item.id}
                        onClick={() => onSelectId(item.id)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${item.philosopher}: ${item.domain}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectId(item.id);
                          }
                        }}
                      >
                        <circle
                          cx={item.cx}
                          cy={item.cy}
                          r={isSelected ? 34 : 28}
                          fill={isSelected ? '#1D4ED8' : '#FFFFFF'}
                          stroke={isSelected ? '#1E40AF' : '#D4D4D8'}
                          strokeWidth={isSelected ? 2.5 : 1.5}
                        />
                        <text
                          x={item.cx}
                          y={item.cy - 4}
                          textAnchor="middle"
                          className={`text-[10px] font-mono tabular-nums ${
                            isSelected ? 'fill-blue-100' : 'fill-zinc-400'
                          }`}
                        >
                          {item.index}
                        </text>
                        <text
                          x={item.cx}
                          y={item.cy + 10}
                          textAnchor="middle"
                          className={`text-[10.5px] font-semibold ${
                            isSelected ? 'fill-white' : 'fill-zinc-900'
                          }`}
                        >
                          {item.philosopher.split(' ')[0]}
                        </text>
                        <text
                          x={item.cx}
                          y={item.cy < 120 ? item.cy - 42 : item.cy + 46}
                          textAnchor="middle"
                          className={`text-[10.5px] font-medium ${
                            isSelected ? 'fill-[#1D4ED8]' : 'fill-zinc-500'
                          }`}
                        >
                          {item.domain}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            <div className="mt-4 pt-5 border-t border-zinc-100">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                  {activeMaxim.index} · {activeMaxim.philosopher.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    jumpToTimestamp(activeMaxim.id, activeMaxim.timeSeconds)
                  }
                  className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Jump to {activeMaxim.timestamp} in clip →
                </button>
              </div>
              <blockquote className="font-serif text-xl sm:text-2xl text-zinc-900 leading-snug mb-2">
                {activeMaxim.quote}
              </blockquote>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {activeMaxim.elaboration}
              </p>
            </div>
          </div>

          {/* RIGHT STAGE: Synced Video Player & Chapter Jumps */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-lg font-medium text-zinc-900">
                    Source Clip &amp; Timestamps
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Click any quote to jump straight to that philosopher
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
                  className="w-full max-h-[260px] object-contain"
                />
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {STOIC_MAXIMS.map((item) => {
                const active =
                  item.id === (isPlaying ? playingMaximId : selectedId);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToTimestamp(item.id, item.timeSeconds)}
                    className={`w-full text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F4F7FD] border-blue-200 text-zinc-900'
                        : 'bg-white border-zinc-200/80 hover:bg-zinc-50 text-zinc-700'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-900">
                        {item.index}. {item.philosopher} · {item.domain}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          active ? 'text-[#1D4ED8] font-medium' : 'text-zinc-400'
                        }`}
                      >
                        {item.timestamp}
                      </span>
                    </div>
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

import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  CORE_THESIS_ITEMS,
  SCALE_TIERS,
  ScaleTier,
  YOUTUBE_EMBED_URL,
  YOUTUBE_WATCH_URL,
} from './dataCenterData';

type LoadProfileMode = 'ai-baseload' | 'residential';

const HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 24];
const RESIDENTIAL_CURVE = [0.42, 0.38, 0.48, 0.68, 0.74, 0.84, 1.0, 0.88, 0.45];
const AI_CURVE = [0.95, 0.96, 0.96, 0.98, 0.99, 1.0, 0.99, 0.97, 0.95];

function buildCurvePath(values: number[], scaleFactor: number, width: number, height: number): string {
  const padLeft = 44;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  return values
    .map((val, idx) => {
      const x = padLeft + (idx / (values.length - 1)) * plotW;
      const y = padTop + plotH - val * scaleFactor * plotH;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function buildAreaPath(values: number[], scaleFactor: number, width: number, height: number): string {
  const padLeft = 44;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const baseY = padTop + plotH;

  const line = buildCurvePath(values, scaleFactor, width, height);
  const lastX = padLeft + plotW;
  return `${line} L ${lastX.toFixed(1)} ${baseY.toFixed(1)} L ${padLeft.toFixed(1)} ${baseY.toFixed(1)} Z`;
}

export const DataCenterHero: React.FC = () => {
  const [selectedTierId, setSelectedTierId] = useState<ScaleTier['id']>('hyperscale');
  const [profileMode, setProfileMode] = useState<LoadProfileMode>('ai-baseload');

  const activeTier = SCALE_TIERS.find((t) => t.id === selectedTierId) || SCALE_TIERS[2];
  const scaleRatio = Math.max(0.18, activeTier.capacityMw / 1000);

  const svgW = 540;
  const svgH = 220;

  return (
    <section id="scale-overview" className="pt-10 pb-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-3">
            Andrew Rehn · Prairie Rivers Network · Climate &amp; Grid Policy
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 leading-[1.12] mb-4">
            What happens when a single AI campus draws as much power as an entire city?
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            Hyperscale generative AI facilities demand continuous 24/7 electricity and millions of gallons of cooling water—reshaping local watersheds, extending fossil power plants, and raising urgent questions for utility ratepayers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT STAGE: Scale & 24/7 Baseload Explorer */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-xl font-medium text-zinc-900">
                    01. Facility Scale &amp; 24/7 Baseload Curve
                  </h2>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    Select a campus tier to compare its round-the-clock demand against typical grid cycles.
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                  role="group"
                  aria-label="Compare load profiles"
                >
                  <button
                    type="button"
                    onClick={() => setProfileMode('ai-baseload')}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      profileMode === 'ai-baseload'
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    AI 24/7 Load
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileMode('residential')}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      profileMode === 'residential'
                        ? 'bg-white text-[#0F766E] shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    Compare Residential
                  </button>
                </div>
              </div>

              {/* Tier Selector Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                {SCALE_TIERS.map((tier) => {
                  const active = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FAF7F5] border-[#C2410C] text-zinc-900'
                          : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900'
                      }`}
                    >
                      <div className="font-mono text-sm font-semibold tabular-nums text-zinc-900">
                        {tier.capacityMw.toLocaleString()} MW
                      </div>
                      <div className="text-[11px] text-zinc-600 mt-0.5 leading-tight">
                        {tier.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 24-Hour Load Curve SVG */}
              <div className="mt-5">
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="24-hour electricity demand curve comparing flat AI baseload against residential diurnal curve"
                >
                  {/* Gridlines */}
                  {[0.25, 0.5, 0.75, 1].map((tick) => {
                    const y = 18 + (1 - tick) * (svgH - 48);
                    const mwLabel = Math.round(tick * 1000);
                    return (
                      <g key={tick}>
                        <line
                          x1="44"
                          y1={y}
                          x2={svgW - 18}
                          y2={y}
                          stroke="#E4E4E7"
                          strokeDasharray="3 3"
                        />
                        <text
                          x="38"
                          y={y + 3}
                          textAnchor="end"
                          className="fill-zinc-400 text-[10px] font-mono"
                        >
                          {mwLabel}
                        </text>
                      </g>
                    );
                  })}

                  <text x="10" y="14" className="fill-zinc-400 text-[10px] font-mono">
                    MW
                  </text>

                  {/* Residential reference curve (shown softly or highlighted) */}
                  <path
                    d={buildAreaPath(RESIDENTIAL_CURVE, scaleRatio, svgW, svgH)}
                    fill={profileMode === 'residential' ? '#CCFBF1' : '#F4F4F5'}
                    opacity={profileMode === 'residential' ? 0.7 : 0.45}
                  />
                  <path
                    d={buildCurvePath(RESIDENTIAL_CURVE, scaleRatio, svgW, svgH)}
                    fill="none"
                    stroke={profileMode === 'residential' ? '#0F766E' : '#A1A1AA'}
                    strokeWidth={profileMode === 'residential' ? 2.5 : 1.5}
                    strokeDasharray={profileMode === 'residential' ? undefined : '4 4'}
                  />

                  {/* AI 24/7 Flat Baseload Curve */}
                  <path
                    d={buildAreaPath(AI_CURVE, scaleRatio, svgW, svgH)}
                    fill={profileMode === 'ai-baseload' ? '#FFEDD5' : 'transparent'}
                    opacity={0.55}
                  />
                  <path
                    d={buildCurvePath(AI_CURVE, scaleRatio, svgW, svgH)}
                    fill="none"
                    stroke="#C2410C"
                    strokeWidth={profileMode === 'ai-baseload' ? 2.75 : 1.75}
                  />

                  {/* X-axis labels */}
                  {HOURS.map((hr, i) => {
                    const x = 44 + (i / (HOURS.length - 1)) * (svgW - 62);
                    return (
                      <text
                        key={hr}
                        x={x}
                        y={svgH - 8}
                        textAnchor="middle"
                        className="fill-zinc-500 text-[10px] font-mono"
                      >
                        {hr === 0 ? '12a' : hr === 12 ? '12p' : hr === 24 ? '12a' : `${hr > 12 ? hr - 12 : hr}${hr >= 12 ? 'p' : 'a'}`}
                      </text>
                    );
                  })}
                </svg>

                <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-500 mt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#C2410C] inline-block" aria-hidden="true" />
                    <span>Hyperscale AI Campus (95–100% continuous load)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#0F766E] inline-block" aria-hidden="true" />
                    <span>Typical Residential Grid (nighttime trough)</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Selected Tier Readout */}
            <div className="mt-5 pt-5 border-t border-zinc-100">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    Continuous Power
                  </div>
                  <div className="font-mono text-lg font-semibold text-[#C2410C] tabular-nums">
                    {activeTier.capacityMw.toLocaleString()} MW
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    Household Equivalent
                  </div>
                  <div className="font-mono text-lg font-semibold text-zinc-900 tabular-nums">
                    ~{activeTier.homesEquivalent.toLocaleString()} homes
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    Rack Density
                  </div>
                  <div className="font-mono text-lg font-semibold text-zinc-900 tabular-nums">
                    {activeTier.rackPowerKw}
                  </div>
                </div>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">
                <strong className="font-medium text-zinc-900">{activeTier.cityComparison}</strong>{' '}
                {activeTier.summary}
              </p>
            </div>
          </div>

          {/* RIGHT STAGE: Embedded Talk + Core Thesis */}
          <div
            id="lecture-video"
            className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <h2 className="font-serif text-lg font-medium text-zinc-900">
                    Source Talk: Data Centers
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Andrew Rehn · CITL (@CITLatIllinois)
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
                  title="Environmental Impacts of Data Centers — Andrew Rehn"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="mt-5 divide-y divide-zinc-100">
              {CORE_THESIS_ITEMS.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    {item.label}
                  </div>
                  <div className="text-sm font-semibold text-zinc-900 mt-0.5">
                    {item.title}
                  </div>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    {item.summary}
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
